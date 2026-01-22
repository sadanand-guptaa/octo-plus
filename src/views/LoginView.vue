<template>
  <v-container class="fill-height" fluid>
    <v-row align="center" justify="center">
      <v-col cols="12" sm="8" md="6" lg="4">
        <v-card class="elevation-12" variant="flat" border>
          <v-toolbar color="primary" dark>
            <v-toolbar-title class="text-center">Octopus G</v-toolbar-title>
          </v-toolbar>
          <v-card-text>
            <v-tabs v-model="tab" grow>
              <v-tab value="login">Login</v-tab>
              <v-tab value="signup">Sign Up</v-tab>
            </v-tabs>
            <v-window v-model="tab">
              <v-window-item value="login">
                <v-form @submit.prevent="handleLogin" class="mt-6">
                  <v-text-field
                    v-model="loginForm.email"
                    label="Email"
                    name="login-email"
                    prepend-inner-icon="mdi-email"
                    type="email"
                    variant="outlined"
                    required
                  ></v-text-field>
                  <v-text-field
                    v-model="loginForm.password"
                    label="Password"
                    name="login-password"
                    prepend-inner-icon="mdi-lock"
                    type="password"
                    variant="outlined"
                    required
                  ></v-text-field>
                  <v-btn
                    type="submit"
                    color="primary"
                    block
                    :loading="authStore.loading"
                    class="mt-2"
                    >Login</v-btn
                  >
                </v-form>
              </v-window-item>
              <v-window-item value="signup">
                <v-form @submit.prevent="handleSignup" class="mt-6">
                  <v-text-field
                    v-model="signupForm.email"
                    label="Email"
                    name="signup-email"
                    prepend-inner-icon="mdi-email"
                    type="email"
                    variant="outlined"
                    required
                  ></v-text-field>
                  <v-text-field
                    v-model="signupForm.password"
                    label="Password"
                    name="signup-password"
                    prepend-inner-icon="mdi-lock"
                    type="password"
                    variant="outlined"
                    required
                  ></v-text-field>
                  <v-btn
                    type="submit"
                    color="primary"
                    block
                    :loading="authStore.loading"
                    class="mt-2"
                    >Sign Up</v-btn
                  >
                </v-form>
              </v-window-item>
            </v-window>
          </v-card-text>
          <v-alert v-if="authStore.error" type="error" dense class="ma-4">
            {{ authStore.error }}
          </v-alert>
        </v-card>
      </v-col>
    </v-row>
  </v-container>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useAuthStore } from '@/stores/authStore'

const tab = ref('login')
const authStore = useAuthStore()

const loginForm = reactive({
  email: '',
  password: '',
})

const signupForm = reactive({
  email: '',
  password: '',
})

const handleLogin = () => {
  authStore.login(loginForm.email, loginForm.password)
}

const handleSignup = () => {
  authStore.signup(signupForm.email, signupForm.password)
}
</script>
