import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import * as pdfjsLib from 'pdfjs-dist'
import axios from 'axios'

// THIS IS THE CORRECT METHOD:
// We import the URL of the correct worker file using '?url'.
import pdfjsWorkerUrl from 'pdfjs-dist/build/pdf.worker.min.mjs?url'
pdfjsLib.GlobalWorkerOptions.workerSrc = pdfjsWorkerUrl

export const usePortfolioStore = defineStore('portfolio', () => {
  // THE REST OF THE FILE IS CORRECT AND REMAINS THE SAME
  const currentStep = ref(1)
  const resumeFile = ref(null)
  const resumeText = ref('')
  const themeColors = ref({
    primaryColor: '#1F5EFF',
    accentColor: '#3B82F6',
    darkColor: '#0F172A',
  })
  const generatedHtml = ref('')

  const loading = ref({
    isParsing: false,
    isGenerating: false,
  })
  const error = ref(null)

  const isReadyToGenerate = computed(() => resumeText.value.length > 100)

  const resetState = () => {
    currentStep.value = 1
    resumeFile.value = null
    resumeText.value = ''
    generatedHtml.value = ''
    error.value = null
  }

  const extractTextFromPdf = async (file) => {
    if (!file) return

    loading.value.isParsing = true
    error.value = null
    resumeText.value = ''

    try {
      const reader = new FileReader()

      reader.onload = async (event) => {
        try {
          const typedarray = new Uint8Array(event.target.result)
          const pdf = await pdfjsLib.getDocument({ data: typedarray }).promise

          let fullText = ''
          for (let i = 1; i <= pdf.numPages; i++) {
            const page = await pdf.getPage(i)
            const textContent = await page.getTextContent()
            const pageText = textContent.items.map((item) => item.str).join(' ')
            fullText += pageText + '\n'
          }

          resumeText.value = fullText.trim()
          currentStep.value = 2
        } catch (e) {
          console.error('Error parsing PDF:', e)
          error.value =
            'Failed to parse the PDF file. It might be corrupted or in an unsupported format.'
        } finally {
          loading.value.isParsing = false
        }
      }

      reader.readAsArrayBuffer(file)
    } catch (e) {
      console.error('Outer error during text extraction:', e)
      error.value = 'An unexpected error occurred. Please try again.'
      loading.value.isParsing = false
    }
  }

  const generatePortfolio = async () => {
    if (!isReadyToGenerate.value) {
      error.value = 'Resume text is too short to generate a portfolio.'
      return
    }

    loading.value.isGenerating = true
    error.value = null
    generatedHtml.value = ''

    try {
      const functionUrl = import.meta.env.VITE_CLOUD_FUNCTION_URL
      if (!functionUrl) {
        throw new Error('Cloud Function URL is not configured in .env.local')
      }

      const response = await axios.post(functionUrl, {
        resumeText: resumeText.value,
        primaryColor: themeColors.value.primaryColor,
        accentColor: themeColors.value.accentColor,
        darkColor: themeColors.value.darkColor,
      })

      if (response.data && response.data.html) {
        generatedHtml.value = response.data.html
        currentStep.value = 4
      } else {
        throw new Error('Received an invalid response from the server.')
      }
    } catch (e) {
      console.error('Error generating portfolio:', e)
      error.value =
        e.response?.data?.error ||
        e.message ||
        'An unknown error occurred during portfolio generation.'
    } finally {
      loading.value.isGenerating = false
    }
  }

  return {
    currentStep,
    resumeFile,
    resumeText,
    themeColors,
    generatedHtml,
    loading,
    error,
    isReadyToGenerate,
    extractTextFromPdf,
    generatePortfolio,
    resetState,
  }
})
