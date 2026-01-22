<template>
  <v-app-bar app color="surface" flat border>
    <v-container class="d-flex align-center">
      <img src="/logo.png" alt="Octopus G Logo" height="32" class="mr-3" />
      <v-toolbar-title class="font-weight-bold">Octopus G</v-toolbar-title>
      <v-spacer></v-spacer>
      <template v-if="authStore.user">
        <span class="text-body-2 mr-4 d-none d-sm-inline">{{ authStore.user.email }}</span>
        <v-btn @click="authStore.logout" color="primary" variant="flat">Logout</v-btn>
      </template>
    </v-container>
  </v-app-bar>
</template>

<script setup>
import { useAuthStore } from '@/stores/authStore'
const authStore = useAuthStore()
</script>
