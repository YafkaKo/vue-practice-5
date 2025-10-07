<script setup lang="ts">
  const props = defineProps<{length:Number}>()
  const emit = defineEmits(['clear-tasks'])

  const handleButton = () =>{
    emit('clear-tasks')
  }
</script>

<template>
  <div class="bottom" v-if="length">
    <p>You have {{ length }} pending tasks</p>
    <button @click="handleButton">Clear All</button>
  </div>
  <div class="bottom" v-else>
    <p>All tasks is completed!</p>
  </div>
</template>
