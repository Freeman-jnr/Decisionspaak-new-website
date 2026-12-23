export interface HeroSlide {
  id: string
  image: string
  theme: 'light' | 'dark'
  align: 'center' | 'left'
  overlay?: boolean
}

export interface PartnerLogo {
  id: string
  src: string
  alt: string
}

export interface TestimonialItem {
  id: string
  quote: string
  author: string
  role: string
}

export interface TeamMember {
  id: string
  name: string
  role: string
  image?: string
}

export interface InquiryCategory {
  id: string
  title: string
  subItems: string
}

export interface MySpaakProduct {
  id: string
  name: string
  category: 'AI Tools' | 'Intelligence' | 'Partner Products'
  status: 'Live' | 'Beta' | 'Partner Built'
  description: string
  audience: string
}

export const CONTACT_DETAILS = {
  email: 'info@decisionspaak.com',
  whatsappDisplay: '+974 7023 4557',
  whatsappHref: 'https://wa.me/97470234557',
  impactUrl: 'https://decisionspaak.com/impact',
  ventureStudioUrl: 'https://decisionspaak.com/slvs',
}

/**
 * Set to your work email while testing FormSubmit outreach,
 * then keep as 'info@decisionspaak.com' for production.
 */
export const OUTREACH_RECIPIENT_EMAIL = 'info@decisionspaak.com'

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    image: '/assets/hero/hero-1.png',
    theme: 'light',
    align: 'center',
  },
  {
    id: 'slide-2',
    image: '/assets/hero/hero-2.png',
    theme: 'dark',
    align: 'left',
    overlay: true,
  },
  {
    id: 'slide-3',
    image: '/assets/hero/hero-3.png',
    theme: 'dark',
    align: 'center',
  },
]

export const PARTNER_ROW_1: PartnerLogo[] = Array.from(
  { length: 13 },
  (_, index) => ({
    id: `r1-${index + 1}`,
    src: `/assets/partners/row1/p${index + 1}.png`,
    alt: `DecisionSpaak partner ${index + 1}`,
  }),
)

export const PARTNER_ROW_2: PartnerLogo[] = Array.from(
  { length: 13 },
  (_, index) => ({
    id: `r2-${index + 1}`,
    src: `/assets/partners/row2/p${index + 1}.png`,
    alt: `DecisionSpaak partner ${index + 14}`,
  }),
)

export const PARTNER_ROW_3: PartnerLogo[] = Array.from(
  { length: 13 },
  (_, index) => ({
    id: `r3-${index + 1}`,
    src: `/assets/partners/row3/p${index + 1}.png`,
    alt: `DecisionSpaak partner ${index + 27}`,
  }),
)

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't-1',
    quote:
      '“I had an amazing experience with DecisionSpaak! They truly understood our AI training needs and provided innovative, tailored solutions. They were professional, responsive, and genuinely committed to delivering value. I was especially impressed by their strategic insights and attention to detail, which made the enterprise training process seamless. Highly recommend them to anyone seeking expertise and excellence!”',
    author: 'Jennifer O.',
    role: 'Enterprise Capacity Manager',
  },
  {
    id: 't-2',
    quote:
      '“Working with DecisionSpaak transformed how our regional teams evaluate market opportunities. Their research reports and decision frameworks turned fragmented operational data into clear, actionable weekly priorities.”',
    author: 'Lorenzo E.',
    role: 'Branch Manager',
  },
  {
    id: 't-3',
    quote:
      '“Spaak Trainings gave our humans practical AI fluency they could apply immediately. Within weeks, teams across operations and HR were automating repetitive reporting and making faster, evidence-backed decisions.”',
    author: 'Lin Jun Ha',
    role: 'Human Resource Manager',
  },
  {
    id: 't-4',
    quote:
      '“From early product discovery to launch, Spaak Labs helped us move from an ambitious concept to a reliable AI-assisted platform our customers genuinely enjoy using every day.”',
    author: 'Adebayo K.',
    role: 'Product Lead',
  },
]

export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'philip',
    name: 'Philip Ade-Akanbi',
    role: 'Group Chief Ecosystem Officer',
    image: '/assets/team/philip.jpeg',
  },
  {
    id: 'temilade',
    name: 'Temilade',
    role: 'Group Chief Systems & Innovation Officer',
    image: '/assets/team/temmy.jpeg',
  },
  {
    id: 'emmanuel',
    name: 'Emmanuel Ogbidi',
    role: 'Country Manager (Nigeria)',
    image: '/assets/team/emmanuel.png',
  },
  {
    id: 'kehinde',
    name: 'Kehinde Akinosi',
    role: 'Lead, Spaak Intelligence',
    image: '/assets/team/kehinde.png',
  },
  {
    id: 'samuel',
    name: 'Samuel Ajala',
    role: 'Machine Innovation',
    image: '/assets/team/samuel.png',
  },
  {
    id: 'omodolapo',
    name: 'Omodolapo Odunshile',
    role: 'Software Innovation',
    image: '/assets/team/dolapo-odunshile.png',
  },
  {
    id: 'demilade',
    name: 'Demilade Ishola',
    role: 'Software Innovation',
    image: '/assets/team/demilade.jpg',
  },
  {
    id: 'divine',
    name: 'Divine',
    role: 'Software Innovation',
    image: '/assets/team/divine.jpeg',
  },
  {
    id: 'daniel',
    name: 'Daniel Oghie',
    role: 'Analytics Innovation',
    image: '/assets/team/daniel.png',
  },
  {
    id: 'praise',
    name: 'Praise Idowu',
    role: 'Design Innovation',
    image: '/assets/team/praise.png',
  },
  {
    id: 'dolapo',
    name: 'Dolapo Ajibade',
    role: 'Design Innovation',
    image: '/assets/team/dolapo-ajibade.png',
  },
  {
    id: 'mary',
    name: 'Mary Ade-Akanbi',
    role: 'Comms. Innovation',
    image: '/assets/team/mary.png',
  },
  {
    id: 'itoro',
    name: 'Itoro Benjamin',
    role: 'Growth Innovation',
    image: '/assets/team/itoro.png',
  },
]

export const INQUIRY_CATEGORIES: InquiryCategory[] = [
  {
    id: 'insights',
    title: 'Insights & Report',
    subItems:
      'Intelligent Reports & Insights | Research & Data Analysis | Market Research | Feasibility Studies',
  },
  {
    id: 'building',
    title: 'Building',
    subItems:
      'Venture, Business & Product Development | System, Program & Initiative Design | Software & Hardware Development | MVP & Prototyping | Automation & Digital Tools',
  },
  {
    id: 'trainings',
    title: 'Training & Workshops',
    subItems:
      'Training & Workshops | Leadership Coaching | Talent Development | Organisational Development',
  },
  {
    id: 'others',
    title: 'Others',
    subItems: 'Something else, I’ll explain',
  },
]

export const TIMELINE_OPTIONS = [
  'As soon as possible',
  'In 1-3 months',
  'In 3-6 months',
  'Just exploring',
  'No timeline yet',
]

export const ABOUT_COPY = {
  heroTitle: 'We Are The Innovator’s Innovators',
  heroSubtitle:
    'At Decision Spaak group, we help humans and businesses make smarter, more confident decision using data, smart ideas, and technology. Our solutions empower humans to make data-driven, innovative and strategic decisions that drive success in daily living.',
  mission:
    'To empower individuals, startups, and enterprises with applied AI engineering, actionable market intelligence, and practical training—turning complex uncertainty into clear, confident decisions every day.',
  vision:
    'To be the trusted innovation partner building the products, systems, and capabilities that help humans and organizations across emerging and global markets decide faster and build lasting impact.',
}

export const MYSKAAK_PRODUCTS: MySpaakProduct[] = [
  {
    id: 'clarity-copilot',
    name: 'Spaak Decision Copilot',
    category: 'AI Tools',
    status: 'Live',
    description:
      'An AI decision workspace that structures trade-offs, models scenarios, and produces clear executive briefs in minutes.',
    audience: 'Founders & Product Teams',
  },
  {
    id: 'qse-report',
    name: 'QSE Top Price Gainers (Q2 2026)',
    category: 'Intelligence',
    status: 'Live',
    description:
      'Market intelligence report analyzing top-performing equities, sector momentum, and macro drivers for institutional decision-makers.',
    audience: 'Analysts & Investors',
  },
  {
    id: 'hawkers-ecosystem',
    name: 'Hawkers Ecosystem in Nigeria',
    category: 'Intelligence',
    status: 'Live',
    description:
      'Field research examining the impact of informal vendors on gadget accessibility, distribution networks, and retail inclusion.',
    audience: 'Retail & Policy Leaders',
  },
  {
    id: 'venture-studio-kit',
    name: 'Venture Studio Launchpad',
    category: 'Partner Products',
    status: 'Partner Built',
    description:
      'Rapid MVP prototyping and product validation framework built with founding teams inside Spaak Labs Venture Studio.',
    audience: 'Founding Teams',
  },
  {
    id: 'one-shot-program',
    name: 'One-Shot Innovation Companion',
    category: 'AI Tools',
    status: 'Beta',
    description:
      'Guided innovation toolkit helping early founders take ideas from initial discovery to testable digital prototypes.',
    audience: 'Early Founders',
  },
  {
    id: 'enterprise-ai-kit',
    name: 'Enterprise AI Training Lab',
    category: 'Partner Products',
    status: 'Partner Built',
    description:
      'Interactive analytics and business intelligence sandboxes built for corporate cohorts in Spaak Trainings.',
    audience: 'Enterprise Teams',
  },
]
