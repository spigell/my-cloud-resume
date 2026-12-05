import { Data } from './types';
import { data as baseData } from './sre-devops-en';
import { createVariantWork, WorkKey } from './resume-variant-utils';
import { commonEducation, commonLanguages } from './resume-common-data';
import * as personal from './personal';

const variantHighlights: Partial<Record<WorkKey, string[]>> = {
  uspio: [
    'Set up Grafana alerting for ClickHouse, PostgreSQL, failed jobs and AWX job failures.',
    'Took part in SIP/OpenSIPS high-availability failover drills covering 13 failure scenarios.',
    'Rolled out a Kubernetes access gateway with tiered read-only, DBA and admin access, including the AWS cluster.',
    'Use AI coding agents (Claude Code, Codex) with in-repository agent instructions to speed up incident investigation, infrastructure research and change planning.',
    'Stack: AWS (EKS, RDS, PrivateLink), Hetzner Cloud, Kubernetes, Grafana, VictoriaMetrics, VictoriaLogs, ClickHouse, PostgreSQL, Kafka, RabbitMQ, OpenSIPS, Ansible/AWX',
  ],
  trading_startup: [
    'Provided L2/L3 support and led Root Cause Analysis (RCA) for production incidents in a crypto trading platform interfacing directly with major CEXs (Bybit, MEXC) and DEXs (Uniswap).',
    'Created and maintained troubleshooting runbooks for critical exchange API failures (REST/WebSocket drops, rate limiting), reducing triage time during high-volatility market events.',
    'Implemented proactive health checks for trading bots and network latency, preventing recurring outages and financial impact.',
    'Set up metrics, logs and alerts around exchange API calls, order execution and error rates, and tuned alert thresholds to cut noise.',
    'Accelerated incident resolution and RCA by leveraging AI agents (Gemini-CLI, Claude, Codex) to parse complex logs and instantly generate targeted diagnostic scripts.',
    'Stack: Kubernetes (GKE/Talos), Pulumi, Web3.js/Ethers.js, Cloudflare, Prometheus, Node.js, WebSocket/RPC APIs',
  ],
  amarkets: [
    'Diagnosed escalated production issues (PostgreSQL, Redis), reducing MTTR by 20% through standardized troubleshooting playbooks.',
    'Improved handoff quality between support and product teams through clear incident timelines and actionable post-mortems.',
    'Added automated PostgreSQL health reports (long-running and slow queries, disk usage) and trained developers to work with the databases.',
    'Stack: Kubernetes, AWS, PostgreSQL, Redis, RabbitMQ, Prometheus, Golang, MetaTrader 5',
  ],
  gaijin: [
    'Supported high-load online game backends with a focus on rapid incident response and 99.9% availability.',
    'Improved monitoring of critical game components so on-call engineers could isolate performance bottlenecks quickly.',
    'Mentored on-call engineers, shared incident learnings and proposed an on-call rotation for the web team.',
    'Stack: Bare Metal Kubernetes, AWS (RDS/EC2), Terraform, Packer, etcd, Redis, Graphite, Ansible',
  ],
  yandex: [
    'Provided Premium L2 Technical Support for Enterprise B2B clients on Yandex Cloud, managing critical escalations for Managed Kubernetes, Compute, and Database services.',
    'Acted as the technical bridge between major customers and core engineering, reproducing complex infrastructure bugs and providing clear, empathetic communication during high-severity outages.',
    'Consistently met strict SLAs for critical incidents, diagnosing network latency, pod eviction loops, and stateful application failures under extreme pressure.',
    'Authored post-mortems and internal knowledge base articles, converting one-off deep diagnostics into repeatable incident response playbooks for the L1/L2 teams.',
  ],
  rostelecom: [
    'Provided operational support for Wink API services, combining incident triage, troubleshooting, and systemic post-incident improvements.',
    'Set up and tuned monitoring/alerting to detect service degradation early and guide on-call teams during outages.',
    'Performed capacity planning for critical nodes (CPU/RAM/Disk) and coordinated hardware procurement to sustain platform growth.',
  ],
  equilibrium: [
    'Delivered technical support and SRE for public blockchain infrastructure, resolving complex syncing, consensus, and state-corruption issues for ETH (Parity) and EOS (Nodeos) nodes.',
    'Troubleshot JSON-RPC API latency, P2P peer drops, and out-of-sync events, ensuring high validator uptime and stable query performance for Web3 clients.',
    'Improved node recoverability by hardening deployment procedures and writing step-by-step documentation for routine L1/L2 support actions.',
    'Stack: AWS, Parity (Ethereum), Nodeos (EOS), Docker, Ansible, Prometheus, Ubuntu',
  ],
  restream: [
    'Started in monitoring and technical support, processing tickets and triaging incidents in the Interactive TV platform.',
    'Provisioned and maintained CentOS hosts, kept their configuration as code, and handled first-line diagnostics for service issues.',
    'Established foundational expertise in Linux diagnostics, host provisioning, and large-scale monitoring operations.',
  ],
};

export const data: Data = {
  basics: {
    ...baseData.basics,
    label: 'SRE / Technical Support Engineer',
    summary: `Technical Support / SRE Engineer with 10+ years in infrastructure operations (since 2016) and a strong focus on Web3 infrastructure, RPC node operations, and enterprise cloud platforms. Hands-on L2/L3 experience diagnosing complex blockchain connectivity issues, REST/WebSocket API degradations, and production Kubernetes clusters. Strong bridge between enterprise B2B clients, SRE, and development teams: I convert recurring incidents into runbooks and alerting, leverage AI agents for rapid RCA, and meet strict SLAs under pressure. Hands-on with AWS, GCP, Kubernetes (CKA/CKS), Terraform, Pulumi, Ansible, PostgreSQL, and CI/CD (GitLab CI, GitHub Actions). Based in Thailand (UTC+7) as a Georgian individual entrepreneur; available for remote full-time, part-time, and B2B contract work.`,
  },
  education: commonEducation,
  languages: commonLanguages,
  work: createVariantWork(variantHighlights),
  certificates: baseData.certificates,
  skills: [
    {
      name: 'Web3 & Blockchain',
      level: 'advanced',
      keywords: ['JSON-RPC', 'WebSocket'],
    },
    ...personal.skills,
  ],
};
