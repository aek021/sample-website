// components/HardwareShowcase.tsx content: every user-visible string moved out of the markup.

export const HARDWARE_SHOWCASE_CONTENT = {
  europeanGPSTrackers: "European GPS Trackers",
  hardwareDevices: "Hardware Devices",
  selectAnyDeviceCardTo: "Select any device card to open its dedicated specifications and feature page.",
  filterHardwareByManufacturer: "Filter hardware by manufacturer",
  knowMore: "Know more",
} as const;

export type HARDWARE_SHOWCASEContent = typeof HARDWARE_SHOWCASE_CONTENT;
