<script setup>
import { ref } from 'vue'
import { useRoute, useRouter, RouterLink } from 'vue-router'
import { useForm, useField } from 'vee-validate'
import * as yup from 'yup'
import { Coffee, Mail, Lock } from 'lucide-vue-next'
import { useAuthStore } from '@/stores/auth'
import { useToast } from 'vue-toastification'
import { useToastError } from '@/composables/useToastError'

const route = useRoute()
const router = useRouter()
const auth = useAuthStore()
const toast = useToast()
const toastError = useToastError()
const submitting = ref(false)

const isAdmin = route.meta.admin === true

const schema = yup.object({
  email: yup.string().required('Email is required').email('Invalid email'),
  password: yup.string().required('Password is required').min(6, 'Min 6 characters'),
})

const { handleSubmit, errors } = useForm({ validationSchema: schema })
const { value: email } = useField('email')
const { value: password } = useField('password')

const onSubmit = handleSubmit(async (values) => {
  submitting.value = true
  try {
    const data = await auth.login(values)
    toast.success(`Welcome back, ${data.fullName}`)
    if (data.role === 'ADMIN') {
      router.push({ name: 'admin-dashboard' })
    } else {
      router.push(route.query.redirect || { name: 'home' })
    }
  } catch (e) {
    toastError(e, 'Login failed')
  } finally {
    submitting.value = false
  }
})
</script>

<template>
  <div class="min-h-[80vh] flex items-center justify-center px-4">
    <div class="glass neon-border w-full max-w-md p-8">
      <div class="text-center mb-8">
        <Coffee class="w-12 h-12 text-cyber-cyan mx-auto animate-glow rounded-full p-1 mb-3" />
        <h1 class="font-display text-2xl gradient-text">
          {{ isAdmin ? 'ADMIN ACCESS' : 'WELCOME BACK' }}
        </h1>
        <p class="text-slate-500 text-sm mt-1">
          Sign in to continue
        </p>
      </div>

      <form
        class="space-y-4"
        @submit.prevent="onSubmit"
      >
        <div>
          <label class="text-xs text-slate-400 mb-1 block">Email</label>
          <div class="relative">
            <Mail class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              v-model="email"
              type="email"
              class="input pl-10"
              placeholder="you@coffeeshop.local"
              data-testid="email"
            >
          </div>
          <p
            v-if="errors.email"
            class="text-cyber-pink text-xs mt-1"
          >
            {{ errors.email }}
          </p>
        </div>

        <div>
          <label class="text-xs text-slate-400 mb-1 block">Password</label>
          <div class="relative">
            <Lock class="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              v-model="password"
              type="password"
              class="input pl-10"
              placeholder="••••••••"
              data-testid="password"
            >
          </div>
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
          data-testid="login-submit"
        >
          {{ submitting ? 'Authenticating...' : 'Sign in' }}
        </button>
      </form>

      <p
        v-if="!isAdmin"
        class="text-center text-sm text-slate-500 mt-6"
      >
        No account?
        <RouterLink
          :to="{ name: 'register' }"
          class="text-cyber-cyan hover:underline"
        >
          Register
        </RouterLink>
      </p>
    </div>
  </div>
</template>
