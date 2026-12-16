export const CATEGORIES = [
  'Technology',
  'Productivity',
  'Design',
  'Lifestyle',
  'Business',
  'Tutorial',
]

function svgCover(bg1, bg2, accent, label) {
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' width='800' height='450' viewBox='0 0 800 450'>
    <defs>
      <linearGradient id='g' x1='0' y1='0' x2='1' y2='1'>
        <stop offset='0%' stop-color='${bg1}'/>
        <stop offset='100%' stop-color='${bg2}'/>
      </linearGradient>
    </defs>
    <rect width='800' height='450' fill='url(#g)'/>
    <circle cx='660' cy='90' r='140' fill='${accent}' opacity='0.22'/>
    <circle cx='160' cy='380' r='190' fill='${accent}' opacity='0.16'/>
    <path d='M0 320 Q 220 220 440 310 T 800 250 L 800 450 L 0 450 Z' fill='${accent}' opacity='0.25'/>
    <rect x='56' y='56' width='148' height='36' rx='18' fill='rgba(255,255,255,0.2)'/>
    <text x='130' y='79' text-anchor='middle' font-family='Inter,Arial,sans-serif' font-size='15' font-weight='600' fill='#ffffff'>${label}</text>
  </svg>`
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`
}

export function getCategoryCover(category) {
  switch (category) {
    case 'Productivity':
      return svgCover('#1F2937', '#4B5563', '#9CA3AF', 'Productivity')
    case 'Design':
      return svgCover('#EC4899', '#8B5CF6', '#F59E0B', 'Design')
    case 'Lifestyle':
      return svgCover('#10B981', '#047857', '#A7F3D0', 'Lifestyle')
    case 'Business':
      return svgCover('#0F172A', '#334155', '#38BDF8', 'Business')
    case 'Tutorial':
      return svgCover('#F97316', '#EA580C', '#FDE047', 'Tutorial')
    case 'Technology':
    default:
      return svgCover('#312E81', '#6D28D9', '#38BDF8', category || 'Technology')
  }
}

export const initialPosts = [
  {
    id: 1,
    title: 'The Future of Web Development',
    category: 'Technology',
    author: 'Alex Rivera',
    date: 'Nov 15, 2025',
    status: 'Published',
    image: svgCover('#1E1B4B', '#4338CA', '#60A5FA', 'Technology'),
    excerpt:
      'Explore the latest trends and technologies shaping how we build fast, resilient, and interactive web applications.',
    content:
      'The landscape of web development is constantly evolving, and 2025 is bringing transformative changes to how teams ship modern applications.\n\nModern Frameworks and Tools\nComponent-driven architectures with Vite and React give developers rapid feedback loops, cleaner state management, and predictable bundle sizes without heavy boilerplate.\n\nPerformance and User Experience\nWeb performance remains critical. Fast initial loads, semantic markup, and thoughtful routing make web apps feel instantaneous across desktop and mobile.\n\nConclusion\nStaying curious and focusing on solid fundamentals empowers engineers to build reliable products that delight users.',
  },
  {
    id: 2,
    title: 'Mastering Productivity',
    category: 'Productivity',
    author: 'Sarah Chen',
    date: 'Nov 12, 2025',
    status: 'Published',
    image: svgCover('#111827', '#374151', '#D1D5DB', 'Productivity'),
    excerpt:
      'Discover practical strategies and daily focus habits to stay organized, eliminate distractions, and ship meaningful work.',
    content:
      'High-output engineering is rarely about working longer hours; it is about protecting deep-focus blocks and reducing context switching.\n\nTime-Blocking Deep Work\nReserving the first 90 minutes of each morning for high-priority creative tasks doubles weekly progress.\n\nConsistent Review Loops\nA 10-minute Friday retrospective keeps priorities clear for the week ahead.',
  },
  {
    id: 3,
    title: 'Design Principles That Matter',
    category: 'Design',
    author: 'Maya Lin',
    date: 'Nov 10, 2025',
    status: 'Published',
    image: svgCover('#DB2777', '#7C3AED', '#FBBF24', 'Design'),
    excerpt:
      'The foundational UI/UX principles every creator should master to craft calm, intuitive, and accessible interfaces.',
    content:
      'Great product design feels effortless because visual hierarchy, whitespace, and typography guide the user naturally.\n\nHierarchy and Contrast\nPairing clear heading scales with restrained body colors helps readers scan complex forms in seconds.\n\nConsistency Over Decoration\nConsistent border radii, predictable spacing scales, and clear interactive feedback build lasting user trust.',
  },
  {
    id: 4,
    title: 'Building Scalable Applications',
    category: 'Technology',
    author: 'Daniel Kim',
    date: 'Nov 08, 2025',
    status: 'Draft',
    image: svgCover('#0F172A', '#1D4ED8', '#38BDF8', 'Technology'),
    excerpt:
      'Architectural patterns for organizing React routes, shared context state, and reusable UI components cleanly.',
    content:
      'Maintainable React applications separate presentation components from domain state and routing configuration.\n\nClear Boundaries\nKeeping layouts, pages, and data contexts in dedicated modules makes adding new routes trivial as your product grows.',
  },
  {
    id: 5,
    title: 'Color Theory In Digital Design',
    category: 'Design',
    author: 'Maya Lin',
    date: 'Nov 04, 2025',
    status: 'Published',
    image: svgCover('#9333EA', '#EC4899', '#34D399', 'Design'),
    excerpt:
      'Understanding how accent gradients, neutral surfaces, and readable contrast shape user perception in digital apps.',
    content:
      'Color sets emotional tone before a user reads a single sentence. Using a disciplined neutral base with one signature accent keeps interfaces crisp and scannable.',
  },
  {
    id: 6,
    title: 'Modern React Architecture',
    category: 'Tutorial',
    author: 'Alex Rivera',
    date: 'Nov 01, 2025',
    status: 'Published',
    image: svgCover('#EA580C', '#D97706', '#FEF08A', 'Tutorial'),
    excerpt:
      'Step-by-step guide to wiring react-router-dom nested routes, shared admin sidebars, and persistent localStorage state.',
    content:
      'Using createBrowserRouter with nested layout routes allows public pages and admin screens to share clean navigation without duplicating markup.',
  },
]
