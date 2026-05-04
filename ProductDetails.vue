<template>
  <div v-if="product" class="p-6 max-w-3xl mx-auto">
    <img :src="product.image" class="h-64 mx-auto" />
    <h1 class="text-xl font-bold mt-4">{{ product.title }}</h1>
    <p class="text-accent font-bold mt-2">${{ product.price }}</p>
    <p class="text-gray-600 mt-3">{{ product.description }}</p>
  </div>
</template>

<script setup>
import { ref, onMounted } from "vue";
import { useRoute } from "vue-router";
import { getProduct } from "../api/api";

const route = useRoute();
const product = ref(null);

onMounted(async () => {
  const res = await getProduct(route.params.id);
  product.value = res.data;
});
</script>
