<script>
  import car from "../../../assets/car.png";
  export let rows = 10;
  export let cols = 12;
  export let roadEvery = 3;
  export let cellSize = 48;
  export let cars = [];

  $: cellCount = rows * cols;
  $: cells = Array.from({ length: cellCount }, (_, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const isRoadRow = (r % roadEvery) === (roadEvery - 1);
    const isRoadCol = (c % roadEvery) === (roadEvery - 1);
    const isRoad = isRoadRow || isRoadCol;
    return { idx, r, c, isRoad };
  });

  $: carMap = new Map(cars.map(car => [`${car.x}-${car.y}`, car]));
</script>

<style>
  .city-wrapper {
    width: max-content;
    margin: 12px;
    background: #bfc7cf;
    padding: 8px;
    border-radius: 8px;
    box-shadow: 0 6px 18px rgba(0,0,0,0.08);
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
    font-size: 18px;
  }
</style>

<div
  class="city-wrapper"
  style="--cols:{cols}; --rows:{rows}; --cell-size:{cellSize}px"
>
  <div class="city-grid">
    {#each cells as cell}
      <div
        class="city-cell {cell.isRoad ? 'road' : 'block'}"
        title="({cell.c},{cell.r})"
      >
        {#if carMap.has(`${cell.c}-${cell.r}`)}
          <span class="car-emoji">{car}</span>
        {/if}
      </div>
    {/each}
  </div>
</div>
