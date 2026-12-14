import { useEffect, useState } from "react";

interface CountdownComponents {
  target: Date;
  text: string;
}

export default function Countdown({ target, text }: CountdownComponents) {
  const [delta, setDelta] = useState("");

  useEffect(() => {
    function tick() {
      const s = (target.getTime() - Date.now()) / 1000;
      if (s < 0) {
        setDelta("0d 0h 0m 0s");
      } else {
        const seconds = Math.floor(s % 60);
        const minutes = Math.floor(s / 60) % 60;
        const hours = Math.floor(s / 3600) % 24;
        const days = Math.floor(s / (3600 * 24));
        setDelta(`${days}d ${hours}h ${minutes}m ${seconds}s`);
      }
    }

    tick();
    const timer = setInterval(tick, 1000);
    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="sidebar-segment" id="widget-countdown">
      <div className="widget-header">
        <span className="widget-label">DELTA</span>
      </div>
      <div id="clock-text">{text}</div>
      <div id="clock-delta">{delta}</div>
    </div>
  );
}
