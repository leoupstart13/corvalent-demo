export type Product = {
  id: string;
  name: string;
  category: string;
  description: string;
  firmwareVersion: string;
  manualRef: string;
};

export type KnowledgeSource = {
  id: string;
  productId: string;
  title: string;
  docType: "Technical Manual" | "Admin Guide" | "SDK Documentation" | "Release Notes";
  pageCount: number;
  lastUpdated: string;
  ingested: boolean;
};

export type ChatExchange = {
  triggers: string[];
  response: string;
  sourceRef: string;
  confidence: number;
  escalate?: boolean;
  guardrail?: boolean;
};

export type Message = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  sourceRef?: string;
  confidence?: number;
  timestamp: Date;
  isEscalationOffer?: boolean;
  guardrail?: boolean;
};

export type EscalationTicket = {
  id: string;
  product: string;
  summary: string;
  conversationSummary: string;
  status: "open" | "assigned" | "resolved";
  assignedTo?: string;
  createdAt: string;
  priority: "low" | "medium" | "high";
};

export type Analytics = {
  deflectionRate: number;
  totalQueries: number;
  escalationsThisWeek: number;
  avgResponseMs: number;
  topUnansweredTopics: string[];
  weeklyVolume: { day: string; queries: number; escalations: number }[];
};

// ─── Products ─────────────────────────────────────────────────────────────────

export const products: Product[] = [
  {
    id: "xt2000",
    name: "XT-2000 Industrial Server",
    category: "Embedded Computing",
    description:
      "Dual-redundant 4U rackmount server engineered for harsh industrial environments. Supports extended temperature range, vibration resistance, and 24/7 continuous operation.",
    firmwareVersion: "3.4.1",
    manualRef: "XT-2000-TM-Rev4",
  },
  {
    id: "iotg500",
    name: "IoTG-500 IoT Gateway",
    category: "Gateways & Edge",
    description:
      "Multi-protocol edge gateway for OT/IT convergence. Supports Modbus, OPC-UA, MQTT, and CorGrid-native telemetry streams.",
    firmwareVersion: "2.1.0",
    manualRef: "IoTG500-AG-Rev2",
  },
  {
    id: "plclink9000",
    name: "PLCLink 9000",
    category: "PLCs & Controllers",
    description:
      "High-speed programmable logic controller with CorGrid-native telemetry push and onboard edge processing for real-time control loops.",
    firmwareVersion: "5.0.3",
    manualRef: "PLCLink9K-SDK-Rev5",
  },
  {
    id: "corgrid",
    name: "CorGrid Hub",
    category: "Software Platform",
    description:
      "Centralized IoT/OT management platform deployed on AWS. Single pane of glass for sensor telemetry, ERP data, alerting, service ticketing, and actuator control.",
    firmwareVersion: "3.2.0",
    manualRef: "CorGrid-32-AG",
  },
];

// ─── Knowledge Sources ─────────────────────────────────────────────────────────

export const knowledgeSources: KnowledgeSource[] = [
  {
    id: "xt2000-manual",
    productId: "xt2000",
    title: "XT-2000 Technical Manual",
    docType: "Technical Manual",
    pageCount: 84,
    lastUpdated: "2026-02-14",
    ingested: true,
  },
  {
    id: "iotg500-admin",
    productId: "iotg500",
    title: "IoTG-500 Admin Guide",
    docType: "Admin Guide",
    pageCount: 42,
    lastUpdated: "2026-01-08",
    ingested: true,
  },
  {
    id: "plclink-sdk",
    productId: "plclink9000",
    title: "PLCLink SDK Documentation",
    docType: "SDK Documentation",
    pageCount: 96,
    lastUpdated: "2025-11-30",
    ingested: true,
  },
  {
    id: "corgrid-admin",
    productId: "corgrid",
    title: "CorGrid 3.x Admin Guide",
    docType: "Admin Guide",
    pageCount: 128,
    lastUpdated: "2026-03-01",
    ingested: true,
  },
];

// ─── Pre-scripted chat exchanges ───────────────────────────────────────────────

export const chatExchanges: ChatExchange[] = [
  {
    triggers: [
      "operating temperature",
      "temperature range",
      "max temp",
      "thermal",
      "heat",
      "xt-2000",
      "xt2000",
    ],
    response:
      "The XT-2000 Industrial Server is rated for an operating temperature range of **-20°C to +70°C** (-4°F to 158°F). For storage, the range extends to -40°C to +85°C. At sustained loads above 85% CPU utilization in environments above 60°C, Corvalent recommends active airflow management per the thermal design guide in Chapter 6.",
    sourceRef: "XT-2000 Technical Manual, p. 14 — Environmental Specifications",
    confidence: 0.96,
  },
  {
    triggers: [
      "firmware update",
      "update firmware",
      "flash",
      "upgrade firmware",
      "iotg",
      "iotg-500",
      "gateway",
    ],
    response:
      "To update firmware on the IoTG-500:\n\n1. Download the firmware package from the Corvalent support portal (`.cfw` file)\n2. Connect to the gateway management interface at `http://192.168.1.1:8080`\n3. Navigate to **System → Firmware Update**\n4. Upload the `.cfw` file and click **Apply**\n5. The gateway will reboot automatically — allow 90 seconds\n\nDo not power cycle during the update. If the update fails, the device will revert to the previous firmware automatically.",
    sourceRef: "IoTG-500 Admin Guide, p. 28 — Firmware Management",
    confidence: 0.94,
  },
  {
    triggers: [
      "mqtt",
      "mqtt configuration",
      "corgrid mqtt",
      "broker",
      "topic",
      "telemetry",
      "corgrid",
    ],
    response:
      "CorGrid uses MQTT 3.1.1 for device telemetry. Default broker settings:\n\n- **Broker host:** `mqtt.corgrid.io`\n- **Port:** `8883` (TLS) or `1883` (plaintext, dev only)\n- **Topic format:** `corgrid/{site_id}/device/{device_id}/telemetry`\n- **QoS:** 1 (at-least-once delivery)\n- **Auth:** Client certificate or username/password via the CorGrid console\n\nConfigure device credentials under **CorGrid Console → Devices → [Device] → Connection Settings**.",
    sourceRef: "CorGrid 3.x Admin Guide, p. 47 — MQTT Configuration",
    confidence: 0.93,
  },
  {
    triggers: [
      "polling interval",
      "poll",
      "sdk",
      "plclink",
      "plclink 9000",
      "plclink sdk",
      "sampling rate",
    ],
    response:
      "The PLCLink SDK default polling interval is **100ms**. To adjust it:\n\n```typescript\nconst plc = new PLCLinkClient({\n  host: '192.168.1.50',\n  pollingIntervalMs: 250, // 4 Hz\n  maxRetries: 3,\n});\n```\n\nMinimum supported interval is **10ms** (100 Hz). Values below 50ms are recommended only on dedicated control networks. Setting `pollingIntervalMs: 0` enables event-driven mode where the PLC pushes data on change.",
    sourceRef: "PLCLink SDK Documentation, p. 12 — Client Configuration",
    confidence: 0.95,
  },
  {
    triggers: [
      "power supply",
      "power issue",
      "not powering",
      "won't turn on",
      "power problem",
      "psu",
    ],
    response:
      "I found some general guidance on power supply troubleshooting, but I want to make sure you get the right answer for your specific situation. The XT-2000 Technical Manual covers power supply diagnostics on pages 31–35, including LED fault codes and replacement procedures.\n\nIf the issue persists after reviewing that section, I'd recommend connecting with a Corvalent support engineer who can walk through diagnostics with you.",
    sourceRef: "XT-2000 Technical Manual, p. 31 — Power Supply Troubleshooting",
    confidence: 0.58,
    escalate: true,
  },
  {
    triggers: ["price", "pricing", "cost", "quote", "how much", "purchase", "buy"],
    response:
      "I can only assist with technical questions about Corvalent products. For pricing and purchasing, please contact the Corvalent sales team at sales@corvalent.com or visit corvalent.com/contact.",
    sourceRef: "",
    confidence: 1.0,
    guardrail: true,
  },
  {
    triggers: [
      "competitor",
      "versus",
      "compare",
      "better than",
      "alternative",
      "instead of",
    ],
    response:
      "I'm focused on helping with Corvalent products and can't provide comparisons to other vendors. For product selection questions, please reach out to the Corvalent solutions team.",
    sourceRef: "",
    confidence: 1.0,
    guardrail: true,
  },
];

// Default fallback when no trigger matches
export const fallbackExchange: ChatExchange = {
  triggers: [],
  response:
    "I don't have enough information to answer that accurately from Corvalent's documentation. I'd rather connect you with a support engineer than give you an incorrect answer.",
  sourceRef: "",
  confidence: 0.4,
  escalate: true,
};

// ─── Escalation Tickets ────────────────────────────────────────────────────────

export const escalationTickets: EscalationTicket[] = [
  {
    id: "ESC-0041",
    product: "XT-2000 Industrial Server",
    summary: "Intermittent power supply fault — PSU-B LED amber",
    conversationSummary:
      "Customer reported intermittent amber LED on PSU-B. Has reviewed the manual (pp. 31–35). Checked input voltage (nominal). Not resolved. Needs hands-on diagnostic.",
    status: "assigned",
    assignedTo: "Marcus Webb",
    createdAt: "2026-05-13T09:14:00Z",
    priority: "high",
  },
  {
    id: "ESC-0040",
    product: "CorGrid Hub",
    summary: "MQTT broker connection dropping after 4 hours",
    conversationSummary:
      "Customer configured MQTT per admin guide. Connection stable for ~4 hours then drops. CorGrid shows device offline. Issue is intermittent and environment-specific.",
    status: "resolved",
    assignedTo: "Priya Nair",
    createdAt: "2026-05-12T14:30:00Z",
    priority: "medium",
  },
  {
    id: "ESC-0039",
    product: "IoTG-500 IoT Gateway",
    summary: "Firmware update fails at 78% — device recovers but issue persists",
    conversationSummary:
      "Customer attempted firmware update per admin guide. Fails consistently at 78%. Device reverts correctly. No file corruption detected on the .cfw package.",
    status: "open",
    createdAt: "2026-05-11T11:05:00Z",
    priority: "high",
  },
  {
    id: "ESC-0038",
    product: "PLCLink 9000",
    summary: "SDK polling interval below 50ms causing missed reads",
    conversationSummary:
      "Customer set polling to 20ms on a shared network. Sporadic missed reads at high load. Recommended 50ms+ on non-dedicated networks; customer testing.",
    status: "resolved",
    assignedTo: "James Okafor",
    createdAt: "2026-05-10T08:50:00Z",
    priority: "low",
  },
  {
    id: "ESC-0037",
    product: "XT-2000 Industrial Server",
    summary: "BIOS version mismatch after field replacement",
    conversationSummary:
      "Customer replaced a node in a dual-redundant cluster. Replacement unit shipped with BIOS 3.3.2; cluster requires 3.4.x. Needs BIOS update procedure for field units.",
    status: "resolved",
    assignedTo: "Marcus Webb",
    createdAt: "2026-05-09T16:20:00Z",
    priority: "medium",
  },
  {
    id: "ESC-0036",
    product: "CorGrid Hub",
    summary: "Alert threshold not triggering for temperature sensor",
    conversationSummary:
      "Customer configured alert at >75°C. Sensor reads 82°C in CorGrid dashboard but no alert fired. Alert rule is active. Likely a rule evaluation bug or misconfigured condition.",
    status: "assigned",
    assignedTo: "Priya Nair",
    createdAt: "2026-05-08T10:00:00Z",
    priority: "medium",
  },
];

// ─── Analytics ────────────────────────────────────────────────────────────────

export const analytics: Analytics = {
  deflectionRate: 0.74,
  totalQueries: 312,
  escalationsThisWeek: 8,
  avgResponseMs: 1180,
  topUnansweredTopics: [
    "BIOS update procedure for field-replaced nodes",
    "CorGrid alert rule evaluation logic",
    "OPC-UA server certificate renewal",
    "PLCLink SDK Node.js compatibility matrix",
    "XT-2000 cluster failover timing",
  ],
  weeklyVolume: [
    { day: "Mon", queries: 38, escalations: 2 },
    { day: "Tue", queries: 52, escalations: 1 },
    { day: "Wed", queries: 41, escalations: 3 },
    { day: "Thu", queries: 67, escalations: 1 },
    { day: "Fri", queries: 58, escalations: 1 },
    { day: "Sat", queries: 31, escalations: 0 },
    { day: "Sun", queries: 25, escalations: 0 },
  ],
};

// ─── Helpers ──────────────────────────────────────────────────────────────────

export function matchExchange(input: string): ChatExchange {
  const lower = input.toLowerCase();
  for (const exchange of chatExchanges) {
    if (exchange.triggers.some((t) => lower.includes(t))) {
      return exchange;
    }
  }
  return fallbackExchange;
}
