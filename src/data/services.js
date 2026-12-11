export const SERVICE_ROUTES = [
  { id: "pipe-leakage", label: "Pipe Leakage Repair", path: "/pipe-leakage-repair-basti" },
  { id: "bathroom-plumbing", label: "Bathroom Plumbing", path: "/bathroom-plumbing-basti" },
  { id: "tap-faucet", label: "Tap & Faucet Repair", path: "/tap-repair-basti" },
  { id: "drainage-repair", label: "Drainage Repair", path: "/drainage-repair-basti" },
  { id: "water-tank", label: "Water Tank Plumbing", path: "/water-tank-plumbing-basti" },
  { id: "sanitary-fitting", label: "Sanitary Fitting", path: "/sanitary-fitting-basti" },
  { id: "general-maintenance", label: "General Maintenance", path: "/general-plumbing-maintenance-basti" },
];

export const SERVICE_PAGE_MAP = Object.fromEntries(
  SERVICE_ROUTES.map((item) => [item.id, item.path])
);

export const SERVICES = [
  {
    id: "plumbing-repair",
    title: "Plumbing Repair",
    description:
      "Residential plumbing repair services for leaking pipes, damaged fittings, and water pipeline issues in Basti, Uttar Pradesh.",
    icon: "Wrench"
  },
  {
    id: "pipe-leakage",
    title: "Pipe Leakage Repair",
    description:
      "Pipe leakage inspection and water pipeline repair to prevent damp walls and water wastage in homes across Basti, Uttar Pradesh.",
    icon: "Droplets"
  },
  {
    id: "bathroom-plumbing",
    title: "Bathroom Plumbing",
    description:
      "Bathroom fitting, installation, and plumbing repair including showers, mixers, geysers, and fixtures for homes in Basti.",
    icon: "ShowerHead"
  },
  {
    id: "tap-faucet",
    title: "Tap and Faucet Repair",
    description:
      "Tap repair in Basti for dripping taps, faulty faucets, mixer cartridges, and low water flow issues.",
    icon: "Wrench"
  },
  {
    id: "sanitary-fitting",
    title: "Sanitary Fitting & Installation",
    description:
      "Installation and replacement of washbasins, commodes, flush tanks, and sanitary fittings for residential properties in Basti.",
    icon: "Bath"
  },
  {
    id: "water-tank",
    title: "Water Tank Plumbing",
    description:
      "Overhead and underground water tank plumbing, pipeline connections, and ball valve repair in Basti, Uttar Pradesh.",
    icon: "Container"
  },
  {
    id: "drainage-repair",
    title: "Drainage Repair",
    description:
      "Drainage repair in Basti for blocked kitchen sinks, bathroom drains, and main drainage pipe clearing.",
    icon: "Activity"
  },
  {
    id: "general-maintenance",
    title: "General Plumbing Maintenance",
    description:
      "Routine residential plumbing maintenance and inspections to detect leaks and worn fittings early in Basti.",
    icon: "Tool"
  }
];
