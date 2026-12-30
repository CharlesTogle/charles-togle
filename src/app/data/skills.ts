export interface SkillEntry {
  name: string
}

export interface SkillGroup {
  label: string
  skills: SkillEntry[]
}

export const skillGroups: SkillGroup[] = [
  {
    label: 'LANGUAGES & FRAMEWORKS',
    skills: [
      { name: 'JavaScript' },
      { name: 'TypeScript' },
      { name: 'ReactJS' },
      { name: 'Next.js' },
      { name: 'Node.js' },
      { name: 'Express' },
      { name: 'Hono' },
      { name: 'Prisma' }
    ]
  },
  {
    label: 'DATABASES',
    skills: [
      { name: 'PostgreSQL' },
      { name: 'MySQL' },
      { name: 'Supabase' },
      { name: 'Neon' }
    ]
  },
  {
    label: 'CLOUD & DEVOPS',
    skills: [
      { name: 'AWS (S3, CloudFront, RDS, Route53, Lightsail, ECS, Fargate, ELB, EC2)' },
      { name: 'GCP' },
      { name: 'Docker' },
      { name: 'Nginx' },
      { name: 'VPS' },
      { name: 'GitHub Actions' }
    ]
  },
  {
    label: 'TESTING',
    skills: [
      { name: 'Vitest' },
      { name: 'Playwright' }
    ]
  },
  {
    label: 'TOOLS',
    skills: [
      { name: 'Git' },
      { name: 'GitHub' },
      { name: 'Linux' },
      { name: 'SSH' },
      { name: 'Vercel' },
      { name: 'Render' },
      { name: 'Tailscale' }
    ]
  },
  {
    label: 'OTHER',
    skills: [
      { name: 'API Integration' },
      { name: 'Full-stack Development' }
    ]
  }
]
