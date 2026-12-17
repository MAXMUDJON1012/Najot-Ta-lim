import coverTechnology from '../assets/cover-technology.jpg'
import coverProductivity from '../assets/cover-productivity.jpg'
import coverDesign from '../assets/cover-design.jpg'

export const PUBLIC_CATEGORIES = ['All', 'Technology', 'Productivity', 'Design']

export const CATEGORIES = [
  'Technology',
  'Productivity',
  'Design',
  'Lifestyle',
  'Business',
  'Tutorial',
]

export function getCategoryCover(category) {
  switch (category) {
    case 'Productivity':
      return coverProductivity
    case 'Design':
      return coverDesign
    case 'Technology':
    default:
      return coverTechnology
  }
}

export const initialPosts = [
  {
    id: 1,
    title: 'The Future of Web Development',
    category: 'Technology',
    author: 'Alex Rivera',
    date: 'Nov 20, 2025',
    status: 'Published',
    image: coverTechnology,
    excerpt:
      'Exploring the latest trends and technologies shaping the future of web development in 2024.',
    content:
      'The landscape of web development is constantly evolving, and modern tooling is bringing transformative changes to how teams ship interactive applications.\n\nModern Frameworks and Tools\nComponent-driven architectures with Vite and React give developers rapid feedback loops, cleaner state management, and predictable bundle sizes.\n\nPerformance and User Experience\nWeb performance remains critical. Fast initial loads, semantic markup, and thoughtful routing make web apps feel instantaneous across desktop and mobile.\n\nConclusion\nStaying curious and focusing on solid fundamentals empowers engineers to build reliable products that delight users.',
  },
  {
    id: 2,
    title: 'Mastering Productivity',
    category: 'Productivity',
    author: 'Sarah Chen',
    date: 'Nov 18, 2025',
    status: 'Published',
    image: coverProductivity,
    excerpt:
      'Proven strategies and tools to boost your productivity and achieve your goals faster.',
    content:
      'High-output work is rarely about working longer hours; it is about protecting deep-focus blocks and eliminating unnecessary context switching.\n\nTime-Blocking Deep Work\nReserving the first 90 minutes of each morning for high-priority creative tasks doubles weekly progress.\n\nConsistent Review Loops\nA 10-minute weekly retrospective keeps priorities clear and achievable.',
  },
  {
    id: 3,
    title: 'Design Principles That Matter',
    category: 'Design',
    author: 'Maya Lin',
    date: 'Nov 15, 2025',
    status: 'Published',
    image: coverDesign,
    excerpt:
      'Essential design principles every creator should know to build stunning user experiences.',
    content:
      'Great product design feels effortless because visual hierarchy, whitespace, and typography guide the user naturally.\n\nHierarchy and Contrast\nPairing clear heading scales with restrained neutral colors helps readers scan complex pages in seconds.\n\nConsistency Over Decoration\nConsistent border radii, predictable spacing scales, and clear interactive feedback build lasting user trust.',
  },
  {
    id: 4,
    title: 'Building Scalable Applications',
    category: 'Technology',
    author: 'Daniel Kim',
    date: 'Nov 12, 2025',
    status: 'Draft',
    image: coverTechnology,
    excerpt:
      'Learn how to architect and build applications that can scale to millions of users.',
    content:
      'Maintainable React applications separate presentation components from domain state and routing configuration.\n\nClear Boundaries\nKeeping layouts, pages, and data contexts in dedicated modules makes adding new routes seamless as your product grows.',
  },
  {
    id: 5,
    title: 'The Art of Remote Work',
    category: 'Productivity',
    author: 'Liam Brooks',
    date: 'Nov 10, 2025',
    status: 'Published',
    image: coverProductivity,
    excerpt:
      'Tips and best practices for thriving in a remote work environment.',
    content:
      'Remote teams thrive on asynchronous clarity, dedicated workspaces, and intentional communication rituals.\n\nStructured Written Updates\nDocumenting decisions clearly reduces unnecessary meetings and keeps distributed teammates aligned across time zones.',
  },
  {
    id: 6,
    title: 'Color Theory in Digital Design',
    category: 'Design',
    author: 'Maya Lin',
    date: 'Nov 8, 2025',
    status: 'Published',
    image: coverDesign,
    excerpt:
      'Understanding how color affects user perception and behavior in digital products.',
    content:
      'Color sets emotional tone before a user reads a single sentence. Using a disciplined neutral base with one signature accent keeps interfaces crisp, calm, and readable.',
  },
]
