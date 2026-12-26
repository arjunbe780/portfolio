"use client";

import { useEffect, useState } from "react";

export function useISTTime(timeZone = "Asia/Kolkata") {
  const [timeString, setTimeString] = useState("");
  const [dateString, setDateString] = useState("");
  const [yearString, setYearString] = useState("2026");

  useEffect(() => {
    const update = () => {
      const now = new Date();
      try {
        const formattedTime = new Intl.DateTimeFormat("en-US", {
          timeZone,
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        }).format(now);
        const formattedDate = new Intl.DateTimeFormat("en-GB", {
          timeZone,
          day: "numeric",
          month: "long",
          year: "numeric",
        }).format(now);
        setTimeString(formattedTime.toLowerCase().replace(/\s+/g, ""));
        setDateString(formattedDate);
        setYearString(String(now.getFullYear()));
      } catch {
        setTimeString("");
        setDateString("");
      }
    };

    update();
    const id = window.setInterval(update, 15000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return { timeString, dateString, yearString };
}
