<template>
  <div
    class="city-wrapper"
    :style="{
      '--cols': cols,
      '--rows': rows,
      '--cell-size': cellSize + 'px',
    }"
  >
    <div class="city-grid">
      <div
        v-for="cell in cells"
        :key="cell.idx"
        class="city-cell"
        :class="cell.isRoad ? 'road' : 'block'"
      >
        <img
          v-if="carMap.get(`${cell.c}-${cell.r}`)"
          :src="car"
          alt="car"
          class="car-emoji"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { computed } from "vue";
import car from "../../../assets/car.png";

const props = defineProps({
  rows: { type: Number, default: 10 },
  cols: { type: Number, default: 12 },
  roadEvery: { type: Number, default: 3 },
  cellSize: { type: Number, default: 48 },
  cars: { type: Array, default: () => [] },
});

const cells = computed(() => {
  const cellCount = props.rows * props.cols;
  return Array.from({ length: cellCount }, (_, idx) => {
    const r = Math.floor(idx / props.cols);
    const c = idx % props.cols;
    const isRoadRow = r % props.roadEvery === props.roadEvery - 1;
    const isRoadCol = c % props.roadEvery === props.roadEvery - 1;
    return { idx, r, c, isRoad: isRoadRow || isRoadCol };
  });
});

const carMap = computed(
  () => new Map(props.cars.map((car) => [`${car.x}-${car.y}`, car]))
);
</script>

<style scoped>
.city-wrapper {
  width: max-content;
  margin: 12px;
  background: #bfc7cf;
  padding: 8px;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.08);
}
.city-grid {
  display: grid;
  grid-template-columns: repeat(var(--cols), var(--cell-size));
  grid-template-rows: repeat(var(--rows), var(--cell-size));
  gap: 2px;
  background: #9aa3ab;
  border-radius: 6px;
  overflow: hidden;
}
.city-cell {
  width: var(--cell-size);
  height: var(--cell-size);
  display: flex;
  align-items: center;
  justify-content: center;
  position: relative;
}
.city-cell.block {
  background: linear-gradient(#e9ecef, #f3f5f7);
}
.city-cell.road {
  background: #666;
  border-radius: 4px;
}
.city-cell.road::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 8%;
  right: 8%;
  height: 3px;
  transform: translateY(-50%);
  background: repeating-linear-gradient(
    to right,
    #fff,
    #fff 6px,
    transparent 6px,
    transparent 12px
  );
  opacity: 0.9;
  border-radius: 2px;
}
.car-emoji {
  width: 20px;
  height: 20px;
  object-fit: contain;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.4));
  position: absolute;
  z-index: 10;
}
</style>
