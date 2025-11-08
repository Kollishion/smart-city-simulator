import React from "react";
import "../../assets/map.css";

/**
 * CityMap.jsx
 * Props:
 *  - rows (number) : number of grid rows
 *  - cols (number) : number of grid cols
 *  - roadEvery (number) : every Nth row/col is a road (e.g., 3)
 *  - cellSize (number) : px cell size
 *  - cars: [{id, x, y, icon}] where x = column, y = row (0-indexed)
 */
export default function CityMap({
  rows = 10,
  cols = 12,
  roadEvery = 3,
  cellSize = 48,
  cars = [],
}) {
  const cellCount = rows * cols;
  const cells = Array.from({ length: cellCount }, (_, idx) => {
    const r = Math.floor(idx / cols);
    const c = idx % cols;
    const isRoadRow = r % roadEvery === roadEvery - 1;
    const isRoadCol = c % roadEvery === roadEvery - 1;
    const isRoad = isRoadRow || isRoadCol;
    return { idx, r, c, isRoad };
  });

  // quick map to find a car at (col,row)
  const carMap = new Map(cars.map((car) => [`${car.x}-${car.y}`, car]));

  return (
    <div
      className="city-wrapper"
      style={{
        "--cols": cols,
        "--rows": rows,
        "--cell-size": `${cellSize}px`,
      }}
    >
      <div className="city-grid" role="grid" aria-label="City grid map">
        {cells.map((cell) => {
          const key = `${cell.r}-${cell.c}`;
          const car = carMap.get(`${cell.c}-${cell.r}`);
          return (
            <div
              key={key}
              className={`city-cell ${cell.isRoad ? "road" : "block"}`}
              data-pos={`${cell.c},${cell.r}`}
              title={`(${cell.c}, ${cell.r})`}
            >
              {car ? (
                <div className="car">
                  {car.icon ? (
                    typeof car.icon === "string" &&
                    car.icon.startsWith("http") ? (
                      <img src={car.icon} alt="car" />
                    ) : (
                      <span className="car-emoji">{car.icon}</span>
                    )
                  ) : (
                    <span className="car-emoji">🚗</span>
                  )}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
