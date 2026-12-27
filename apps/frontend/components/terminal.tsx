"use client";

import { useEffect, useRef } from "react";
import { Terminal as XTerm } from "@xterm/xterm";
import { FitAddon } from "@xterm/addon-fit";
import "@xterm/xterm/css/xterm.css";

interface TerminalProps {
  projectCodeName: string;
}

export default function Terminal({ projectCodeName }: TerminalProps) {
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!terminalRef.current) return;

    const term = new XTerm({
      cursorBlink: true,
      fontSize: 14,
      lineHeight: 1.25,
      letterSpacing: 0,
      fontWeight: "400",
      fontFamily:
        "'SF Mono', Menlo, Monaco, 'Cascadia Mono', 'Consolas', 'Courier New', monospace",
      theme: {
        background: "#09090B",
        foreground: "#e6edf3",
        cursor: "#ffffff",
      },
    });

    const fitAddon = new FitAddon();
    term.loadAddon(fitAddon);

    term.open(terminalRef.current);
    fitAddon.fit();

    // 2. Connect to your backend WebSocket
    const ws = new WebSocket(
      `ws://localhost:8000/terminal?project=${encodeURIComponent(projectCodeName)}`,
    );

    const sendResize = () => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(
          JSON.stringify({
            type: "resize",
            cols: term.cols,
            rows: term.rows,
          }),
        );
      }
    };

    ws.onopen = () => {
      sendResize();
    };

    // Container output -> xterm.js
    ws.onmessage = (event) => {
      term.write(event.data);
    };

    ws.onclose = () => {
      term.write("\r\n\x1b[31m[Disconnected from container]\x1b[0m\r\n");
    };

    // xterm.js keystrokes -> Container stdin
    term.onData((data) => {
      if (ws.readyState === WebSocket.OPEN) {
        ws.send(data);
      }
    });

    // 3. Keep PTY dimensions synced when container/window resizes
    const handleResize = () => {
      fitAddon.fit();
      sendResize();
    };

    window.addEventListener("resize", handleResize);

    // 4. Cleanup on unmount
    return () => {
      window.removeEventListener("resize", handleResize);
      ws.close();
      term.dispose();
    };
  }, [projectCodeName]);

  return (
    <div className="h-full w-full overflow-hidden bg-[#09090B] px-2 pt-1 pb-3">
      <div ref={terminalRef} className="h-full w-full" />
    </div>
  );
}
