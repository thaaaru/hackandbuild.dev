export type ConceptCategory = 'cyber' | 'ai' | 'linux' | 'foundations';

export interface WorkflowStep {
  title: string;
  detail: string;
}

export interface ConceptWorkflow {
  id: string;
  shortLabel: string;
  title: string;
  category: ConceptCategory;
  categoryLabel: string;
  tagline: string;
  handoffLabel: string;
  handoffNote: string;
  guideUrl: string;
  guideLabel: string;
  steps: [WorkflowStep, WorkflowStep, WorkflowStep];
}

export const CATEGORY_COLORS: Record<
  ConceptCategory,
  { hex: string; badgeClass: string; ringClass: string; textClass: string }
> = {
  cyber: {
    hex: '#ff3366',
    badgeClass: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
    ringClass: 'text-rose-400',
    textClass: 'text-rose-400',
  },
  ai: {
    hex: '#6366f1',
    badgeClass: 'border-indigo-500/30 bg-indigo-500/10 text-indigo-300',
    ringClass: 'text-indigo-400',
    textClass: 'text-indigo-400',
  },
  linux: {
    hex: '#00d4aa',
    badgeClass: 'border-teal-400/30 bg-teal-400/10 text-teal-300',
    ringClass: 'text-teal-400',
    textClass: 'text-teal-400',
  },
  foundations: {
    hex: '#fbbf24',
    badgeClass: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
    ringClass: 'text-amber-400',
    textClass: 'text-amber-400',
  },
};

export const CONCEPTS: ConceptWorkflow[] = [
  {
    id: 'firewall-bypass',
    shortLabel: 'Firewall Bypass',
    title: 'Firewall Bypass & Evasion',
    category: 'cyber',
    categoryLabel: 'Cybersecurity',
    tagline: 'How packets probe perimeter rules, evade stateless filters, and pivot via allowed egress.',
    handoffLabel: 'FIREWALL → BOTNETS',
    handoffNote: 'Once perimeter egress is pierced, persistence and C2 channels can beacon out.',
    guideUrl: '/firewall_by_pass_01.html',
    guideLabel: 'Open Firewall Bypass Guide',
    steps: [
      {
        title: 'Baseline rule inspection blocks direct probes',
        detail: 'Inbound SYN packets to restricted ports (22, 3389) are dropped at the perimeter ACL.',
      },
      {
        title: 'Fragmentation & protocol tunneling evade DPI',
        detail: 'Payloads are encapsulated inside allowed HTTPS/DNS-over-HTTPS streams or split across MTU boundaries.',
      },
      {
        title: 'Egress pivot establishes reverse channel',
        detail: 'An outbound connection on port 443 passes stateful inspection and reaches the external listener.',
      },
    ],
  },
  {
    id: 'botnets',
    shortLabel: 'Botnets & C2',
    title: 'Botnet C2 & Propagation',
    category: 'cyber',
    categoryLabel: 'Cybersecurity',
    tagline: 'From initial scanner compromise to resilient Command-and-Control and coordinated waves.',
    handoffLabel: 'BOTNETS → DFIR',
    handoffNote: 'Anomalous outbound beacons and traffic spikes trigger incident response triage.',
    guideUrl: '/botnets.html',
    guideLabel: 'Open Botnets Guide',
    steps: [
      {
        title: 'Automated scanning recruits vulnerable hosts',
        detail: 'Exposed IoT or unpatched services receive loader payloads and register as bots.',
      },
      {
        title: 'P2P / DGA beaconing fetches C2 instructions',
        detail: 'Infected nodes resolve rotating domains or peer lists to pull signed task manifests.',
      },
      {
        title: 'Synchronized swarm executes amplification wave',
        detail: 'Dormant nodes wake simultaneously to flood target infrastructure or exfiltrate credentials.',
      },
    ],
  },
  {
    id: 'dfir',
    shortLabel: 'DFIR Lifecycle',
    title: 'DFIR Incident Lifecycle',
    category: 'cyber',
    categoryLabel: 'Incident Response',
    tagline: 'Order-of-volatility evidence capture, timeline correlation, and host containment.',
    handoffLabel: 'DFIR → SOC MATURITY',
    handoffNote: 'Repeated incident learnings feed into formal SOC playbooks and maturity tiers.',
    guideUrl: '/DigitalForensicsandIncidentResponse.html',
    guideLabel: 'Open DFIR Guide',
    steps: [
      {
        title: 'SIEM alert triggers volatile memory capture',
        detail: 'Responders snapshot RAM and live network sockets before touching disk artifacts.',
      },
      {
        title: 'Super-timeline correlates MFT, EVTX, and PCAP',
        detail: 'Events are normalized to UTC to pinpoint patient zero and lateral movement.',
      },
      {
        title: 'Host isolation & IOC sweep contain the blast radius',
        detail: 'Compromised endpoints are quarantined while verified indicators block re-entry.',
      },
    ],
  },
  {
    id: 'soc-maturity',
    shortLabel: 'SOC Maturity',
    title: 'SOC Maturity Model (SFIA)',
    category: 'cyber',
    categoryLabel: 'Cybersecurity',
    tagline: 'Evolving security operations from ad-hoc firefighting to automated, metrics-driven defense.',
    handoffLabel: 'SOC → STUXNET',
    handoffNote: 'Mature telemetry detects even stealthy OT/ICS anomalies before physical impact.',
    guideUrl: '/soc.html',
    guideLabel: 'Open SOC Maturity Guide',
    steps: [
      {
        title: 'Level 1–2: Ad-hoc alerts become repeatable triage',
        detail: 'Reactive log checks evolve into centralized SIEM ingestion and documented Tier-1 runbooks.',
      },
      {
        title: 'Level 3–4: Defined SLAs & quantitative MTTD/MTTR',
        detail: 'Standardized SOAR playbooks, SFIA role alignment, and measured detection coverage govern operations.',
      },
      {
        title: 'Level 5: Continuous threat hunting & purple teaming',
        detail: 'Automated feedback loops tune detections against live adversary TTPs.',
      },
    ],
  },
  {
    id: 'stuxnet',
    shortLabel: 'ICS / Stuxnet',
    title: 'ICS / Stuxnet Kill Chain',
    category: 'cyber',
    categoryLabel: 'OT Security',
    tagline: 'Crossing air-gapped networks to manipulate PLC logic while spoofing operator telemetry.',
    handoffLabel: 'ICS → OWASP LLM',
    handoffNote: 'Modern autonomous systems face analogous manipulation risks at the AI layer.',
    guideUrl: '/stuxnet.html',
    guideLabel: 'Open Stuxnet Analysis',
    steps: [
      {
        title: 'USB propagation bridges the air-gap',
        detail: 'Signed stolen certificates and LNK zero-days spread silently to engineering workstations.',
      },
      {
        title: 'PLC Step7 DLL hooks inject centrifuge frequencies',
        detail: 'Malicious blocks alter rotor speeds while intercepting legitimate diagnostic calls.',
      },
      {
        title: 'Pre-recorded normal telemetry blinds the HMI',
        detail: 'Operators see nominal RPMs on-screen while physical hardware degrades.',
      },
    ],
  },
  {
    id: 'owasp-llm',
    shortLabel: 'OWASP LLM',
    title: 'OWASP Top 10 for LLMs',
    category: 'ai',
    categoryLabel: 'AI Security',
    tagline: 'Prompt injection, poisoned retrieval, and guardrail enforcement across agentic pipelines.',
    handoffLabel: 'OWASP LLM → ML PIPELINE',
    handoffNote: 'Securing inference starts with understanding how models are trained and evaluated.',
    guideUrl: '/owasptop10llm.html',
    guideLabel: 'Open OWASP LLM Guide',
    steps: [
      {
        title: 'Untrusted RAG document carries indirect injection',
        detail: 'Hidden instructions inside retrieved context attempt to hijack tool-calling behavior.',
      },
      {
        title: 'Guardrail classifier & policy gate inspect intent',
        detail: 'Input/output filters score prompt risk and enforce least-privilege tool schemas.',
      },
      {
        title: 'Sandboxed execution blocks unauthorized exfiltration',
        detail: 'Sensitive sinks require human approval or scoped tokens before any write action runs.',
      },
    ],
  },
  {
    id: 'ml-pipeline',
    shortLabel: 'ML Pipeline',
    title: 'ML Training & Inference',
    category: 'ai',
    categoryLabel: 'AI Engineering',
    tagline: 'From raw telemetry ingestion and feature vectors to model weights and live inference.',
    handoffLabel: 'ML → LINUX',
    handoffNote: 'Every model and security tool ultimately executes on Linux kernel primitives.',
    guideUrl: '/MachineLearning.html',
    guideLabel: 'Open Machine Learning Guide',
    steps: [
      {
        title: 'Raw events are cleaned into normalized feature vectors',
        detail: 'Missing values, scaling, and train/test splits prevent data leakage.',
      },
      {
        title: 'Gradient descent minimizes loss across epochs',
        detail: 'Validation metrics track generalization and catch overfitting early.',
      },
      {
        title: 'Quantized model serves low-latency predictions',
        detail: 'Live inputs flow through the inference endpoint with drift monitoring.',
      },
    ],
  },
  {
    id: 'linux-sec',
    shortLabel: 'Linux Internals',
    title: 'Linux Permissions & Kernel Flow',
    category: 'linux',
    categoryLabel: 'Linux Systems',
    tagline: 'Syscalls, UID/capabilities checks, and namespace boundaries from shell to kernel.',
    handoffLabel: 'LINUX → DIKW',
    handoffNote: 'Raw system signals become actionable security intelligence through structured layers.',
    guideUrl: '/linux101-01.html',
    guideLabel: 'Open Linux 101 Guide',
    steps: [
      {
        title: 'User-space process invokes a glibc syscall wrapper',
        detail: 'Execution transitions across the ring-3 / ring-0 boundary into the kernel.',
      },
      {
        title: 'VFS & LSM (AppArmor/SELinux) verify capabilities',
        detail: 'Effective UID, file mode bits, and MAC policies gate access before disk I/O.',
      },
      {
        title: 'Namespaces & cgroups isolate container workloads',
        detail: 'PID, net, and mount views remain scoped even if a process is compromised.',
      },
    ],
  },
  {
    id: 'dikw',
    shortLabel: 'DIKW Hierarchy',
    title: 'DIKW Knowledge Hierarchy',
    category: 'foundations',
    categoryLabel: 'Foundations',
    tagline: 'Transforming raw logs into structured information, contextual knowledge, and decisions.',
    handoffLabel: 'DIKW → FIREWALL',
    handoffNote: 'Strategic wisdom feeds directly back into tighter perimeter policies.',
    guideUrl: '/DIKWHierarchy.html',
    guideLabel: 'Open DIKW Guide',
    steps: [
      {
        title: 'Data: raw unparsed packets and syslog lines',
        detail: 'High-volume timestamps, IPs, and byte counts with no inherent meaning.',
      },
      {
        title: 'Information & Knowledge: correlated patterns',
        detail: 'Enrichment links IPs to ASNs and reveals repeated failed auth bursts.',
      },
      {
        title: 'Wisdom: automated policy and architectural action',
        detail: 'Teams turn lessons into zero-trust rules and resilient system defaults.',
      },
    ],
  },
];
