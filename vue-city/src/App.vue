<template>
  <div style="padding: 24px">
    <h2>Virtual City — Vue 3</h2>
    <CityMap
      :rows="rows"
      :cols="cols"
      :roadEvery="3"
      :cellSize="46"
      :cars="cars"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from "vue";
import CityMap from "./components/CityMap.vue";

const rows = 10;
const cols = 12;
const cars = ref(
  Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    x: Math.floor(Math.random() * cols),
    y: Math.floor(Math.random() * rows),
  }))
);

let interval;
onMounted(() => {
  interval = setInterval(() => {
    cars.value = cars.value.map((car) => {
      let nx = Math.max(
        0,
        Math.min(cols - 1, car.x + Math.floor(Math.random() * 3) - 1)
      );
      let ny = Math.max(
        0,
        Math.min(rows - 1, car.y + Math.floor(Math.random() * 3) - 1)
      );
      return { ...car, x: nx, y: ny };
    });
  }, 800);
});
onUnmounted(() => clearInterval(interval));
</script>
