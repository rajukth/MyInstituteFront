import { institute } from '../config/institute.js'
import { assetUrl } from '../utils/assets.js'

export const learningSections = {
  home: {
    eyebrow: 'About us',
    title: 'Learning That Builds Real Skills',
    text: `At ${institute.name}, we believe learning should be practical, supportive, and relevant. Our IT courses and Grade 8–12 tuition classes help students develop technical skills, academic strength, and confidence for the future.`,
    bullets: [
      {
        icon: 'ti-pencil-alt',
        text: 'Hands-on IT training with real projects and practical exercises',
      },
      {
        icon: 'ti-ruler-pencil',
        text: 'Personal attention and regular guidance for every student',
      },
    ],
    image: assetUrl('img/learning_img.png'),
    imageAlt: 'Learning that builds real skills',
    ctaLabel: 'Read More',
    ctaTo: '/about',
  },
  about: {
    eyebrow: 'About us',
    title: 'Learning That Builds Real Skills',
    text: `At ${institute.name}, we believe learning should be practical, supportive, and relevant. Our IT courses and Grade 8–12 tuition classes help students develop technical skills, academic strength, and confidence for the future.`,
    bullets: [
      {
        icon: 'ti-pencil-alt',
        text: 'Hands-on IT training with real projects and practical exercises',
      },
      {
        icon: 'ti-ruler-pencil',
        text: 'Personal attention and regular guidance for every student',
      },
    ],
    image: assetUrl('img/learning_img.png'),
    imageAlt: 'Learning that builds real skills',
    ctaLabel: 'Read More',
    ctaTo: '/courses',
  },
  advance: {
    eyebrow: 'Advance feature',
    title: 'A Smarter Way to Learn IT and Academics',
    text:
      'Our teaching combines classroom guidance with practical exercises and regular assessment, so students understand concepts clearly and apply them confidently.',
    cards: [
      {
        icon: 'ti-pencil-alt',
        title: 'Learn by Doing',
        text: 'Build confidence through live coding, design tasks, and real-world assignments that turn theory into practical skills.',
      },
      {
        icon: 'ti-stamp',
        title: 'Expert Mentorship',
        text: 'Get clear explanations, personal feedback, and regular progress checks from experienced instructors.',
      },
    ],
    image: assetUrl('img/advance_feature_img.png'),
    imageAlt: 'A smarter way to learn IT and academics',
    reverse: true,
    isAdvance: true,
  },
}

export default learningSections
