<script setup lang="ts">
import { ref } from "vue";
import { Item } from "@/assets/types/types";

const hoverItem = ref(false);
const props = defineProps<{ item: Item }>();
const emit = defineEmits(['delete-tasks'])

const handleButton = () =>{
  emit('delete-tasks',props.item.id)
}
</script>

<template>
  <div
    class="list-item"
    @mouseenter="hoverItem = true"
    @mouseleave="hoverItem = false"
  >
    <p class="item-title">{{ item.title }}</p>
    <button v-if="hoverItem" @click="handleButton">
      <img src="../assets/images/delete.png" alt="" />
    </button>
  </div>
</template>

<style scoped>
.list-item {
  background-color: lightgray;
  padding: 10px 10px;
  border-radius: 10px;
  gap: 10px;
  position: relative;
}
img {
  width: 15px;
  height: 15px;
}
button {
  position: absolute;
  right: 0;
  height: 100%;
  top: 0;
  border-radius: 0 5px 5px 0;
  background-color: red;
}
</style>
