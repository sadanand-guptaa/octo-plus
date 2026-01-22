<template>
  <v-card flat>
    <v-card-title class="text-center">Choose Your Theme</v-card-title>
    <v-card-subtitle class="text-center">Select the colors for your new website.</v-card-subtitle>
    <v-card-text>
      <v-row>
        <v-col cols="12" md="4">
          <label class="font-weight-medium">Primary Color</label>
          <v-text-field
            v-model="portfolioStore.themeColors.primaryColor"
            hide-details
            class="ma-0 pa-0"
            solo
          >
            <template v-slot:append-inner>
              <v-menu
                v-model="menu1"
                top
                nudge-bottom="105"
                nudge-left="16"
                :close-on-content-click="false"
              >
                <template v-slot:activator="{ props }">
                  <div :style="swatch(portfolioStore.themeColors.primaryColor)" v-bind="props" />
                </template>
                <v-card>
                  <v-card-text class="pa-0">
                    <v-color-picker v-model="portfolioStore.themeColors.primaryColor" flat />
                  </v-card-text>
                </v-card>
              </v-menu>
            </template>
          </v-text-field>
        </v-col>
        <v-col cols="12" md="4">
          <label class="font-weight-medium">Accent Color</label>
          <v-text-field
            v-model="portfolioStore.themeColors.accentColor"
            hide-details
            class="ma-0 pa-0"
            solo
          >
            <template v-slot:append-inner>
              <v-menu
                v-model="menu2"
                top
                nudge-bottom="105"
                nudge-left="16"
                :close-on-content-click="false"
              >
                <template v-slot:activator="{ props }">
                  <div :style="swatch(portfolioStore.themeColors.accentColor)" v-bind="props" />
                </template>
                <v-card>
                  <v-card-text class="pa-0">
                    <v-color-picker v-model="portfolioStore.themeColors.accentColor" flat />
                  </v-card-text>
                </v-card>
              </v-menu>
            </template>
          </v-text-field>
        </v-col>
        <v-col cols="12" md="4">
          <label class="font-weight-medium">Dark/Hero Color</label>
          <v-text-field
            v-model="portfolioStore.themeColors.darkColor"
            hide-details
            class="ma-0 pa-0"
            solo
          >
            <template v-slot:append-inner>
              <v-menu
                v-model="menu3"
                top
                nudge-bottom="105"
                nudge-left="16"
                :close-on-content-click="false"
              >
                <template v-slot:activator="{ props }">
                  <div :style="swatch(portfolioStore.themeColors.darkColor)" v-bind="props" />
                </template>
                <v-card>
                  <v-card-text class="pa-0">
                    <v-color-picker v-model="portfolioStore.themeColors.darkColor" flat />
                  </v-card-text>
                </v-card>
              </v-menu>
            </template>
          </v-text-field>
        </v-col>
      </v-row>
    </v-card-text>
    <v-card-actions class="justify-space-between">
      <v-btn @click="portfolioStore.currentStep--" variant="text">Back</v-btn>
      <v-btn
        @click="portfolioStore.generatePortfolio"
        color="success"
        variant="flat"
        size="large"
        :loading="portfolioStore.loading.isGenerating"
        :disabled="!portfolioStore.isReadyToGenerate"
      >
        <v-icon left>mdi-auto-fix</v-icon>
        Generate Portfolio
      </v-btn>
    </v-card-actions>
    <v-alert
      v-if="portfolioStore.error && portfolioStore.currentStep === 3"
      type="error"
      class="mt-4"
      dense
    >
      {{ portfolioStore.error }}
    </v-alert>
  </v-card>
</template>

<script setup>
import { ref, computed } from 'vue'
import { usePortfolioStore } from '@/stores/portfolioStore'

const portfolioStore = usePortfolioStore()
const menu1 = ref(false)
const menu2 = ref(false)
const menu3 = ref(false)

const swatch = (color) => {
  return {
    backgroundColor: color,
    cursor: 'pointer',
    height: '30px',
    width: '30px',
    borderRadius: '4px',
    border: '1px solid #E0E0E0',
    transition: 'border-radius 0.2s ease-in-out',
  }
}
</script>
