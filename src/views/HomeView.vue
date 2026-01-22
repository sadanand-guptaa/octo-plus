<template>
  <v-container>
    <v-row justify="center">
      <v-col cols="12" md="10" lg="8">
        <h1 class="text-h4 text-center font-weight-bold mb-2">Create Your Portfolio</h1>
        <p class="text-center text-medium-emphasis mb-8">
          Follow the steps below to generate your personal website in seconds.
        </p>

        <v-stepper
          v-model="portfolioStore.currentStep"
          :items="['Upload', 'Review', 'Customize', 'Preview']"
          alt-labels
        >
          <template v-slot:item.1>
            <FileUpload />
          </template>
          <template v-slot:item.2>
            <ReviewText />
          </template>
          <template v-slot:item.3>
            <ThemeSelector />
          </template>
          <template v-slot:item.4>
            <PortfolioPreview />
          </template>
        </v-stepper>

        <div class="d-flex justify-center mt-6">
          <v-btn
            v-if="portfolioStore.currentStep > 1"
            @click="portfolioStore.resetState"
            color="error"
            variant="text"
          >
            Start Over
          </v-btn>
        </div>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { usePortfolioStore } from '@/stores/portfolioStore'
import FileUpload from '@/components/FileUpload.vue'
import ReviewText from '@/components/ReviewText.vue'
import ThemeSelector from '@/components/ThemeSelector.vue'
import PortfolioPreview from '@/components/PortfolioPreview.vue'

const portfolioStore = usePortfolioStore()
</script>
