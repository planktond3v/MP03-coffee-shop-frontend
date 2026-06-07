<script setup>
import { ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { UserPlus } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'vue-toastification'
import { useToastError } from '@/composables/useToastError'

const router = useRouter()
const auth = useAuthStore()
const toast = useToast()
const toastError = useToastError()
const submitting = ref(false)

const schema = yup.object({
  fullName: yup.string().required('Full name is required').min(2),
  email: yup.string().required('Email is required').email('Invalid email'),
  password: yup.string().required('Password is required').min(8, 'Min 8 characters'),
})

const { handleSubmit, errors } = useForm({ validationSchema: schema })
const { value: fullName } = useField('fullName')
const { value: email } = useField('email')
const { value: password } = useField('password')

const onSubmit = handleSubmit(async (values) => {
  submitting.value = true
  try {
    await auth.register(values)
    toast.success('Account created!')
    router.push({ name: 'home' })
  } catch (e) {
    toastError(e, 'Registration failed')
  } finally {
    submitting.value = false
  }
})
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4">
    <div class="glass neon-border w-full max-w-md p-8">
      <div class="text-center mb-8">
        <UserPlus class="w-12 h-12 text-cyber-cyan mx-auto animate-glow rounded-full p-1 mb-3" />
        <h1 class="font-display text-2xl gradient-text">
          JOIN THE GRID
        </h1>
        <p class="text-slate-500 text-sm mt-1">
          Create your customer account
        </p>
      </div>

      <form
        class="space-y-4"
        @submit.prevent="onSubmit"
      >
        <div>
          <label class="text-xs text-slate-400 mb-1 block">Full name</label>
          <input
            v-model="fullName"
            type="text"
            class="input"
            placeholder="Jane Doe"
            data-testid="fullName"
          >
          <p
            v-if="errors.fullName"
            class="text-cyber-pink text-xs mt-1"
          >
            {{ errors.fullName }}
          </p>
        </div>
        <div>
          <label class="text-xs text-slate-400 mb-1 block">Email</label>
          <input
            v-model="email"
            type="email"
            class="input"
            placeholder="you@example.com"
            data-testid="email"
          >
          <p
            v-if="errors.email"
            class="text-cyber-pink text-xs mt-1"
          >
            {{ errors.email }}
          </p>
        </div>
        <div>
          <label class="text-xs text-slate-400 mb-1 block">Password</label>
          <input
            v-model="password"
            type="password"
            class="input"
            placeholder="••••••••"
            data-testid="password"
          >
          <p
            v-if="errors.password"
            class="text-cyber-pink text-xs mt-1"
          >
            {{ errors.password }}
          </p>
        </div>

        <button
          type="submit"
          class="btn-primary w-full"
          :disabled="submitting"
          data-testid="register-submit"
        >
          {{ submitting ? 'Creating...' : 'Create account' }}
        </button>
      </form>

      <p class="text-center text-sm text-slate-500 mt-6">
        Already registered?
        <RouterLink
          :to="{ name: 'login' }"
          class="text-cyber-cyan hover:underline"
        >
          Sign in
        </RouterLink>
      </p>
    </div>
  </div>
</template>
