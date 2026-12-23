export type Photo = { src: string; alt: string; position?: string }

const alts = [
  'Students working on laptops in a computer classroom',
  'Students in school uniform sharing laptops in a classroom',
  'Students collaborating at their desks during a training session',
  'Secondary school students seated at desks with laptops',
  'A full classroom of students attending a session',
  'Three girls working together on a laptop',
  'Students and facilitators working on laptops around a table',
  'Students discussing around laptops in a bright classroom',
  'A classroom of students listening to a facilitator',
  'Two pupils in school uniform focused on a laptop',
  'Pupils sharing a laptop at their desk',
  'A student in a green uniform and cap working on a laptop',
  'Pupils gathered around a laptop with a teacher',
  'A facilitator guiding two students through a task on a laptop',
  'Pupils in pink uniforms working on a laptop',
  'Students in green uniforms seated in a large hall',
  'A facilitator walking among students in a large hall',
  'Rows of students with laptops in a large hall',
  'A facilitator holding a laptop while teaching students',
  'A facilitator explaining a topic with a laptop in hand',
  'An instructor teaching a classroom of students with laptops',
  'An instructor addressing a full classroom',
  'A presenter speaking to students seated with laptops',
  'Students at desks with laptops during a session',
  'A facilitator speaking with a participant in a classroom',
  'A trainer presenting to a room of attendees',
  'A speaker presenting a talk on artificial intelligence in communications and advertising',
  'A speaker addressing an audience at an event',
  'A speaker presenting at a seminar',
]

// Where the crop is anchored, by photo number. Lower second value = keeps more of the top.
const focus: Record<number, string> = {
  19: '50% 8%',
  20: '50% 8%',
  26: '50% 12%',
  28: '50% 12%',
  29: '50% 12%',
}

export const photos: Photo[] = alts.map((alt, i) => ({
  src: `/impact/impact-${String(i + 1).padStart(2, '0')}.jpeg`,
  alt,
  position: focus[i + 1] ?? '50% 50%',
}))

/** Pass file numbers (1 to 29) and get back indexes into `photos`. */
export const pick = (...numbers: number[]) => numbers.map((n) => n - 1)

export const facePhotos = pick(2, 3, 4, 6, 8, 10, 11, 12, 13, 14, 15)
export const isFace = (index: number) => facePhotos.includes(index)
export const enlargeFaces = false

export const hero = {
  lines: ['Educating Minds.', 'Empowering Innovators.', 'Shaping the Future.'],
  intro:
    'Our impact is measured by the knowledge we share, the opportunities we create, and the people we empower to build what comes next.',
  mosaic: pick(18, 5, 28, 17, 21),
}

export type Stat = {
  value: number
  label: string
  prefix?: string
  suffix?: string
}

export const stats: Stat[] = [
  { value: 12000, label: 'Free sessions', suffix: '+' },
  { value: 300000, label: 'Total attendees', suffix: '+' },
  { value: 135000, label: 'Scholarship value', prefix: '$', suffix: '+' },
  { value: 270000, label: 'Scholarships awarded', suffix: '+' },
]

export const pillars = [
  {
    number: '01',
    title: 'AI Education for All',
    body: 'Free AI sessions, webinars, seminars, conferences, and community learning.',
    highlight: '12,000+ free sessions reaching 300,000+ attendees.',
  },
  {
    number: '02',
    title: 'Scholarships and Access',
    body: 'Financial support and sponsored opportunities for people who want to develop future-ready skills.',
    highlight: '270,000+ scholarships awarded, valued at $135,000+.',
  },
  {
    number: '03',
    title: 'Education Through Partnerships',
    body: 'Working with NGOs, foundations, schools, and institutions to take AI education into underserved communities.',
  },
  {
    number: '04',
    title: 'Innovation and Entrepreneurship',
    body: 'Programmes like OSIP that help people turn knowledge and ideas into practical solutions.',
  },
  {
    number: '05',
    title: 'Corporate and Community Training',
    body: 'Bringing practical AI and innovation education to organisations, professionals, and communities.',
  },
]

export const chapterPhotos = {
  education: pick(7, 19, 20, 23, 22, 25),
  scholarships: pick(16, 24),
  partnerships: pick(9, 18, 17, 5, 21, 25),
  innovation: pick(27, 26),
  training: pick(29, 1),
}

export const osipUrl = 'https://osip.decisionspaak.com/'

export const closing = {
  lines: ['Knowledge shared.', 'Opportunities created.', 'People empowered.'],
  primary: { label: 'Explore our AI trainings', href: '/ai' },
  secondary: { label: 'Visit OSIP', href: osipUrl },
}

export const gallery = {
  title: 'From classrooms to conference halls',
  intro: 'A look at the sessions behind the numbers.',
}

/** Display order for the gallery. Kids' photos get the small tiles, so they are mixed in with the rest. */
export const galleryOrder = pick(
  19, 2, 3, 5, 4, 7, 6, 18, 8, 10, 9, 11, 16, 12, 22,
  13, 14, 23, 20, 15, 17, 24, 21, 25, 1, 26, 27, 28, 29,
)

/** The three photos that get the big tiles. Everything else without a visible face is medium. */
export const galleryLarge = pick(19, 18, 26)
