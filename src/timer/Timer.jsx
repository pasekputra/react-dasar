import { useRef, useState } from "react";

export default function Timer() {
  const [start, setStart] = useState(null);

  const [now, setNow] = useState(null);

  //   menampung value dari set interval
  const timer = useRef(null);

  //   ketrika klick start
  function handleStart() {
    setStart(Date.now());
    setNow(Date.now());

    // mnejalankan timernya menggunakan set interval
    timer.current = setInterval(() => {
      setNow(Date.now());
    }, 10);
  }

  //   ketika stop
  function handleStop() {
    // menghentikan timer menggunakan clearinterval
    clearInterval(timer.current);
  }

  return (
    <>
      <h1>Timer : {now - start} ms</h1>
      <button onClick={handleStart}>Start</button>
      <button onClick={handleStop}>Stop</button>
    </>
  );
}
