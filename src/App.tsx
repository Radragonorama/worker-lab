import { useState } from "react";

import { findPrimes } from "./features/prime-search/findPrimes";

function App() {
  const [limit, setLimit] = useState(1000);
  const [primeCount, setPrimeCount] = useState(0);
  const [primes, setPrimes] = useState<number[]>([]);
  const [duration, setDuration] = useState(0);

  const handleLimitChange = (e: React.ChangeEvent<HTMLInputElement, HTMLInputElement>) => {
    setLimit(Number(e.target.value));
  };

  const handleStart = () => {
    const start = performance.now();
    const { count, primes } = findPrimes(limit);
    const duration = Number((performance.now() - start).toFixed(2));

    setDuration(duration);
    setPrimeCount(count);
    setPrimes(primes);
  };

  return (
    <>
      <h1>Поиск простых чисел</h1>

      <div>
        <label htmlFor="limit">Верхняя граница</label>
        <input
          id="limit"
          type="number"
          defaultValue={limit}
          onChange={handleLimitChange}
          min={2}
          max={50_000_000}
          step={1}
        />
      </div>

      <button onClick={handleStart}>Начать</button>

      <h6>Всего простых чисел:</h6>
      <p>{primeCount}</p>

      <h6>Первые простые числа (не более 100):</h6>
      <p>{primes.join(", ")}</p>

      <h6>Время выполнения:</h6>
      <p>{duration} мс</p>
    </>
  );
}

export default App;
