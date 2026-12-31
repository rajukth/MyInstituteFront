import { institute } from '../config/institute.js'
import { assetUrl } from '../utils/assets.js'

const paragraph =
  'MCSE boot camps have its supporters and its detractors. Some people do not understand why you should have to spend money on boot camp when you can get the MCSE study materials yourself at a fraction of the camp price. However, who has the willpower to actually sit through a self-imposed MCSE training.'

const quote =
  'Education is the most powerful tool you can use to change your future — and practical skills turn that tool into opportunity.'

const webCareerContent = [
  'Web development is one of the most accessible entry points into the technology industry. With only a computer and an internet connection, you can start learning HTML, CSS, and JavaScript and begin building real projects within weeks.',
  `At ${institute.name}, our web development course focuses on practical work. Students build responsive pages, learn how websites are structured, and understand how to turn a design into a working site step by step.`,
  'These skills open doors to freelancing, internships, and full-time roles. Just as importantly, they build problem-solving habits and confidence that help students in any future career.',
]

const computerSkillsContent = [
  'Computers are part of everyday study and work, yet many students never learn the basics properly. Knowing how to type efficiently, organise files, and use common office tools saves time and reduces stress.',
  'Students should learn typing and keyboard shortcuts, file and folder management, word processing, spreadsheets, presentations, and safe internet practices. These core skills support every subject and every job.',
  'Our computer basics classes give students plenty of hands-on practice so they can use these tools confidently for school projects and daily life.',
]

const projectsContent = [
  'Reading about programming or design is useful, but real understanding comes from doing. Building a small website, designing a poster, or creating a presentation forces you to apply what you have learned.',
  'Projects reveal gaps in your knowledge in a way that notes and exams cannot. When something does not work, you learn to debug, research, and try again — exactly what employers value.',
  'That is why our courses include regular hands-on assignments. Students leave with completed work they can show as part of a portfolio.',
]

export const blogs = [
  {
    id: 1,
    slug: 'why-learning-web-development-is-a-smart-career-choice',
    title: 'Why Learning Web Development Is a Smart Career Choice',
    excerpt:
      'Discover how web development skills open doors to freelancing, internships, and full-time tech careers — even if you are starting from scratch.',
    content: webCareerContent,
    quote,
    cover: assetUrl('img/blog/single_blog_1.png'),
    date: '2026-01-15',
    dateBadge: { day: '15', month: 'Jan' },
    categories: ['Career', 'Web Development'],
    tags: ['Technology', 'Career', 'Web Development', 'Learning', 'Jobs'],
    author: { name: institute.teamName, avatar: assetUrl('img/blog/author.png') },
    commentCount: 3,
    likes: 42,
    comments: [
      {
        id: 1,
        name: 'Emilly Blunt',
        avatar: assetUrl('img/comment/comment_1.png'),
        date: 'December 4, 2025 at 3:12 pm',
        text: 'Multiply sea night grass fourth day sea lesser rule open subdue female fill which them blessed, give fill lesser bearing multiply sea night grass.',
      },
      {
        id: 2,
        name: 'Elsie Cunningham',
        avatar: assetUrl('img/comment/comment_2.png'),
        date: 'December 4, 2025 at 4:20 pm',
        text: 'Multiply sea night grass fourth day sea lesser rule open subdue female fill which them blessed, give fill lesser bearing multiply sea night grass.',
      },
      {
        id: 3,
        name: 'Maria Luna',
        avatar: assetUrl('img/comment/comment_3.png'),
        date: 'December 4, 2025 at 5:05 pm',
        text: 'Multiply sea night grass fourth day sea lesser rule open subdue female fill which them blessed, give fill lesser bearing multiply sea night grass.',
      },
    ],
  },
  {
    id: 2,
    slug: '5-essential-computer-skills-every-student-should-learn',
    title: '5 Essential Computer Skills Every Student Should Learn',
    excerpt:
      'From typing and file management to spreadsheets and online safety, these core skills help students succeed in school and beyond.',
    content: computerSkillsContent,
    quote,
    cover: assetUrl('img/blog/single_blog_2.png'),
    date: '2026-01-15',
    dateBadge: { day: '15', month: 'Jan' },
    categories: ['Computer Skills', 'Students'],
    tags: ['Computer Basics', 'Students', 'Technology'],
    author: { name: institute.teamName, avatar: assetUrl('img/blog/author.png') },
    commentCount: 2,
    likes: 31,
    comments: [
      {
        id: 1,
        name: 'Emilly Blunt',
        avatar: assetUrl('img/comment/comment_1.png'),
        date: 'December 6, 2025 at 10:12 am',
        text: 'Multiply sea night grass fourth day sea lesser rule open subdue female fill which them blessed.',
      },
      {
        id: 2,
        name: 'Elsie Cunningham',
        avatar: assetUrl('img/comment/comment_2.png'),
        date: 'December 7, 2025 at 1:20 pm',
        text: 'Multiply sea night grass fourth day sea lesser rule open subdue female fill which them blessed.',
      },
    ],
  },
  {
    id: 3,
    slug: 'how-hands-on-projects-make-it-learning-easier',
    title: 'How Hands-On Projects Make IT Learning Easier',
    excerpt:
      'Find out why building real projects is the fastest way to understand programming, design, and problem-solving concepts.',
    content: projectsContent,
    quote,
    cover: assetUrl('img/blog/single_blog_3.png'),
    date: '2026-01-12',
    dateBadge: { day: '12', month: 'Jan' },
    categories: ['Projects', 'Learning'],
    tags: ['Education', 'Learning', 'Projects'],
    author: { name: institute.teamName, avatar: assetUrl('img/blog/author.png') },
    commentCount: 0,
    likes: 18,
    comments: [],
  },
  {
    id: 4,
    slug: 'design-trends-for-modern-campuses',
    title: 'Design trends for modern campuses',
    excerpt:
      'Simple, clean, and user-friendly design is shaping modern classrooms. Here is how good campus design supports better learning.',
    content: [paragraph, paragraph, paragraph],
    quote,
    cover: assetUrl('img/blog/single_blog_4.png'),
    date: '2026-01-10',
    dateBadge: { day: '10', month: 'Jan' },
    categories: ['Design', 'Campus'],
    tags: ['Design', 'UI', 'Architecture'],
    author: { name: institute.teamName, avatar: assetUrl('img/blog/author.png') },
    commentCount: 0,
    likes: 22,
    comments: [],
  },
  {
    id: 5,
    slug: 'building-a-career-in-technology',
    title: 'Building a career in technology',
    excerpt:
      'Technology offers many career paths, from development and design to support and data. Learn how to choose a direction and start building skills.',
    content: [paragraph, paragraph, paragraph],
    quote,
    cover: assetUrl('img/blog/single_blog_5.png'),
    date: '2026-01-08',
    dateBadge: { day: '08', month: 'Jan' },
    categories: ['Technology', 'Career'],
    tags: ['Career', 'Technology', 'Jobs'],
    author: { name: institute.teamName, avatar: assetUrl('img/blog/author.png') },
    commentCount: 0,
    likes: 25,
    comments: [],
  },
  {
    id: 6,
    slug: 'why-students-love-project-based-learning',
    title: 'Why students love project based learning',
    excerpt:
      'Projects give students a reason to learn and a way to measure progress. See why project-based learning works so well for IT subjects.',
    content: [paragraph, paragraph, paragraph],
    quote,
    cover: assetUrl('img/blog/single_blog_1.png'),
    date: '2026-01-05',
    dateBadge: { day: '05', month: 'Jan' },
    categories: ['Education', 'Technology'],
    tags: ['Learning', 'Projects', 'Education'],
    author: { name: institute.teamName, avatar: assetUrl('img/blog/author.png') },
    commentCount: 0,
    likes: 14,
    comments: [],
  },
  {
    id: 7,
    slug: 'getting-started-with-ux-research',
    title: 'Getting started with UX research',
    excerpt:
      'Good design starts with understanding users. These beginner-friendly UX research methods help students design with purpose.',
    content: [paragraph, paragraph, paragraph],
    quote,
    cover: assetUrl('img/blog/single_blog_2.png'),
    date: '2026-01-03',
    dateBadge: { day: '03', month: 'Jan' },
    categories: ['Design', 'Travel'],
    tags: ['UX', 'Design', 'Research'],
    author: { name: institute.teamName, avatar: assetUrl('img/blog/author.png') },
    commentCount: 0,
    likes: 9,
    comments: [],
  },
]

export default blogs
