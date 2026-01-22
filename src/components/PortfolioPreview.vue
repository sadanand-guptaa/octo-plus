<template>
  <v-card flat>
    <v-card-title class="text-center">Your Portfolio is Ready!</v-card-title>
    <v-card-subtitle class="text-center">Here's a preview of your new website.</v-card-subtitle>

    <v-card-text>
      <div v-if="portfolioStore.loading.isGenerating" class="text-center pa-16">
        <v-progress-circular indeterminate color="primary" size="64"></v-progress-circular>
        <p class="mt-4 text-medium-emphasis">
          AI is building your website... this may take a moment.
        </p>
      </div>

      <v-alert
        v-if="portfolioStore.error && !portfolioStore.loading.isGenerating"
        type="error"
        class="my-4"
      >
        <p>Something went wrong:</p>
        <p class="font-weight-bold">{{ portfolioStore.error }}</p>
        <v-btn @click="portfolioStore.currentStep--" small class="mt-2"
          >Go Back and Try Again</v-btn
        >
      </v-alert>

      <div v-if="portfolioStore.generatedHtml" class="mt-4">
        <div class="d-flex justify-end mb-4">
          <v-btn @click="downloadHtml" color="primary" variant="flat">
            <v-icon left>mdi-download</v-icon>
            Download HTML file
          </v-btn>
        </div>
        <!-- Show theme color preview above the iframe -->
        <div
          class="mb-2"
          :style="{
            height: '8px',
            borderRadius: '4px 4px 0 0',
            background: `linear-gradient(90deg, ${portfolioStore.themeColors.primaryColor}, ${portfolioStore.themeColors.accentColor}, ${portfolioStore.themeColors.darkColor})`,
          }"
        ></div>
        <v-card variant="outlined">
          <div class="portfolio-iframe-wrapper">
            <iframe
              :srcdoc="portfolioStore.generatedHtml"
              frameborder="0"
              class="portfolio-iframe"
              sandbox
            ></iframe>
          </div>
        </v-card>
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { usePortfolioStore } from '@/stores/portfolioStore'
const portfolioStore = usePortfolioStore()

const downloadHtml = () => {
  const blob = new Blob([portfolioStore.generatedHtml], { type: 'text/html' })
  const link = document.createElement('a')
  link.href = URL.createObjectURL(blob)
  link.download = 'portfolio.html'
  document.body.appendChild(link)
  link.click()
  document.body.removeChild(link)
}
</script>

<style scoped>
.portfolio-iframe-wrapper {
  width: 100%;
  /* 16:9 aspect ratio for desktop/tablet, auto for mobile */
  aspect-ratio: 16 / 9;
  min-height: 320px;
  max-height: 80vh;
  display: flex;
  justify-content: center;
  align-items: stretch;
}

.portfolio-iframe {
  width: 100%;
  height: 100%;
  min-height: 320px;
  border-radius: 4px;
  background: #fff;
  border: none;
}

/* Responsive adjustments */
@media (max-width: 900px) {
  .portfolio-iframe-wrapper {
    aspect-ratio: 4 / 5;
    min-height: 300px;
  }
}
@media (max-width: 600px) {
  .portfolio-iframe-wrapper {
    aspect-ratio: unset;
    min-height: 220px;
    height: 60vw;
    max-height: 60vw;
  }
  .portfolio-iframe {
    min-height: 220px;
    height: 100%;
  }
}
</style>
