export const profile = {
  name: 'Kevin Sebastian Tukgali',
  tagline: 'Computer Science Student, Cybersecurity',
  location: 'Sydney, Australia',
  email: 'kevin.s.t2006@gmail.com',
  github: 'https://github.com/K3vio',
  githubHandle: 'K3vio',
  // Lives in public/. Replace that file to update the download.
  cv: '/Kevin_Resume_2026.pdf',
  // Also in public/.
  photo: '/kevin.jpg',
}

export const story = {
  paragraphs: [
    `Hi, I'm Kevin, a Computer Science undergrad at UNSW who originally wanted to
    pursue music but fell in love with the terminal instead. I grew up with
    instruments and computers in equal measure; gaming was a huge part of my
    childhood, and it's probably where the two interests first tangled together.`,
    `Now I'm specialising in Cybersecurity with a minor in Information Systems,
    picking apart systems the same way I used to pick apart chords. Experienced
    in collaborative, project-based environments through hackathons and personal
    builds, and always looking to learn through real world experience and feedback.`,
    `My long-term goal is to build creative, meaningful software. Music just
    happens to be where that obsession began.`,
  ],
  pullQuote: 'I have perfect pitch, which means I tend to notice small details. That habit carries into how I code: I fine-tune things until they feel right.',
}

export const identity = [
  { key: 'school', value: '"UNSW"', type: 'str' },
  { key: 'major', value: '"Computer Science"', type: 'str' },
  { key: 'specialisation', value: '"Cybersecurity"', type: 'str' },
  { key: 'minor', value: '"Information Systems"', type: 'str' },
  { key: 'graduates', value: '2027', type: 'num' },
  { key: 'based_in', value: '"Sydney, AU"', type: 'str' },
  { key: 'languages', value: '["en", "id", "zh"]', type: 'arr' },
  { key: 'perfect_pitch', value: 'true', type: 'bool' },
]

export const education = {
  degree: 'Bachelor of Computer Science (Cybersecurity), Minor in Information Systems',
  school: 'University of New South Wales',
  period: '2024-2027',
}

export const experiences = [
  {
    title: 'IBM x UNSW Industry Placement (CDEV3000)',
    period: '2027',
    points: [
      'AI for Everyone: Building a More Inclusive Digital Future. Selected to design AI solutions with IBM Australia that reduce bias and improve trust in AI systems.',
    ],
  },
  {
    title: 'Research Assistant, Misinformation Detection, UNSW CSE',
    period: '2026',
    points: [
      'Benchmarked 6+ misinformation detectors (TF-IDF/SBERT + LR, ARG, KPL, CF-FEND) on 5 datasets for a paper on detector reliability in fact-checker triage.',
      'Wrote Python pipelines for preprocessing, BM25 evidence retrieval (12.5k-claim LIAR-RAW), and multi-seed training and evaluation, run on a shared A6000 GPU server (Linux, SSH, tmux, CUDA).',
    ],
  },
  {
    title: 'Food Preparation, LifeGrain Kitchen',
    period: '2026',
    points: [
      'Worked 8-hour shifts prepping food for a multi-site kitchen group.',
      'Handled closing duties: cleaning, restocking and making sure the kitchen was ready for the next day.',
    ],
  },
  {
    title: 'Front and Back of House, Mamak’s Village UNSW',
    period: '2026',
    points: [
      'Worked front and back of house during peak lunch and dinner rushes at a busy campus restaurant.',
      'Served customers face to face, took orders and handled payments under time pressure.',
    ],
  },
  {
    title: 'ICON UNSW Outreach Subcommittee',
    period: '2026',
    points: ['Sourced and approached sponsors, and drafted outreach materials.'],
  },
  {
    title: 'Finalist, Lyra x ICON Hackathon',
    period: '2026',
    points: ['Built FlowCalAI, an AI calendar app on the Gemini API.'],
  },
  {
    title: 'Finalist, Atlassian Case Crack',
    period: '2025',
    points: ['Solved real-world business cases under competition.'],
  },
  {
    title: 'IT Intern, PT Citra Asri Buana (Authorised Suzuki Dealer)',
    period: '2023',
    points: [
      'Worked alongside the in-house IT team on day-to-day operations.',
      'Observed and assisted with troubleshooting staff hardware and software issues.',
      'Maintained and verified spare parts inventory records in a SQL-based system across 12 Suzuki car models.',
    ],
  },
]

export const projects = [
  {
    title: 'Nova, Self-Hosted AI Assistant',
    description:
      'A Telegram AI assistant for to-dos and scheduling in Docker, with SQLite and the Google Calendar API. Restricted to a single owner, with API tokens in a permission-locked .env, token-leaking request logs silenced, and an Uptime Kuma heartbeat for downtime alerts. The LLM layer is designed around swappable Claude/Gemini backends, least-privilege tools and prompt injection tests.',
  },
  {
    title: 'Homelab',
    description:
      'A ThinkPad T450s turned Ubuntu Server homelab running Nginx, Pi-hole (network-wide DNS ad blocking) and Uptime Kuma in Docker.',
  },
  {
    title: 'LLM Misinformation Detector (COMP6441)',
    description:
      'Compared GPT, Gemini, Claude Haiku and Llama at spotting false claims in the LIAR dataset, with an evaluation pipeline (F1, AUROC, precision, recall, confusion matrices) to compare reliability.',
    url: 'https://github.com/K3vio/LLM-Misinformation-Detector',
  },
]

export const skillGroups = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'C', 'JavaScript', 'Shell', 'SQL (MySQL, SQLite)', 'LaTeX'],
  },
  {
    title: 'Systems & Tools',
    skills: ['Linux', 'Docker', 'SSH', 'tmux', 'CUDA', 'Git/GitHub', 'VMs', 'React', 'REST APIs', 'Claude Code'],
  },
  {
    title: 'Security & Networking',
    skills: ['Splunk', 'Autopsy (digital forensics)', 'Cryptography', 'Wireshark', 'TCP/IP'],
  },
  {
    title: 'AI/ML',
    skills: ['PyTorch', 'Hugging Face Transformers', 'scikit-learn', 'sentence-transformers', 'pandas', 'BM25/IR', 'LLM APIs'],
  },
  {
    title: 'Other',
    skills: ['Music Theory', 'Music Practical', 'Perfect Pitch'],
  },
]

export const languages = [
  { name: 'English', level: 'Fluent / Native' },
  { name: 'Indonesian', level: 'Fluent / Native' },
  { name: 'Mandarin', level: 'Basic Conversational' },
]
