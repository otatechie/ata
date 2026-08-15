export interface Service {
  title: string
  description: string
  /**
   * SVG path data, drawn on a 24x24 viewBox with stroke styling.
   * All seven are open strokes sized to the same optical box (roughly x/y 3-21)
   * so the set reads as one family across the cards. No enclosing circles:
   * a ringed glyph next to an unringed one reads as heavier at the same size.
   */
  icon: string
}

// Source: ATA company objectives
export const services: Service[] = [
  {
    title: 'Energy Transition & Sustainability Advisory',
    description:
      'Strategic, technical, and policy advisory support to public and private sector clients to accelerate the shift toward low-carbon, climate-resilient energy and transport systems.',
    // paired arrows: a shift from one state to another
    icon: 'M3.5 8h13l-3.5-3.5M20.5 16h-13l3.5 3.5'
  },
  {
    title: 'Clean Energy Project Development & Bankability',
    description:
      'Technical, financial, and regulatory advisory for developers, investors, and governments structuring viable renewable energy projects: solar, wind, mini-grids, and e-mobility charging infrastructure.',
    // sun / solar
    icon: 'M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M12 3.5v2M12 18.5v2M3.5 12h2M18.5 12h2M5.5 5.5 7 7M17 17l1.5 1.5M18.5 5.5 17 7M7 17l-1.5 1.5'
  },
  {
    title: 'Decarbonisation Roadmaps',
    description:
      'National and sectoral net-zero strategies and actionable decarbonisation pathways aligned with global climate commitments and the Sustainable Development Goals.',
    // descending steps: staged reduction, not the crashing-chart line
    icon: 'M3.5 4h5.5v5.5h5.5v5.5h5.5v5.5'
  },
  {
    title: 'E-Mobility & Sustainable Transport',
    description:
      'Deployment of electric mobility and sustainable transport systems through policy design, investment mobilization, and infrastructure planning that reduces emissions and strengthens regional energy security.',
    // bolt with motion lines. The bare bolt was far narrower than the other six.
    icon: 'M15.5 3.5 8.5 13H13l-.5 7.5L19.5 11H15l.5-7.5ZM3.5 8h2M3.5 12h2M3.5 16h2'
  },
  {
    title: 'Strategic Partnerships & Technical Capacity',
    description:
      'Support for governments, utilities, and private actors implementing institutional reforms, capacity-building programs, and workforce development that ensure a just, equitable, and inclusive energy transition.',
    // people
    icon: 'M3 20.5v-1.75a4.25 4.25 0 0 1 4.25-4.25h4a4.25 4.25 0 0 1 4.25 4.25v1.75M8.75 4.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 1 0 0-7M17 5a3.5 3.5 0 0 1 0 6.75M21 20.5v-1.75a4.25 4.25 0 0 0-3.25-4.13'
  },
  {
    title: 'ESG Integration',
    description:
      'Embedding environmental, social, and governance frameworks into corporate operations, reporting, and investment strategies to enhance transparency, sustainability, and social responsibility.',
    // balance scale / governance
    icon: 'M12 4.5v16M7.5 20.5h9M12 7 5 9.5m7-2.5 7 2.5M5 9.5 3 15a2.25 2.25 0 0 0 4 0L5 9.5Zm14 0L17 15a2.25 2.25 0 0 0 4 0L19 9.5Z'
  },
  {
    title: 'Climate Finance & Blended Finance',
    description:
      'Access to climate and sustainable finance by developing robust project pipelines, structuring blended financing instruments, and connecting clients with global climate funds and development partners.',
    // stacked coins. Currency-neutral: the old glyph drew a US dollar sign.
    icon: 'M12 4c4.42 0 8 1.35 8 3s-3.58 3-8 3-8-1.35-8-3 3.58-3 8-3ZM4 7v5c0 1.65 3.58 3 8 3s8-1.35 8-3V7M4 12v5c0 1.65 3.58 3 8 3s8-1.35 8-3v-5'
  }
]
