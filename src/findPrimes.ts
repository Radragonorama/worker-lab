export type PrimeSearchResult = {
  count: number;
  primes: number[];
};

export function findPrimes(limit: number): PrimeSearchResult {
  const primes: number[] = [];
  let primeCount = 0;
  const primeLimit = 100;

  const sieve = new Uint8Array(limit + 1);
  sieve[0] = 1;
  sieve[1] = 1;

  const sieveLimit = Math.floor(Math.sqrt(limit));

  for (let num = 2; num <= limit; num++) {
    if (sieve[num] === 1) {
      continue;
    }

    if (++primeCount <= primeLimit) {
      primes.push(num);
    }

    if (num <= sieveLimit) {
      const step = num;
      for (let j = num * num; j <= limit; j += step) {
        sieve[j] = 1;
      }
    }
  }

  return {
    count: primeCount,
    primes,
  };
}

/*
 * ЗАДАЧА: Синхронный поиск простых чисел
 *
 * 1. Реализуй функцию findPrimes(limit).
 *
 * 2. Используй решето Эратосфена.
 *
 * 3. Функция должна:
 *    - принимать верхнюю границу поиска (limit);
 *    - искать простые числа от 2 до limit включительно;
 *    - возвращать количество найденных простых чисел;
 *    - возвращать первые 100 найденных чисел.
 *
 * 4. Для хранения информации о составных числах
 *    используй Uint8Array.
 *
 * 5. Функция должна быть полностью синхронной.
 *    Не используй Promise, async/await, Worker
 *    или другие асинхронные механизмы.
 *
 * 6. Обработчик кнопки Start должен:
 *    - получить значение из поля ввода;
 *    - проверить корректность значения;
 *    - измерить время выполнения findPrimes()
 *      с помощью performance.now();
 *    - вывести количество найденных чисел;
 *    - вывести первые 100 чисел;
 *    - вывести время выполнения в миллисекундах.
 *
 * 7. Ограничь максимальное значение limit
 *    величиной 50 000 000.
 */
