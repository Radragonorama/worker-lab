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
