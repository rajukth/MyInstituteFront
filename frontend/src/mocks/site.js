import {assetUrl} from "../utils/assets.js";

export const site = {
  brand: {
    name: 'Etrain',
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
        { label: 'Single blog', to: '/blog/space-the-final-frontier' },
        { label: 'Elements', to: '/elements' },
      ],
    },
    { label: 'Contact', to: '/contact' },
  ],
  ctaLabel: 'Get a Quote',
  ctaTo: '/contact',
  footer: {
    description: [
      'But when shot real her. Chamber her one visite removal six sending himself boys scot exquisite existend an',
      'But when shot real her hamber her',
    ],
    newsletterTitle: 'Newsletter',
    newsletterText:
      'Stay updated with our latest trends Seed heaven so said place winged over given forth fruit.',
    socials: [
      { icon: 'ti-facebook', href: '#', label: 'Facebook' },
      { icon: 'ti-twitter-alt', href: '#', label: 'Twitter' },
      { icon: 'ti-instagram', href: '#', label: 'Instagram' },
      { icon: 'ti-skype', href: '#', label: 'Skype' },
    ],
    contact: [
      { label: 'Address', value: 'Hath of it fly signs bear be one blessed after' },
      { label: 'Phone', value: '+2 36 265 (8060)' },
      { label: 'Email', value: 'info@colorlib.com' },
    ],
    copyright: `Copyright © ${new Date().getFullYear()} All rights reserved`,
  },
  contactInfo: [
    {
      icon: 'ti-home',
      title: 'Buttonwood, California.',
      text: 'Rosemead, CA 91770',
    },
    {
      icon: 'ti-tablet',
      title: '00 (440) 9865 562',
      text: 'Mon to Fri 9am to 6pm',
    },
    {
      icon: 'ti-email',
      title: 'support@colorlib.com',
      text: 'Send us your query anytime!',
    },
  ],
}
