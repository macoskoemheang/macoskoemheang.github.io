import { useEffect, useState } from "react";

export function useTimecode() {
  const [time, setTime] = useState(() => formatPhnomPenhTime());

  useEffect(() => {
    const id = setInterval(() => setTime(formatPhnomPenhTime()), 1000);
    return () => clearInterval(id);
  }, []);

  return time;
}

function formatPhnomPenhTime() {
  return new Intl.DateTimeFormat("en-GB", {
    timeZone: "Asia/Phnom_Penh",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date());
}
