export interface AccessoryItem {
  id: string;
  name: string;
  description: string;
  image: string;
  imageAlt: string;
}

export const ACCESSORIES_DATA: AccessoryItem[] = [
  {
    id: "rfid-driver-id-reader",
    name: "RFID Driver ID Reader",
    description:
      "Identifies authorized drivers via contactless RFID tags before trips begin, linking every journey and Eco Drive score to the right operator.",
    image: "/images/Screenshot_1.png",
    imageAlt: "Contactless RFID driver identification reader with mounting holes",
  },
  {
    id: "door-sensor-limit-switch",
    name: "Door Sensor",
    description:
      "Detects cargo and trailer door openings in real time, sending instant alerts to help protect goods from unauthorized access.",
    image: "/images/Screenshot_2.png",
    imageAlt: "Heavy-duty vehicle cargo door limit switch sensor",
  },
  {
    id: "temperature-sensor",
    name: "Temperature Sensor",
    description:
      "Monitors refrigerated cargo and compartment temperatures continuously to safeguard perishable food and cold-chain deliveries.",
    image: "/images/temperature-sensor.png",
    imageAlt: "Compact digital vehicle temperature probe sensor",
  },
  {
    id: "ignition-blocking-relay",
    name: "Ignition Blocking Relay",
    description:
      "Enables safe remote engine immobilization via TelemkoTrack to help prevent unauthorized vehicle use and theft.",
    image: "/images/Screenshot_4.png",
    imageAlt: "12V automotive relay for remote ignition blocking",
  },
  {
    id: "capacitive-fuel-sensor",
    name: "Capacitive Fuel Level Sensor",
    description:
      "Provides high-precision in-tank fuel level readings to verify refills, track real consumption, and stop fuel theft.",
    image: "/images/Screenshot_10.png",
    imageAlt: "Capacitive fuel level sensor with aluminum probe rod",
  },
  {
    id: "ultrasonic-fuel-sensor",
    name: "Ultrasonic Fuel Level Sensor",
    description:
      "Non-intrusive external sensor that measures fuel levels and refueling events accurately without drilling into the tank.",
    image: "/images/Screenshot_11.png",
    imageAlt: "Ultrasonic fuel level sensor kit with digital LED module",
  },
];
