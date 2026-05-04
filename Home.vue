<template>
  <div class="p-6">
    <input
      v-model="search"
      placeholder="Search..."
      class="w-full p-3 border rounded-lg mb-6"
    />

    <div v-if="store.loading" class="text-center">Loading...</div>
    <div v-if="store.error" class="text-center text-red-500">
      {{ store.error }}
    </div>

    <div class="grid grid-cols-2 md:grid-cols-4 gap-6">
      <ProductCard v-for="p in filtered" :key="p.id" :product="p" />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from "vue";
import { useProductStore } from "../store/products";
import ProductCard from "../components/ProductCard.vue";

const store = useProductStore();
const search = ref("");

onMounted(store.fetch);

const filtered = computed(() =>
  store.items.filter((p) =>
    p.title.toLowerCase().includes(search.value.toLowerCase()),
  ),
);
</script>
