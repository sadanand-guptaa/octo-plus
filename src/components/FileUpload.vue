<template>
  <v-card flat>
    <v-card-title class="text-center">Upload Your Resume</v-card-title>
    <v-card-subtitle class="text-center">We only support PDF files for now.</v-card-subtitle>
    <v-card-text>
      <v-file-input
        v-model="file"
        label="Select your PDF resume"
        accept=".pdf"
        variant="outlined"
        prepend-icon="mdi-file-pdf-box"
        :loading="portfolioStore.loading.isParsing"
        @update:modelValue="handleFileUpload"
      ></v-file-input>
      <v-alert v-if="portfolioStore.error" type="error" class="mt-4" dense>
        {{ portfolioStore.error }}
      </v-alert>
      <v-alert
        v-if="portfolioStore.resumeText && !portfolioStore.loading.isParsing"
        type="success"
        class="mt-4"
        dense
      >
        Resume extracted successfully! Click Next to review.
      </v-alert>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref, watch } from 'vue'
import { usePortfolioStore } from '@/stores/portfolioStore'

const portfolioStore = usePortfolioStore()
const file = ref(null)

const handleFileUpload = (selectedFile) => {
  // selectedFile is a single File object or null
  if (selectedFile) {
    portfolioStore.extractTextFromPdf(selectedFile)
  }
}

// Optional: clear file input if user goes back to this step
watch(
  () => portfolioStore.currentStep,
  (step) => {
    if (step === 1) file.value = null
  },
)
</script>
