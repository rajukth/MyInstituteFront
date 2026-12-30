/**
 * Shared data contracts used by the mock adapter and the future ASP.NET Core API.
 * These JSDoc typedefs document the response shapes consumed by stores/components.
 *
 * @typedef {Object} SiteSettings
 * @property {{ name: string, logo: string }} brand
 * @property {Array<{ label: string, to?: string, children?: Array<{ label: string, to: string }> }>} nav
 * @property {string} [ctaLabel]
 * @property {string} [ctaTo]
 * @property {{ description: string[], newsletterTitle: string, newsletterText: string, socials: Array<{ icon: string, href: string, label: string }>, contact: Array<{ label: string, value: string }>, copyright: string }} footer
 * @property {Array<{ icon: string, title: string, text: string }>} contactInfo
 *
 * @typedef {Object} Course
 * @property {number|string} id
 * @property {string} slug
 * @property {string} title
 * @property {string} category
 * @property {number} price
 * @property {string} description
 * @property {string} image
 * @property {string} [detailImage]
 * @property {{ name: string, avatar: string }} instructor
 * @property {number} rating
 * @property {number} reviewCount
 * @property {string} duration
 * @property {number} lessons
 * @property {string} schedule
 * @property {number} availableSeats
 * @property {string} objectives
 * @property {string} eligibility
 * @property {Array<{ title: string }>} outline
 * @property {Array<{ id: number, name: string, avatar: string, rating: number, comment: string }>} reviews
 *
 * @typedef {Object} Testimonial
 * @property {number} id
 * @property {string} quote
 * @property {string} studentName
 * @property {string} role
 * @property {string} image
 * @property {number} rating
 *
 * @typedef {Object} Stat
 * @property {string} label
 * @property {number} value
 *
 * @typedef {Object} Feature
 * @property {string} icon
 * @property {string} title
 * @property {string} text
 * @property {string} [iconClass]
 *
 * @typedef {Object} LearningSection
 * @property {string} eyebrow
 * @property {string} title
 * @property {string} text
 * @property {Array<{ icon: string, text: string }>} [bullets]
 * @property {Array<{ icon: string, title: string, text: string }>} [cards]
 * @property {string} image
 * @property {string} [imageAlt]
 * @property {string} [ctaLabel]
 * @property {string} [ctaTo]
 * @property {boolean} [reverse]
 * @property {boolean} [isAdvance]
 *
 * @typedef {Object} BlogPost
 * @property {number} id
 * @property {string} slug
 * @property {string} title
 * @property {string} excerpt
 * @property {string[]} content
 * @property {string} [quote]
 * @property {string} cover
 * @property {string} date
 * @property {{ day: string, month: string }} dateBadge
 * @property {string[]} categories
 * @property {string[]} tags
 * @property {{ name: string, avatar: string }} author
 * @property {number} commentCount
 * @property {number} likes
 * @property {Array<{ id: number, name: string, avatar: string, date: string, text: string }>} comments
 *
 * @typedef {Object} BlogSidebarData
 * @property {Array<{ name: string, count: number }>} categories
 * @property {Array<{ id: number, slug: string, title: string, image: string, date: string }>} recentPosts
 * @property {string[]} tags
 * @property {string[]} instagramImages
 *
 * @typedef {Object} Paginated
 * @property {Array<any>} items
 * @property {number} total
 * @property {number} page
 * @property {number} pageSize
 * @property {number} totalPages
 *
 * @typedef {Object} ContactPayload
 * @property {string} name
 * @property {string} email
 * @property {string} [number]
 * @property {string} subject
 * @property {string} message
 */

export {}
