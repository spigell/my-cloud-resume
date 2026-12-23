import { Skill, Profile, Certificate, Education, Data } from './types';

export type Name = 'Sergei Chukh' | 'Сергей Чух';

export const website = 'https://sergeichukh.cloud';
export const email = 'spigelly@gmail.com';

// Education and languages for every variant, by resume language.
const educationDates = {
  startDate: '2009-09-01',
  endDate: '2014-05-01',
};

export const education: Record<'en' | 'ru', Education> = {
  en: {
    institution: 'UGTU',
    url: 'https://www.ugtu.net',
    area: 'Development and Operation of Oil and Gas Fields',
    studyType: 'Specialist',
    ...educationDates,
  },
  ru: {
    institution: 'УГТУ',
    url: 'https://www.ugtu.net',
    area: 'Разработка нефтяных и газовых скважин',
    studyType: 'Высшее',
    ...educationDates,
  },
};

export const languages: Record<'en' | 'ru', Data['languages']> = {
  en: {
    russian: { language: 'Russian', fluency: 'Native' },
    english: { language: 'English', fluency: 'B2' },
  },
  ru: {
    russian: { language: 'Русский', fluency: 'Родной' },
    english: { language: 'Английский', fluency: 'B2' },
  },
};

export const experience = {
  uspio: {
    startDate: '2026-06',
    stack: [
      'AWS (EKS, S3, RDS, PrivateLink)',
      'Hetzner Cloud',
      'Kubernetes',
      'Helm',
      'werf',
      'GitLab CI',
      'Terraform',
      'Ansible/AWX',
      'Nexus',
      'Grafana',
      'VictoriaMetrics',
      'VictoriaLogs',
      'Kafka',
      'RabbitMQ',
      'ClickHouse',
      'PostgreSQL',
      'OpenSIPS',
      'StackRox',
      'AI coding agents (Claude Code, Codex)',
    ],
  },
  selfemployed: {
    startDate: '2024-12',
    endDate: '2025-07',
    stack: [
      'GCP (GKE)',
      'Talos',
      'web3.js',
      'VictoriaMetrics',
      'Typescript',
      'Nodejs',
      'Pulumi',
      'Hetzner',
      'GitHub Actions',
    ],
  },
  amarkets: {
    startDate: '2023-06',
    endDate: '2024-12',
    stack: [
      'AWS',
      'Kubernetes (Deckhouse)',
      'Helm',
      'werf',
      'Pulumi',
      'Ansible',
      'GitLab CI',
      'PostgreSQL',
      'MySQL',
      'Redis',
      'RabbitMQ',
      'Prometheus',
      'Sentry',
      'Golang',
      'MetaTrader 5',
    ],
  },
  gaijin: {
    startDate: '2022-04',
    endDate: '2023-04',
    stack: [
      'AWS (EC2, RDS, VPC, Route53)',
      'Kubernetes on bare metal',
      'Terraform',
      'Packer',
      'Ansible',
      'etcd',
      'Docker',
      'Jenkins',
      'Redis',
      'Graphite + Telegraf',
      'Golang',
      'Linux (CentOS 7)',
    ],
  },
  yandex: {
    startDate: '2021-12',
    endDate: '2022-03',
    stack: [],
  },
  rostelecom: {
    startDate: '2019-05',
    endDate: '2021-10',
    stack: [
      'PostgreSQL (+PgBouncer)',
      'ClickHouse',
      'Prometheus',
      'VictoriaMetrics',
      'GitLab CI',
      'Nginx',
      'NSQ',
      'Reindexer',
      'Golang',
      'Lua',
      'Linux (CentOS 7)',
    ],
  },
  equilibrium: {
    startDate: '2018-10',
    endDate: '2019-05',
    stack: [
      'AWS (EC2, RDS, VPC, Route53)',
      'Docker',
      'Ansible',
      'Prometheus',
      'HashiCorp Vault',
      'Linux (Ubuntu)',
    ],
  },
  restream: {
    startDate: '2015-12',
    endDate: '2018-09',
    stack: [],
  },
} as const;

export const skills: Skill[] = [
  {
    name: 'Cloud',
    level: 'advanced',
    keywords: ['AWS', 'GCP', 'Hetzner Cloud', 'Cloudflare'],
  },
  {
    name: 'Kubernetes',
    level: 'advanced',
    keywords: [
      'K8S',
      'EKS',
      'GKE',
      'Talos',
      'Deckhouse',
      'K3S',
      'Bare Metal',
      'Helm',
      'werf',
    ],
  },
  {
    name: 'IaC',
    level: 'advanced',
    keywords: ['Terraform', 'Pulumi', 'Ansible', 'Packer'],
  },
  {
    name: 'CI/CD',
    level: 'advanced',
    keywords: ['GitLab CI', 'GitHub Actions', 'Jenkins'],
  },
  {
    name: 'Monitoring',
    level: 'advanced',
    keywords: [
      'Prometheus',
      'VictoriaMetrics',
      'Alertmanager',
      'Grafana',
      'Sentry',
    ],
  },
  {
    name: 'Logging',
    level: 'advanced',
    keywords: ['ELK', 'Loki', 'VictoriaLogs', 'Datadog'],
  },
  {
    name: 'Reliability',
    level: 'advanced',
    keywords: [
      'SLI/SLO',
      'Incident Response',
      'RCA',
      'Postmortem',
      'On-call',
      'Runbooks',
    ],
  },
  {
    name: 'Databases',
    level: 'advanced',
    keywords: [
      'PostgreSQL',
      'PgBouncer',
      'MySQL',
      'Redis',
      'ClickHouse',
      'MongoDB',
    ],
  },
  {
    name: 'Messaging',
    level: 'intermediate',
    keywords: ['RabbitMQ', 'Kafka'],
  },
  {
    name: 'Linux',
    level: 'advanced',
    keywords: ['Debian', 'Talos', 'RHEL'],
  },
  {
    name: 'Containers',
    level: 'advanced',
    keywords: ['Docker', 'etcd'],
  },
  {
    name: 'Scripting',
    level: 'intermediate',
    keywords: ['Go', 'Bash', 'Python', 'TypeScript'],
  },
  {
    name: 'Security',
    level: 'advanced',
    keywords: ['HashiCorp Vault', 'StackRox'],
  },
  {
    name: 'Web Servers',
    level: 'advanced',
    keywords: ['Nginx', 'Traefik'],
  },
  {
    name: 'AI Tools',
    level: 'advanced',
    keywords: ['Claude Code', 'Codex', 'Gemini CLI'],
  },
];

export const profiles: { [key: string]: Profile } = {
  linkedin: {
    network: 'LinkedIn',
    username: 'sergei-chukh',
    url: 'https://www.linkedin.com/in/sergei-chukh',
  },
  telegram: {
    network: 'Telegram',
    username: 'sergei_chukh',
    url: 'https://t.me/sergei_chukh',
  },
  github: {
    network: 'GitHub',
    username: 'spigell',
    url: 'https://github.com/spigell',
  },
};

export const certificates: { [key: string]: Certificate } = {
  rhce: {
    name: 'RHCE (Red Hat Certified Engineer)',
    date: '2020-12-01',
    issuer: 'Red Hat',
    url: '',
  },
  cka: {
    name: 'CKA (Certified Kubernetes Administrator)',
    date: '2023-12-12',
    url: 'https://www.credly.com/badges/07d6aa91-ced5-4c56-8025-2e5477446b6d',
    issuer: 'The Linux Foundation',
  },
  cks: {
    name: 'CKS (Certified Kubernetes Security Specialist)',
    date: '2024-02-12',
    url: 'https://www.credly.com/badges/339ce290-68f1-435e-a40d-88fd385165c8',
    issuer: 'The Linux Foundation',
  },
};
