<template>
  <v-card flat>
    <v-card-title class="text-center">Review Extracted Content</v-card-title>
    <v-card-subtitle class="text-center"
      >Make any necessary corrections before proceeding.</v-card-subtitle
    >
    <v-card-text>
      <v-textarea
        v-model="portfolioStore.resumeText"
        label="Extracted Resume Text"
        variant="outlined"
        rows="15"
        auto-grow
        :counter="true"
      ></v-textarea>
    </v-card-text>
    <v-card-actions class="justify-end">
      <v-btn @click="portfolioStore.currentStep--" variant="text">Back</v-btn>
      <v-btn @click="portfolioStore.currentStep++" color="primary" variant="flat"
        >Next: Customize</v-btn
      >
    </v-card-actions>
  </v-card>
</template>

<script setup>
import { usePortfolioStore } from '@/stores/portfolioStore'
const portfolioStore = usePortfolioStore()
</script>
