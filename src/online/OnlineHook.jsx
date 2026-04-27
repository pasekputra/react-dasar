import { useEffect, useState } from "react";

export default function useOnline() {
  // state
  const [isOnline, setIsOnline] = useState(true);

  useEffect(() => {
    function handleOnline() {
      setIsOnline(true);
    }

    function handleOffline() {
      setIsOnline(false);
    }

    // kalau
    // mengatur event listener online & offline

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);

    // clean up effect jika tidak di gunakan
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  });

  //   mengambalikan value isOnline
  return isOnline;
}
