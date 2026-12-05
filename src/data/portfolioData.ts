export const LIGHT_LOGO =
  'assets/aistudio/exec-c72973cb-28e6-46d1-a08f-a8f839a0d0e0_transparent_23deacaf.png';
export const DARK_LOGO =
  'assets/aistudio/exec-c79f161e-5003-43e5-a0d9-0035651b910e_transparent_211db0f4.png';

export interface NavItem {
  href: string;
  label: string;
}

export const NAV_ITEMS: NavItem[] = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#process', label: 'Process' },
  { href: '#toolchain', label: 'Toolchain' },
  { href: '#quiz', label: 'Quiz' },
  { href: '#contact', label: 'Contact' },
];

export interface FlowNode {
  id: 'web' | 'vibe' | 'it';
  iconName: 'globe' | 'code' | 'wrench';
  title: string;
  desc: string;
  previewSummary: string;
}

export const FLOW_NODES: FlowNode[] = [
  {
    id: 'web',
    iconName: 'globe',
    title: 'Web & UI',
    desc: 'Clean, responsive pages',
    previewSummary: 'Modern landing pages and business websites tailored for small teams.',
  },
  {
    id: 'vibe',
    iconName: 'code',
    title: 'Vibe Coding',
    desc: 'AI-assisted iteration',
    previewSummary: 'Fast, structured AI-assisted builds that stay easy to maintain.',
  },
  {
    id: 'it',
    iconName: 'wrench',
    title: 'IT Support',
    desc: 'Systems & hardware',
    previewSummary: 'Reliable networks, system administration, and computer repair.',
  },
];

export interface ServiceItem {
  id: string;
  iconName: 'globe' | 'network' | 'laptop';
  title: string;
  description: string;
  tags: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'ai-web',
    iconName: 'globe',
    title: 'AI-Assisted Web Development',
    description:
      'Clean, responsive websites and landing pages built with AI-assisted coding workflows so you can launch and update your online presence efficiently.',
    tags: ['Responsive UI', 'Vibe Coding'],
  },
  {
    id: 'network-system',
    iconName: 'network',
    title: 'Network & System Support',
    description:
      'Day-to-day management of networks and systems, keeping your essential business tools organized, connected, and dependable.',
    tags: ['IT Operations', 'Systems'],
  },
  {
    id: 'computer-repair',
    iconName: 'laptop',
    title: 'Computer Repair & Troubleshooting',
    description:
      'Practical diagnostics, computer repair, and step-by-step troubleshooting to resolve hardware or software hiccups without the guesswork.',
    tags: ['Diagnostics', 'Hardware'],
  },
];

export interface ProcessStep {
  num: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    num: '01',
    title: 'Discuss',
    description: 'Share what you need—whether it is a new website, an update, or IT troubleshooting.',
  },
  {
    num: '02',
    title: 'Plan',
    description: 'Outline a straightforward approach that fits your workflow and priorities.',
  },
  {
    num: '03',
    title: 'Build or Support',
    description: 'Execute the web build or resolve the system and computer support tasks.',
  },
  {
    num: '04',
    title: 'Handoff',
    description: 'Deliver clean, organized results with clear notes so you stay in control.',
  },
];

export interface CapabilityArea {
  iconName: 'globe' | 'sparkles' | 'settings';
  title: string;
  description: string;
  placeholder: string;
}

export const CAPABILITY_AREAS: CapabilityArea[] = [
  {
    iconName: 'globe',
    title: 'Web',
    description: 'Frontend layout, responsive design, and site structure.',
    placeholder: '[ADD TOOLS]',
  },
  {
    iconName: 'sparkles',
    title: 'AI-Assisted Coding',
    description: 'Rapid prototyping, vibe coding, and iterative refinement.',
    placeholder: '[ADD TOOLS]',
  },
  {
    iconName: 'settings',
    title: 'IT Support',
    description: 'Network management, system operations, and hardware repair.',
    placeholder: '[ADD TOOLS]',
  },
];

export interface ToolItem {
  name: string;
  icon: string;
  invertInDark?: boolean;
}

export const TOOLS: ToolItem[] = [
  { name: 'Zoom Workspace', icon: 'assets/aistudio/Zoom_Workspace_16a630bb.png' },
  { name: 'Canva', icon: 'assets/aistudio/Canva_fe91223d.png' },
  { name: 'WhatsApp', icon: 'assets/aistudio/WhatsApp_24ff4c1a.png' },
  { name: 'Viber', icon: 'assets/aistudio/Viber_0c9c7e2c.png' },
  { name: 'Trello', icon: 'assets/aistudio/Trello_8cddd64a.png' },
  { name: 'Slack', icon: 'assets/aistudio/Slack_b2ecdf35.png' },
  { name: 'Perplexity', icon: 'assets/aistudio/Perplexity_b7ce5a86.png' },
  { name: 'Notion', icon: 'assets/aistudio/Notion_f1137a11.png', invertInDark: true },
  { name: 'Monday.com', icon: 'assets/aistudio/Monday.com_fb6f7eb0.png' },
  { name: 'Microsoft Teams', icon: 'assets/aistudio/Microsoft_Teams_ed2675b2.png' },
  { name: 'Microsoft Loop', icon: 'assets/aistudio/Microsoft_Loop_9ef76f81.png' },
  { name: 'Microsoft Copilot', icon: 'assets/aistudio/Microsoft_Copilot_d6871487.png' },
  { name: 'Microsoft 365', icon: 'assets/aistudio/Microsoft_365_43de437b.png' },
  { name: 'Lovable', icon: 'assets/aistudio/Lovable_27cd32c1.png' },
  { name: 'Google Workspace', icon: 'assets/aistudio/Google_Workspace_dbd5f067.png' },
  { name: 'Google Gemini', icon: 'assets/aistudio/Google_Gemini_68161a74.png' },
  { name: 'Google AI Studio', icon: 'assets/aistudio/Google_AI_Studio_97c1c656.png' },
  { name: 'GoHighLevel', icon: 'assets/aistudio/GoHighLevel_d3c3ad1a.png' },
  { name: 'GitHub', icon: 'assets/aistudio/GitHub_dc0659f1.png', invertInDark: true },
  { name: 'Claude', icon: 'assets/aistudio/Claude_c202ec99.png' },
  { name: 'ChatGPT', icon: 'assets/aistudio/ChatGPT_22b5b73c.png' },
];

export interface QuizQuestion {
  name: 'q1' | 'q2' | 'q3';
  legend: string;
  options: Array<{
    value: 'web' | 'it' | 'both';
    label: string;
  }>;
}

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    name: 'q1',
    legend: '1. What is your main priority right now?',
    options: [
      { value: 'web', label: 'Launching or updating a website' },
      { value: 'it', label: 'Fixing tech or system issues' },
      { value: 'both', label: 'A mix of both' },
    ],
  },
  {
    name: 'q2',
    legend: '2. Which area feels most urgent?',
    options: [
      { value: 'web', label: 'Online presence & pages' },
      { value: 'it', label: 'Computers & networks' },
      { value: 'both', label: 'Everything needs organizing' },
    ],
  },
  {
    name: 'q3',
    legend: '3. How do you prefer to work?',
    options: [
      { value: 'web', label: 'Focused web build' },
      { value: 'it', label: 'Ongoing IT troubleshooting' },
      { value: 'both', label: 'Flexible web + IT support' },
    ],
  },
];
