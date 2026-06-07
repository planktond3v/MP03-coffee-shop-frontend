<script setup>
import { onMounted, reactive, ref } from 'vue'
import { Plus, Pencil, Trash2, X } from 'lucide-vue-next'
import { productService, categoryService } from '@/services/productService'
import { useToast } from 'vue-toastification'
import { useToastError } from '@/composables/useToastError'
import { formatCurrency } from '@/utils/format'
import EmptyState from '@/components/EmptyState.vue'

const products = ref([])
const categories = ref([])
const loading = ref(true)
const saving = ref(false)
const showModal = ref(false)
const editingId = ref(null)
const toast = useToast()
const toastError = useToastError()

const form = reactive({
  name: '',
  description: '',
  price: '',
  stock: '',
  imageUrl: '',
  categoryId: '',
})

async function load() {
  loading.value = true
  try {
    const [page, cats] = await Promise.all([
      productService.list({ size: 100 }),
      categoryService.list(),
    ])
    products.value = page.content
    categories.value = cats
  } catch (e) {
    toastError(e, 'Failed to load products')
  } finally {
    loading.value = false
  }
}

function openCreate() {
  editingId.value = null
  Object.assign(form, { name: '', description: '', price: '', stock: '', imageUrl: '', categoryId: categories.value[0]?.id || '' })
  showModal.value = true
}

function openEdit(p) {
  editingId.value = p.id
  Object.assign(form, {
    name: p.name,
    description: p.description,
    price: p.price,
    stock: p.stock,
    imageUrl: p.imageUrl,
    categoryId: p.categoryId,
  })
  showModal.value = true
}

async function save() {
  saving.value = true
  try {
    const payload = {
      name: form.name,
      description: form.description,
      price: Number(form.price),
      stock: Number(form.stock),
      imageUrl: form.imageUrl,
      categoryId: Number(form.categoryId),
    }
    if (editingId.value) {
      await productService.update(editingId.value, payload)
      toast.success('Product updated')
    } else {
      await productService.create(payload)
      toast.success('Product created')
    }
    showModal.value = false
    await load()
  } catch (e) {
    toastError(e, 'Failed to save product')
  } finally {
    saving.value = false
  }
}

async function remove(p) {
  if (!confirm(`Delete ${p.name}?`)) return
  try {
    await productService.remove(p.id)
    toast.success('Product deleted')
    await load()
  } catch (e) {
    toastError(e, 'Failed to delete product')
  }
}

onMounted(load)
</script>

<template>
  <div>
    <div class="flex items-center justify-between mb-6">
      <h1 class="font-display text-2xl gradient-text">
        Products
      </h1>
      <button
        class="btn-primary"
        data-testid="new-product"
        @click="openCreate"
      >
        <Plus class="w-4 h-4" /> New product
      </button>
    </div>

    <div
      v-if="loading"
      class="glass h-64 shimmer animate-shimmer"
    />
    <EmptyState
      v-else-if="!products.length"
      title="No products"
    />

    <div
      v-else
      class="glass overflow-x-auto"
    >
      <table class="w-full text-sm">
        <thead>
          <tr class="text-left text-slate-400 border-b border-white/10">
            <th class="px-4 py-3">
              Name
            </th>
            <th class="px-4 py-3">
              Category
            </th>
            <th class="px-4 py-3">
              Price
            </th>
            <th class="px-4 py-3">
              Stock
            </th>
            <th class="px-4 py-3 text-right">
              Actions
            </th>
          </tr>
        </thead>
        <tbody>
          <tr
            v-for="p in products"
            :key="p.id"
            class="border-b border-white/5 hover:bg-white/5"
            data-testid="product-row"
          >
            <td class="px-4 py-3 text-slate-200">
              {{ p.name }}
            </td>
            <td class="px-4 py-3">
              <span class="badge bg-cyber-purple/20 text-cyber-purple">{{ p.categoryName }}</span>
            </td>
            <td class="px-4 py-3 mono text-cyber-cyan">
              {{ formatCurrency(p.price) }}
            </td>
            <td
              class="px-4 py-3 mono"
              :class="p.stock <= 10 ? 'text-cyber-pink' : 'text-slate-400'"
            >
              {{ p.stock }}
            </td>
            <td class="px-4 py-3">
              <div class="flex items-center justify-end gap-2">
                <button
                  class="btn-ghost !p-2"
                  @click="openEdit(p)"
                >
                  <Pencil class="w-4 h-4" />
                </button>
                <button
                  class="btn-danger !p-2"
                  @click="remove(p)"
                >
                  <Trash2 class="w-4 h-4" />
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>

    <!-- Modal -->
    <Teleport to="body">
      <div
        v-if="showModal"
        class="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
      >
        <div class="glass neon-border w-full max-w-lg p-6">
          <div class="flex items-center justify-between mb-5">
            <h2 class="font-display text-lg text-slate-100">
              {{ editingId ? 'Edit product' : 'New product' }}
            </h2>
            <button
              class="text-slate-400 hover:text-cyber-pink"
              @click="showModal = false"
            >
              <X class="w-5 h-5" />
            </button>
          </div>

          <form
            class="space-y-3"
            @submit.prevent="save"
          >
            <input
              v-model="form.name"
              class="input"
              placeholder="Name"
              required
              data-testid="form-name"
            >
            <textarea
              v-model="form.description"
              class="input"
              rows="2"
              placeholder="Description"
            />
            <div class="grid grid-cols-2 gap-3">
              <input
                v-model="form.price"
                type="number"
                min="0"
                class="input"
                placeholder="Price"
                required
                data-testid="form-price"
              >
              <input
                v-model="form.stock"
                type="number"
                min="0"
                class="input"
                placeholder="Stock"
                required
                data-testid="form-stock"
              >
            </div>
            <input
              v-model="form.imageUrl"
              class="input"
              placeholder="Image URL"
            >
            <select
              v-model="form.categoryId"
              class="input"
              required
              data-testid="form-category"
            >
              <option
                value=""
                disabled
              >
                Select category
              </option>
              <option
                v-for="c in categories"
                :key="c.id"
                :value="c.id"
              >
                {{ c.name }}
              </option>
            </select>
            <div class="flex justify-end gap-3 pt-2">
              <button
                type="button"
                class="btn-ghost"
                @click="showModal = false"
              >
                Cancel
              </button>
              <button
                type="submit"
                class="btn-primary"
                :disabled="saving"
                data-testid="form-submit"
              >
                {{ saving ? 'Saving...' : 'Save' }}
              </button>
            </div>
          </form>
        </div>
      </div>
    </Teleport>
  </div>
</template>
