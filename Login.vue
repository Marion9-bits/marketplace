<template>
  <div class="flex justify-center items-center h-screen">
    <form
      @submit.prevent="submit"
      class="bg-white p-6 rounded-xl shadow w-80 space-y-4"
    >
      <input
        v-model="username"
        placeholder="Username"
        class="border p-2 w-full"
      />
      <input
        v-model="password"
        type="password"
        placeholder="Password"
        class="border p-2 w-full"
      />
      <button class="bg-accent text-white w-full p-2 rounded">Login</button>
    </form>
  </div>
</template>

<script setup>
import { ref } from "vue";
import { useAuthStore } from "../store/auth";

const store = useAuthStore();
const username = ref("");
const password = ref("");

const submit = async () => {
  await store.login({ username: username.value, password: password.value });
};
</script>
