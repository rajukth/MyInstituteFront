import { institute } from '../config/institute.js'
import { assetUrl } from '../utils/assets.js'

export const site = {
  brand: {
    name: institute.name,
    logo: assetUrl('img/logo.png'),
  },
  nav: [
    { label: 'Home', to: '/' },
    { label: 'About', to: '/about' },
    { label: 'Courses', to: '/courses' },
    { label: 'Blog', to: '/blog' },
    {
      label: 'Pages',
      children: [
        { label: 'Single blog', to: '/blog/why-learning-web-development-is-a-smart-career-choice' },
        { label: 'Elements', to: '/elements' },
      ],
    },
    { label: 'Contact', to: '/contact' },
  ],
  ctaLabel: 'Get a Quote',
  ctaTo: '/contact',
  footer: {
    description: [institute.tagline, institute.description],
    newsletterTitle: 'Newsletter',
    newsletterText: 'Subscribe for course updates, learning tips, and institute news.',
    socials: [
      { icon: 'ti-facebook', href: '#', label: 'Facebook' },
      { icon: 'ti-twitter-alt', href: '#', label: 'Twitter' },
      { icon: 'ti-instagram', href: '#', label: 'Instagram' },
      { icon: 'ti-skype', href: '#', label: 'Skype' },
    ],
    contact: [
      { label: 'Address', value: institute.contact.address },
      { label: 'Phone', value: institute.contact.phone },
      { label: 'Email', value: institute.contact.email },
    ],
    copyright: `Copyright © ${new Date().getFullYear()} ${institute.name}. All rights reserved`,
  },
  contactInfo: [
    {
      icon: 'ti-home',
      title: institute.contact.address,
      text: 'Visit our institute',
    },
    {
      icon: 'ti-tablet',
      title: institute.contact.phone,
      text: 'Call us for course details',
    },
    {
      icon: 'ti-email',
      title: institute.contact.email,
      text: 'Send us your query anytime!',
    },
  ],
}
