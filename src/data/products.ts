import glassTube from "@/assets/glass-tube-rotameter.jpg";
import metalTube from "@/assets/metal-tube-rotameter.jpg";
import bypass from "@/assets/bypass-rotameter.jpg";
import purge from "@/assets/purge-rotameter.jpg";

export type Spec = { label: string; value: string };

export type Product = {
  id: string;
  name: string;
  subtitle: string;
  descriptor: string;
  description: string;
  image: string;
  specifications: Spec[];
  features: string[];
  materials?: string[];
  accessories?: string[];
  applications: string;
};

export const DELIVERY = {
  marketStandard: "Approximately 1 Week",
  khemas: "Delivery in as little as 3 Days*",
  warehouse: "Free delivery up to the designated warehouse*",
  disclaimer:
    "*Delivery timelines and free warehouse delivery are subject to product availability, quantity, customization and destination.",
};

export const products: Product[] = [
  {
    id: "glass-tube",
    name: "Glass Tube Rotameter",
    subtitle: "Clear & Accurate Visual Flow Measurement",
    descriptor: "Direct visual flow indication for liquid and gas service.",
    description:
      "Glass Tube Rotameters are variable-area flowmeters designed for direct visual measurement of liquid and gas flow. The transparent metering tube allows operators to clearly observe the float position and flow rate.",
    image: glassTube,
    specifications: [
      { label: "Measuring Principle", value: "Variable-area type" },
      { label: "Accuracy", value: "Up to ±2% of full-scale" },
      { label: "Rangeability", value: "Up to 10:1" },
      { label: "Metering Tube", value: "Heavy-wall borosilicate glass" },
      { label: "Float", value: "Application-specific" },
      { label: "Scale", value: "Direct-reading graduated scale" },
      { label: "Connections", value: "As per customer requirement" },
      { label: "Sealing", value: "O-ring sealing arrangement" },
      { label: "Flow Range", value: "As per application requirement" },
    ],
    features: [
      "Heavy-wall borosilicate glass tube",
      "Positively guided float",
      "Clear direct flow indication",
      "Interchangeable tubes and floats",
      "Durable industrial construction",
      "Accurate and repeatable measurement",
      "Suitable for liquid and gas applications",
    ],
    applications:
      "Chemical processing, pharmaceutical, water treatment, laboratories, manufacturing and process industries.",
  },
  {
    id: "metal-tube",
    name: "Metal Tube Rotameter",
    subtitle: "Heavy-Duty Flow Measurement for Critical Operating Conditions",
    descriptor: "All-metal construction for liquid, gas, steam and vapour.",
    description:
      "Metal Tube Rotameters are all-metal, variable-area flowmeters designed to measure liquids, gases, steam and vapour under critical operating conditions. A magnet encapsulated in the tapered float couples with rotating magnets connected to an indicator pointer, allowing float movement to accurately indicate flow rate in the desired units.",
    image: metalTube,
    specifications: [
      { label: "Accuracy", value: "±2% of full flow" },
      { label: "Rangeability", value: "10:1" },
      { label: "Float Travel", value: "80 mm" },
      { label: "Scale", value: "90°" },
      { label: "Scale Graduation", value: "Direct reading / percentage optional" },
      { label: "Maximum Pressure Rating", value: "16–40 Bar" },
      { label: "Allowable Fluid Temperature", value: "-20°C to +250°C" },
      { label: "Connections", value: "Process flanges machined as per customer requirements" },
    ],
    materials: [
      "Wetted parts machined from 316 SS",
      "316 SS with PTFE lining available",
      "Special gas dampeners for gas applications",
    ],
    accessories: [
      "Steam jacket",
      "Electrical transmitter",
      "Digital flow-rate indicator",
      "Totalizer",
      "Minimum & maximum flow alarms",
    ],
    features: [
      "All-metal robust construction",
      "High mechanical strength",
      "Suitable for critical operating conditions",
      "Suitable for liquid, gas, steam and vapour",
      "Sturdy and durable construction",
    ],
    applications:
      "Chemical plants, pharmaceutical industries, oil & gas, process industries, utilities and industrial manufacturing.",
  },
  {
    id: "bypass",
    name: "Bypass Rotameter",
    subtitle: "Reliable Flow Measurement Through Bypass Arrangement",
    descriptor: "Measurement without direct main-line installation.",
    description:
      "Bypass Rotameters are designed to measure process flow through a bypass arrangement, making them suitable for applications where direct installation of a flowmeter in the main pipeline is not preferred.",
    image: bypass,
    specifications: [
      { label: "Measuring Principle", value: "Variable-area type" },
      { label: "Flow Measurement", value: "Bypass arrangement" },
      { label: "Measuring Medium", value: "Liquid / Gas" },
      { label: "Flow Range", value: "As per application" },
      { label: "Float", value: "Application-specific" },
      { label: "Metering Tube", value: "As per selected configuration" },
      { label: "Scale", value: "Direct reading / application-specific" },
      { label: "Process Connections", value: "As per customer requirements" },
      { label: "Pressure Rating", value: "As per selected configuration" },
      { label: "Temperature Rating", value: "As per selected configuration" },
    ],
    features: [
      "Reliable bypass flow measurement",
      "Clear flow indication",
      "Robust industrial construction",
      "Application-specific materials available",
      "Suitable for continuous process monitoring",
      "Easy installation and maintenance",
    ],
    applications:
      "Process plants, chemical industries, water treatment, cooling systems, industrial pipelines and manufacturing units.",
  },
  {
    id: "purge",
    name: "Purge-Type Rotameter",
    subtitle: "Flow Measurement & Control for Purge Applications",
    descriptor: "Low-flow measurement with integral flow control.",
    description:
      "Purge-Type Rotameters are designed for measuring and controlling low flow rates of liquids and gases in purge, cooling, lubrication, sealing and instrument-related applications.",
    image: purge,
    specifications: [
      { label: "Measuring Principle", value: "Variable-area type" },
      { label: "Measuring Medium", value: "Liquid / Gas" },
      { label: "Application", value: "Purge / Low-flow measurement" },
      { label: "Flow Range", value: "As per application" },
      { label: "Metering Tube", value: "Glass / Metal configuration" },
      { label: "Float", value: "Application-specific" },
      { label: "Flow Control", value: "Needle / control valve option" },
      { label: "Connections", value: "As per customer requirement" },
      { label: "Pressure Rating", value: "As per selected configuration" },
      { label: "Temperature Rating", value: "As per selected configuration" },
    ],
    accessories: [
      "Needle control valve",
      "Ball check valve",
      "Differential pressure regulator",
      "Magnetic flow indication",
      "Metal tube configuration",
      "Application-specific flow control options",
    ],
    features: [
      "Suitable for low-flow applications",
      "Accurate visual flow indication",
      "Flow control capability",
      "Compact and sturdy construction",
      "Easy flow adjustment",
      "Suitable for liquid and gas service",
    ],
    applications:
      "Purging systems, cooling applications, lubrication systems, seal-fluid applications, instrument protection and process gas applications.",
  },
];
