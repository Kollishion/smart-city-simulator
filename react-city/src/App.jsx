import React, { useState, useEffect } from "react";
import CityMap from "./CityMap";
import car from "../../assets/car.png";

function randomCars(n, cols, rows) {
  const cars = [];
  for (let i = 0; i < n; i++) {
    cars.push({
      id: i + 1,
      x: Math.floor(Math.random() * cols),
      y: Math.floor(Math.random() * rows),
      icon: { car },
    });
  }
  return cars;
}

export default function App() {
  const cols = 12;
  const rows = 10;
  const [cars, setCars] = useState(() => randomCars(8, cols, rows));

  // move cars every second (random walk)
  useEffect(() => {
    const iv = setInterval(() => {
      setCars((prev) =>
        prev.map((car) => {
          let nx = car.x + Math.floor(Math.random() * 3) - 1; // -1,0,1
          let ny = car.y + Math.floor(Math.random() * 3) - 1;
          // clamp
          nx = Math.max(0, Math.min(cols - 1, nx));
          ny = Math.max(0, Math.min(rows - 1, ny));
          return { ...car, x: nx, y: ny };
        })
      );
    }, 800);
    return () => clearInterval(iv);
  }, []);

  return (
    <div style={{ padding: 24 }}>
      <h2>Virtual City — React</h2>
      <CityMap
        rows={rows}
        cols={cols}
        roadEvery={3}
        cellSize={46}
        cars={cars}
      />
    </div>
  );
}
