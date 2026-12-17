import { useState } from 'react';

export default function useCounter(initialValue: number = 0) {
  const [count, setCount] = useState(initialValue);

  const tambah = () => {
    setCount((nilaiSebelumnya) => nilaiSebelumnya + 1);
  };

  const kurang = () => {
    setCount((nilaiSebelumnya) => nilaiSebelumnya - 1);
  };

  const reset = () => {
    setCount(initialValue);
  };

  return {
    count,
    tambah,
    kurang,
    reset,
  };
}