import { institute } from '../config/institute.js'

export const featureSection = {
  title: `Why Choose ${institute.name}`,
  text: 'We combine practical IT training with school-level tuition to help students build confidence, digital skills, and strong academic foundations.',
  ctaLabel: 'Read More',
  ctaTo: '/about',
}

export const features = [
  {
    icon: 'ti-layers',
    title: 'Career-Focused IT Courses',
    text: 'Learn web development, graphic design, office applications, and computer fundamentals through practical, hands-on projects.',
  },
  {
    icon: 'ti-new-window',
    title: 'Expert & Supportive Teachers',
    text: 'Our experienced instructors guide students with clear lessons, personal attention, and regular progress feedback.',
  },
  {
    icon: 'ti-light-bulb',
    title: 'Tuition for Grade 8–12',
    text: 'Small-batch tuition classes that strengthen concepts, improve exam results, and build study confidence.',
    iconClass: 'ti-light-bulb',
  },
]

export default features
