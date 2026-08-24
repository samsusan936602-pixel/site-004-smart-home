export const siteConfig = {
  name: "Nexus",
  tagline: "Smart Home Accessories",
  description: "Smart home lighting, security, sensors, controls, and power accessories with clear purchase information.",
  url: "https://abbasotrade.com",
  domain: "abbasotrade.com",
  email: "support@abbasotrade.com",
  phone: "(510) 402-5964",
  shipping: { freeThreshold: 50, standardRate: 7.95, expeditedRate: 19.95, overnightRate: 34.95 },
  legal: {
    companyName: "ABBASO TRADE LLC",
    businessAddress: {
      streetAddress: "5272 College Dr Suite 119",
      locality: "Murray",
      region: "UT",
      postalCode: "84123",
      county: "Salt Lake County",
      country: "United States",
    },
    state: "California",
    governingLaw: "State of California, United States of America",
    policyEffectiveDate: "August 4, 2026",
  },
};

export const categories = [
  { id: "lighting", slug: "lighting", name: "Smart Lighting", description: "WiFi-enabled bulbs, strips, and ceiling lights with millions of colors" },
  { id: "plugs", slug: "plugs", name: "Plugs & Outlets", description: "Smart plugs, switches, and in-wall relays for automated power control" },
  { id: "sensors", slug: "sensors", name: "Sensors & Monitors", description: "Motion, temperature, humidity, and leak sensors for whole-home awareness" },
  { id: "security", slug: "security", name: "Security & Cameras", description: "Smart cameras, doorbell cameras, locks, and baby monitors" },
  { id: "hubs", slug: "hubs", name: "Hubs & Controllers", description: "Central controllers, bridges, and displays for unified smart home management" },
  { id: "chargers", slug: "chargers", name: "Cables & Chargers", description: "Power stations, solar panels, USB-C hubs, and charging accessories" },
];

export const navLinks = [
  { label: "Lighting", href: "/shop?cat=lighting", mega: false },
  { label: "Plugs", href: "/shop?cat=plugs", mega: false },
  { label: "Sensors", href: "/shop?cat=sensors", mega: false },
  { label: "Security", href: "/shop?cat=security", mega: false },
  { label: "Hubs", href: "/shop?cat=hubs", mega: false },
  { label: "Shop All", href: "/shop", mega: false },
  { label: "About", href: "/about", mega: false },
];
