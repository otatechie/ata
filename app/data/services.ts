export interface Service {
  title: string
  description: string
  /** SVG path data, drawn on a 24x24 viewBox with stroke styling. */
  icon: string
}

// Source: ATA company objectives
export const services: Service[] = [
  {
    title: 'Energy Transition & Sustainability Advisory',
    description:
      'Strategic, technical, and policy advisory support to public and private sector clients to accelerate the shift toward low-carbon, climate-resilient energy and transport systems.',
    // compass / direction
    icon: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Zm3.5-12.5-2 5.5-5.5 2 2-5.5 5.5-2Z'
  },
  {
    title: 'Clean Energy Project Development & Bankability',
    description:
      'Technical, financial, and regulatory advisory for developers, investors, and governments structuring viable renewable energy projects: solar, wind, mini-grids, and e-mobility charging infrastructure.',
    // sun / solar
    icon: 'M12 3v2m0 14v2M5.6 5.6l1.4 1.4m10 10 1.4 1.4M3 12h2m14 0h2M5.6 18.4 7 17m10-10 1.4-1.4M16 12a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z'
  },
  {
    title: 'Decarbonisation Roadmaps',
    description:
      'National and sectoral net-zero strategies and actionable decarbonisation pathways aligned with global climate commitments and the Sustainable Development Goals.',
    // descending trend
    icon: 'M3 6l6 6 4-4 8 8M21 16v4h-4'
  },
  {
    title: 'E-Mobility & Sustainable Transport',
    description:
      'Deployment of electric mobility and sustainable transport systems through policy design, investment mobilization, and infrastructure planning that reduces emissions and strengthens regional energy security.',
    // bolt
    icon: 'M13 2 4.5 13.5H11l-1 8.5 8.5-11.5H12l1-8.5Z'
  },
  {
    title: 'Strategic Partnerships & Technical Capacity',
    description:
      'Support for governments, utilities, and private actors implementing institutional reforms, capacity-building programs, and workforce development that ensure a just, equitable, and inclusive energy transition.',
    // people
    icon: 'M16 19v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2M9 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm13 10v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8'
  },
  {
    title: 'ESG Integration',
    description:
      'Embedding environmental, social, and governance frameworks into corporate operations, reporting, and investment strategies to enhance transparency, sustainability, and social responsibility.',
    // shield / governance
    icon: 'M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z'
  },
  {
    title: 'Climate Finance & Blended Finance',
    description:
      'Access to climate and sustainable finance by developing robust project pipelines, structuring blended financing instruments, and connecting clients with global climate funds and development partners.',
    // coins / finance
    icon: 'M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6'
  }
]
