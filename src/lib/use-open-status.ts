import { useEffect, useState } from "react";

// Convert any Date to IST (Asia/Kolkata) — guards against wrong device TZ.
function getISTDate(): Date {
  const now = new Date();
  const istString = now.toLocaleString("en-US", { timeZone: "Asia/Kolkata" });
  return new Date(istString);
}

export type OpenStatus = {
  isOpen: boolean;
  label: string;
  sub: string;
};

function compute(): OpenStatus {
  const d = getISTDate();
  const minutes = d.getHours() * 60 + d.getMinutes();
  const openAt = 16 * 60; // 4:00 PM
  const closeAt = 23 * 60 + 30; // 11:30 PM
  const isOpen = minutes >= openAt && minutes < closeAt;
  return isOpen
    ? { isOpen: true, label: "Open Now", sub: "Closes 11:30 PM" }
    : { isOpen: false, label: "Closed Now", sub: "Opens at 4:00 PM" };
}

export function useOpenStatus(): OpenStatus {
  const [status, setStatus] = useState<OpenStatus>(() => compute());
  useEffect(() => {
    const tick = () => setStatus(compute());
    tick();
    const id = setInterval(tick, 60_000);
    return () => clearInterval(id);
  }, []);
  return status;
}
