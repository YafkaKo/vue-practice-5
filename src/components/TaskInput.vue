<script setup lang="ts">
import { ref } from 'vue';
const emit = defineEmits(['add-task'])

const inputValue = ref("");
const handleInput = () =>{
  emit('add-task',inputValue.value)
  inputValue.value = ''
}
</script>

<template>
  <div class="add-block">
    <input type="text" placeholder="Add your new todo" v-model="inputValue" />
    <button @click="handleInput">+</button>
  </div>
</template>
