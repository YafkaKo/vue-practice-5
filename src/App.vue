<script setup lang="ts">
import { ref } from "vue";
import ListItem from "./components/TaskCard.vue";
import type { Item } from "./assets/types/types";
import TaskInput from "./components/TaskInput.vue";
import TaskFooter from "./components/TaskFooter.vue";

const list = ref<Item[]>([
  {
    id: 1,
    title: 'Задача 1',
  },
  {
    id: 2,
    title: 'Задача 2',
  },
  {
    id: 3,
    title: 'Задача 3',
  },
])

const clearTasks = () =>{
  list.value = []
  console.log(list.value)

}

const addTask = (title:string) =>{
  let obj = {
    id: Date.now(),
    title: title,
  }
  list.value.push(obj)
  console.log(list.value)
}


const deleteTask = (id:number) =>{
  const index = list.value.findIndex(item => item.id === id)
  list.value.splice(index, 1)
  console.log(list.value)
}

</script>

<template>
  <div class="app">
    <h1>Todo App</h1>
    <TaskInput  @add-task="addTask"/>
    <div class="list" v-for="item in list">
      <ListItem @delete-tasks="deleteTask" :item="item"/>
    </div>
    <TaskFooter :length="list.length" @clear-tasks="clearTasks"/>
  </div>
</template>

<style>
p{
  margin: 0;
}
button {
  border: none;
  background-color: transparent;
  cursor: pointer;
  color: #fff;
  background-color: purple;
    border-radius: 5px;
}
.app {
  width: 300px;
  display: flex;
  padding: 20px;
  flex-direction: column;
  background-color: #fff;
  border-radius: 10px;
}
h1 {
  margin: 0;
  margin-bottom: 20px;
}
.add-block {
  display: flex;
  justify-content: space-between;
  gap: 20px;
  margin-bottom: 10px;
}
.add-block input {
  width: 100%;
  border: 1px solid gray;
  padding: 10px 5px;
  border-radius: 5px;
}
.add-block button {
  max-width: 37px;
  height: 37px;
  flex-grow: 1;
  font-size: 33px;
}
.list{
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 10px;
}
.bottom{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.bottom button{
  padding: 10px 10px;
}
</style>
