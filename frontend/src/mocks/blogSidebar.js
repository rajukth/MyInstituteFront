import { blogs } from './blogs'

export const blogSidebar = {
  categories: [
    { name: 'Travel', count: 3 },
    { name: 'Lifestyle', count: 3 },
    { name: 'Design', count: 2 },
    { name: 'Education', count: 2 },
    { name: 'Technology', count: 2 },
    { name: 'Career', count: 1 },
  ],
  recentPosts: blogs.slice(0, 4).map((post, index) => ({
    id: post.id,
    slug: post.slug,
    title: post.title,
    image: `/img/post/post_${index + 1}.png`,
    date: post.date,
  })),
  tags: ['Technology', 'Travel', 'Education', 'Design', 'Career', 'Learning', 'UX'],
  instagramImages: [
    '/img/post/post_5.png',
    '/img/post/post_6.png',
    '/img/post/post_7.png',
    '/img/post/post_8.png',
    '/img/post/post_9.png',
    '/img/post/post_10.png',
  ],
}

export default blogSidebar
