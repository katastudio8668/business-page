export type Project = { number: string; name: string; eyebrow: string; description: string; stack: readonly string[]; href?: string; status?: string; featured?: boolean; visual: string };
export const projects: readonly Project[] = [
  { number:"01", name:"NovelOS", eyebrow:"AI PRODUCT · CREATIVE SYSTEMS", description:"An AI-assisted writing workspace built around structured story context, reusable workflows, and human editorial control.", stack:["AI workflows","TypeScript","Product design"], href:"https://novelos-studio-beta.vercel.app", status:"In development", featured:true, visual:"novel" },
  { number:"02", name:"KATA Rental", eyebrow:"SAAS · OPERATIONS", description:"A rental-business platform connecting inventory, bookings, operations, and practical everyday workflows.", stack:["Next.js","NestJS","SaaS"], href:"https://tiem-thue-do-vn.vercel.app", featured:true, visual:"rental" },
  { number:"03", name:"KATA TTS", eyebrow:"AI TOOLS · AUDIO", description:"A focused text-to-speech product exploring useful AI capabilities in a streamlined interface.", stack:["AI","Web app","Product"], href:"https://kata-tts.vercel.app", visual:"tts" },
  { number:"04", name:"KATA MCP", eyebrow:"DEVELOPER TOOLS · INTEGRATION", description:"Integration tools that help AI assistants participate in useful product workflows.", stack:["MCP","Integration","Automation"], href:"https://kata-mcp.vercel.app", visual:"mcp" },
  { number:"05", name:"Audit Workflow Platform", eyebrow:"ENTERPRISE · PLATFORM", description:"Reusable frontend foundations and service contracts for an enterprise audit workflow product.", stack:["React",".NET","Architecture"], status:"Enterprise engagement", visual:"audit" },
  { number:"06", name:"Hospital Command Center", eyebrow:"HEALTHCARE · DATA SYSTEMS", description:"An operational dashboard integrating multiple data sources, permissions, and real-time state.", stack:["React","Redux","REST APIs"], status:"Enterprise engagement", visual:"hospital" },
];
export const capabilities = [
  {id:"01",title:"Digital product engineering",description:"From a loosely defined business problem to a product people can actually use—scoped, shipped, and maintainable.",tags:["Web platforms","Full-stack","Architecture"]},
  {id:"02",title:"AI-assisted workflows",description:"Systems where AI augments work while people keep control of decisions, review, state, and outcomes.",tags:["Human-in-the-loop","AI integration","Automation"]},
  {id:"03",title:"Business operations & SaaS",description:"Thoughtful tools for complex processes: permissions, transactions, dashboards, and dependable data flows.",tags:["RBAC","Workflows","Data systems"]},
] as const;
export const experience = [
  {years:"2024 — NOW",role:"Independent Software Engineer & Product Builder",organization:"Independent / KATA Studio",summary:"Building AI-assisted products and production web systems, from product discovery through release."},
  {years:"2019 — 2024",role:"Team Lead / Platform & Full-stack Engineer",organization:"Titan Technology",summary:"Platform modules, service contracts, shared frontend architecture, and leadership of a seven-person engineering team."},
  {years:"2021 — 2022",role:"Frontend Developer",organization:"ISOFH",summary:"Operational hospital command-center interfaces, data-dense workflows, and API integration."},
] as const;
export const tech = ["TypeScript","React","Next.js","Node.js","NestJS","PostgreSQL","Supabase",".NET","REST APIs","TanStack Query","UI Architecture","AI workflows"] as const;
