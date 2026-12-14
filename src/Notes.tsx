import { useState } from "react";
import SidePanel from "./SidePanel";
import FileTree from "./FileTree";
import DocPanel from "./DocPanel";
import Clock from "./Clock";
import Globe from "./Globe";
import Waveform from "./Waveform";
import ActivityLog from "./ActivityLog";
import Countdown from "./Countdown";

const target = new Date(2026, 11, 26, 16, 30);

export default function Notes() {
  const [activePath, setActivePath] = useState<string | null>(null);

  return (
    <div className="noteAppView">
      <SidePanel side="left">
        <FileTree activePath={activePath} setActivePath={setActivePath} />
      </SidePanel>
      <div className="document-container">
        <div className="engram-header">{activePath?.split("/").at(-1)}</div>
        <DocPanel activePath={activePath} />
      </div>
      <SidePanel side="right" collapsedAtInit={true}>
        <div id="right-panel-body">
          <Clock />
          <Globe />
          <Waveform />
          <ActivityLog />
          <Countdown target={target} text="Nastia is back!" />
        </div>
      </SidePanel>
    </div>
  );
}
