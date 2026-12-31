import { assetUrl } from '../utils/assets.js'

const objectives = `When you enter into any new area of science, you almost always find yourself with a baffling new language of technical terms to learn before you can converse with the experts. This is certainly true in astronomy both in terms of terms that refer to the cosmos and terms that describe the tools of the trade, the most prevalent being the telescope.`

const eligibility = `Lorem ipsum dolor sit amet, consectetur adipisicing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.`

const outline = [
  { title: 'Introduction Lesson' },
  { title: 'Basics of HTML' },
  { title: 'Getting Know about HTML' },
  { title: 'Tags and Attributes' },
  { title: 'Basics of CSS' },
  { title: 'Getting Familiar with CSS' },
  { title: 'Introduction to Bootstrap' },
  { title: 'Responsive Design' },
  { title: 'Canvas in HTML 5' },
]

const reviews = [
  {
    id: 1,
    name: 'Emilly Blunt',
    avatar: assetUrl('img/cource/cource_1.png'),
    rating: 4,
    comment: "Blessed made of meat doesn't lights doesn't was dominion and sea earth form",
  },
  {
    id: 2,
    name: 'Elsie Cunningham',
    avatar: assetUrl('img/cource/cource_2.png'),
    rating: 4,
    comment: "Blessed made of meat doesn't lights doesn't was dominion and sea earth form",
  },
  {
    id: 3,
    name: 'Maria Luna',
    avatar: assetUrl('img/cource/cource_3.png'),
    rating: 4,
    comment: "Blessed made of meat doesn't lights doesn't was dominion and sea earth form",
  },
]

const base = {
  detailImage: assetUrl('img/single_cource.png'),
  objectives,
  eligibility,
  outline,
  reviews,
}

export const courses = [
  {
    ...base,
    id: 1,
    slug: 'web-development',
    title: 'Web Development',
    category: 'Web Development',
    price: 130,
    description:
      'Build modern, responsive websites with HTML, CSS, JavaScript, and front-end frameworks through hands-on projects.',
    image: assetUrl('img/special_cource_1.png'),
    instructor: { name: 'Ramesh Adhikari', avatar: assetUrl('img/author/author_1.png') },
    rating: 4.5,
    reviewCount: 24,
    duration: '3 Months',
    lessons: 18,
    schedule: '2.00 pm to 4.00 pm',
    availableSeats: 15,
  },
  {
    ...base,
    id: 2,
    slug: 'graphic-design',
    title: 'Graphic Design',
    category: 'Graphic Design',
    price: 160,
    description:
      'Learn Photoshop, Illustrator, and Canva to create logos, posters, social media creatives, and complete brand identities.',
    image: assetUrl('img/special_cource_2.png'),
    instructor: { name: 'Sneha Koirala', avatar: assetUrl('img/author/author_2.png') },
    rating: 4.6,
    reviewCount: 18,
    duration: '2.5 Months',
    lessons: 15,
    schedule: '3.00 pm to 5.00 pm',
    availableSeats: 12,
  },
  {
    ...base,
    id: 3,
    slug: 'wordpress-development',
    title: 'WordPress Development',
    category: 'WordPress',
    price: 140,
    description:
      'Build and manage dynamic WordPress websites, including themes, plugins, and content management workflows.',
    image: assetUrl('img/special_cource_3.png'),
    instructor: { name: 'Dipesh Sharma', avatar: assetUrl('img/author/author_3.png') },
    rating: 4.4,
    reviewCount: 21,
    duration: '2 Months',
    lessons: 12,
    schedule: '1.00 pm to 3.00 pm',
    availableSeats: 20,
  },
  {
    ...base,
    id: 4,
    slug: 'business-strategy',
    title: 'Business Strategy',
    category: 'Business',
    price: 120,
    description:
      'Which whose darkness saying were life unto fish wherein all fish of together called',
    image: assetUrl('img/special_cource_1.png'),
    instructor: { name: 'George Mathews', avatar: assetUrl('img/author/author_1.png') },
    rating: 4.2,
    reviewCount: 11,
    duration: '6 Weeks',
    lessons: 10,
    schedule: '5.00 pm to 7.00 pm',
    availableSeats: 18,
  },
  {
    ...base,
    id: 5,
    slug: 'digital-marketing',
    title: 'Digital Marketing',
    category: 'Marketing',
    price: 150,
    description:
      'Which whose darkness saying were life unto fish wherein all fish of together called',
    image: assetUrl('img/special_cource_2.png'),
    instructor: { name: 'Sarah Parker', avatar: assetUrl('img/author/author_2.png') },
    rating: 4.5,
    reviewCount: 32,
    duration: '3 Months',
    lessons: 20,
    schedule: '11.00 am to 1.00 pm',
    availableSeats: 10,
  },
  {
    ...base,
    id: 6,
    slug: 'data-science',
    title: 'Data Science',
    category: 'Technology',
    price: 180,
    description:
      'Which whose darkness saying were life unto fish wherein all fish of together called',
    image: assetUrl('img/special_cource_3.png'),
    instructor: { name: 'Daniel Lee', avatar: assetUrl('img/author/author_3.png') },
    rating: 4.7,
    reviewCount: 40,
    duration: '4 Months',
    lessons: 24,
    schedule: '6.00 pm to 8.00 pm',
    availableSeats: 8,
  },
]

export default courses
