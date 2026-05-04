import { defineStore } from 'pinia'
import { getProducts } from '../api/api'

export const useProductStore = defineStore('products', {
  state: () => ({
    items: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetch() {
      this.loading = true
      this.error = null
      try {
        const res = await getProducts()
        this.items = res.data
      } catch {
        this.error = 'Error loading products'
      } finally {
        this.loading = false
      }
    }
  }
})