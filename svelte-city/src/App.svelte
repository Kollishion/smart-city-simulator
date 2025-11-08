<script>
  import CityMap from "./lib/CityMap.svelte";

  let rows = 10;
  let cols = 12;
  let cars = Array.from({ length: 8 }, (_, i) => ({
    id: i + 1,
    x: Math.floor(Math.random() * cols),
    y: Math.floor(Math.random() * rows)
  }));

  function randomMove() {
    cars = cars.map(car => {
      let nx = Math.max(0, Math.min(cols - 1, car.x + Math.floor(Math.random() * 3) - 1));
      let ny = Math.max(0, Math.min(rows - 1, car.y + Math.floor(Math.random() * 3) - 1));
      return { ...car, x: nx, y: ny };
    });
  }

  const moveInterval = setInterval(randomMove, 800);
</script>

<main>
  <h2>Virtual City — Svelte</h2>
  <CityMap {rows} {cols} roadEvery={3} cellSize={46} {cars} />
</main>
