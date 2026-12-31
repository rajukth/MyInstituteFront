/**
 * Single source of truth for the institute's identity, contact details and location.
 * Change the values here and they will update across the site.
 */
const name = 'Divine IT and Education'
const shortName = 'Divine IT'

export const institute = {
  name,
  shortName,
  teamName: `${shortName} Team`,
  tagline: 'Building Skills for a Digital Future',
  description: `${name} provides practical IT training and tuition classes for Grade 8–12, helping students build digital skills, academic strength, and confidence for the future.`,
  contact: {
    address: 'Arjundhare-6, Matamandir, Jhapa, Nepal',
    phone: '+977-9844662120',
    email: 'info@divineitandeducation.com.np',
  },
  location: {
    lat: 26.656652465478032,
    lng: 88.00068249755677,
    zoom: 20,
  },
}

export function formatPageTitle(title) {
  return title ? `${title} | ${institute.name}` : institute.name
}

export default institute
