import { useState } from "react";
import {
  Chassis,
  Grille,
  Knob,
  Led,
  Panel,
  PushButton,
  Screen,
  SegmentDisplay,
  ToggleSwitch,
} from "@daylab/console-ui";

/**
 * Phase 1: static console layout to validate the materials.
 * Timer logic arrives in Phase 2, pets in Phase 3, receipts in Phase 4.
 */
export function App() {
  const [power, setPower] = useState(true);
  const [armed, setArmed] = useState(false);

  return (
    <div className="grid min-h-full place-items-center p-3 sm:p-6">
      <Chassis className="flex w-full max-w-[1080px] flex-col gap-5 p-5 sm:p-7 lg:h-full lg:max-h-[660px]">
        {/* Header: drag handle, brand plate, window controls */}
        <header className="drag flex items-center justify-between px-3">
          <div className="flex items-center gap-3">
            <Led on={power} color="green" />
            <h1 className="emboss font-label text-xl font-bold uppercase tracking-[0.35em]">
              Day&nbsp;Lab
            </h1>
            <span className="emboss hidden font-label text-[10px] tracking-[0.3em] sm:inline">MODEL DL‑1 · FOCUS CONSOLE</span>
          </div>
          {window.daylab && (
          <div className="no-drag flex items-center gap-2">
            <button
              aria-label="Minimize"
              onClick={() => window.daylab?.window.minimize()}
              className="h-4 w-4 rounded-full bg-putty-300 shadow-raised"
            />
            <button
              aria-label="Close"
              onClick={() => window.daylab?.window.close()}
              className="h-4 w-4 rounded-full bg-signal-red shadow-raised"
            />
          </div>
          )}
        </header>

        {/* Twin screens */}
        <div className="grid min-h-0 flex-1 grid-cols-1 gap-5 lg:grid-cols-[1.1fr_1fr]">
          <Screen className="min-h-[300px] lg:min-h-0">
            <div className={`flex h-full flex-col justify-between p-6 transition-opacity ${power ? "" : "opacity-0"}`}>
              <div className="flex items-center justify-between font-lcd text-xl text-phosphor-dim">
                <span>&gt; TASK_</span>
                <span>SESSION 01</span>
              </div>
              <p className="glow-phosphor font-lcd text-3xl leading-tight">
                Write chapter 4 notes<span className="animate-blink">█</span>
              </p>
              <div className="text-center">
                <SegmentDisplay value="25:00" className="text-5xl sm:text-7xl" />
              </div>
              <div className="flex justify-between font-lcd text-lg text-phosphor-dim">
                <span>MODE: FOCUS</span>
                <span>{armed ? "STATUS: RUNNING" : "STATUS: STANDBY"}</span>
              </div>
            </div>
          </Screen>

          <Screen className="min-h-[260px] lg:min-h-0">
            <div className={`flex h-full flex-col items-center justify-center gap-3 p-6 text-center transition-opacity ${power ? "" : "opacity-0"}`}>
              <span className="font-lcd text-lg text-phosphor-dim">SPECIMEN BAY</span>
              <span className="glow-phosphor font-lcd text-2xl">[ lab crew offline ]</span>
              <span className="font-lcd text-lg text-phosphor-dim">pets arrive in phase 3</span>
            </div>
          </Screen>
        </div>

        {/* Control deck */}
        <Panel className="flex flex-wrap items-center justify-center gap-x-10 gap-y-6 px-6 py-8 sm:px-10 lg:justify-between lg:py-6">
          <ToggleSwitch
            checked={power}
            onChange={(on) => {
              setPower(on);
              if (!on) setArmed(false);
            }}
            label="Main power"
          />

          <div className="flex flex-col items-center gap-2">
            <Knob angle={-40} />
            <span className="silkscreen text-[10px]">Duration</span>
          </div>

          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <Led on={power} color="green" /> <span className="silkscreen text-[10px]">Power</span>
            </div>
            <div className="flex items-center gap-3">
              <Led on={power && armed} color="amber" blink /> <span className="silkscreen text-[10px]">Focus</span>
            </div>
            <div className="flex items-center gap-3">
              <Led on={false} color="red" /> <span className="silkscreen text-[10px]">Print</span>
            </div>
          </div>

          <Grille className="h-20 w-40" />

          <div className="flex flex-col items-center gap-2">
            <PushButton
              aria-label={armed ? "Stop session" : "Start session"}
              lit={power && !armed}
              disabled={!power}
              onClick={() => setArmed((a) => !a)}
            />
            <span className="silkscreen text-[10px]">{armed ? "Stop" : "Engage"}</span>
          </div>
        </Panel>
      </Chassis>
    </div>
  );
}
