import type { DayLabBridge } from "../../preload/index";

declare global {
  interface Window {
    /** Undefined when running in a plain browser (dev:web) or on mobile. */
    daylab?: DayLabBridge;
  }
}
