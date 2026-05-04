<template>
  <div
    class="bg-white rounded-2xl p-4 shadow hover:shadow-lg hover:scale-[1.02] transition"
  >
    <img :src="product.image" class="h-40 w-full object-contain" />
    <h2 class="mt-3 font-semibold text-sm line-clamp-2">{{ product.title }}</h2>
    <p class="text-accent font-bold mt-1">${{ product.price }}</p>
    <router-link :to="/product/${product.id}" class="text-xs text-gray-500">
      View Details
    </router-link>
  </div>
</template>

<script setup>
defineProps(["product"]);
</script>
