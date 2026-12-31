import { assetUrl } from '../utils/assets.js'

export const elementsShowcase = {
  heading: 'Elements',
  sampleParagraphs: [
    'Everyday we wake up with a new challenge. Whether it is work, studies or simply life, the way we approach it defines the outcome. Learning is a continuous journey and every small step contributes to the bigger picture.',
    'It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout. The point of using Lorem Ipsum is that it has a more-or-less normal distribution of letters.',
  ],
  paragraphs: [
    'Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks such as Party Gaming and PlayTech left the United States.',
    'Over time, even the most sophisticated, memory packed computer can begin to run slow if we do not do something to prevent it. The reason why has less to do with how computers are made and how they age and more to do with the way we use them.',
  ],
  definitions: [
    {
      title: 'Definition 01',
      text: 'Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money through any US bank or payment system.',
    },
    {
      title: 'Definition 02',
      text: 'Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money through any US bank or payment system.',
    },
    {
      title: 'Definition 03',
      text: 'Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money through any US bank or payment system.',
    },
  ],
  blockquotes: [
    'Recently, the US Federal government banned online casinos from operating in America by making it illegal to transfer money to them through any US bank or payment system. As a result of this law, most of the popular online casino networks such as Party Gaming and PlayTech left the United States.',
  ],
  progressTable: Array.from({ length: 8 }, (_, index) => ({
    serial: String(index + 1).padStart(2, '0'),
    flag: assetUrl(`img/elements/f${index + 1}.jpg`),
    country: 'Canada',
    visits: 645032,
    percent: [80, 30, 55, 60, 40, 70, 30, 60][index],
    color: index + 1,
  })),
  gallery: [
    { image: assetUrl('img/elements/g1.jpg'), columnClass: 'col-md-4' },
    { image: assetUrl('img/elements/g2.jpg'), columnClass: 'col-md-4' },
    { image: assetUrl('img/elements/g3.jpg'), columnClass: 'col-md-4' },
    { image: assetUrl('img/elements/g4.jpg'), columnClass: 'col-md-6' },
    { image: assetUrl('img/elements/g5.jpg'), columnClass: 'col-md-6' },
    { image: assetUrl('img/elements/g6.jpg'), columnClass: 'col-md-4' },
    { image: assetUrl('img/elements/g7.jpg'), columnClass: 'col-md-4' },
    { image: assetUrl('img/elements/g8.jpg'), columnClass: 'col-md-4' },
  ],
  typographyHeadings: [
    'This is header 01',
    'This is header 02',
    'This is header 03',
    'This is header 04',
    'This is header 01',
    'This is header 01',
  ],
  unorderedList: [
    'Fta Keys',
    'For Women Only Your Computer Usage',
    'Facts Why Inkjet Printing Is Very Appealing',
    'Dealing With Technical Support 10 Useful Tips',
    'Make Myspace Your Best Designed Space',
    'Cleaning And Organizing Your Computer',
  ],
  orderedList: [
    'Fta Keys',
    'For Women Only Your Computer Usage',
    'Facts Why Inkjet Printing Is Very Appealing',
    'Dealing With Technical Support 10 Useful Tips',
    'Make Myspace Your Best Designed Space',
    'Cleaning And Organizing Your Computer',
  ],
  selectOptions: ['Option 1', 'Option 2', 'Option 3'],
  cityOptions: ['Dhaka', 'Dilli', 'Newyork', 'Islamabad'],
  countryOptions: ['Bangladesh', 'India', 'England', 'Srilanka'],
  languageOptions: ['English', 'Spanish', 'Arabic', 'Portuguise', 'Bengali'],
  switches: [
    { label: '01. Sample Switch', id: 'default-switch', wrapper: 'primary-switch', checked: false },
    { label: '02. Primary Color Switch', id: 'primary-switch', wrapper: 'primary-switch', checked: true },
    { label: '03. Confirm Color Switch', id: 'confirm-switch', wrapper: 'confirm-switch', checked: true },
  ],
  checkboxes: [
    { label: '01. Sample Checkbox', id: 'default-checkbox', wrapper: 'primary-checkbox', checked: false, disabled: false },
    { label: '02. Primary Color Checkbox', id: 'primary-checkbox', wrapper: 'primary-checkbox', checked: true, disabled: false },
    { label: '03. Confirm Color Checkbox', id: 'confirm-checkbox', wrapper: 'confirm-checkbox', checked: false, disabled: false },
    { label: '04. Disabled Checkbox', id: 'disabled-checkbox', wrapper: 'disabled-checkbox', checked: false, disabled: true },
    { label: '05. Disabled Checkbox active', id: 'disabled-checkbox-active', wrapper: 'disabled-checkbox', checked: true, disabled: true },
  ],
  radios: [
    { label: '01. Sample radio', id: 'default-radio', wrapper: 'primary-radio', checked: false, disabled: false },
    { label: '02. Primary Color radio', id: 'primary-radio', wrapper: 'primary-radio', checked: true, disabled: false },
    { label: '03. Confirm Color radio', id: 'confirm-radio', wrapper: 'confirm-radio', checked: false, disabled: false },
    { label: '04. Disabled radio', id: 'disabled-radio', wrapper: 'disabled-radio', checked: false, disabled: true },
    { label: '05. Disabled radio active', id: 'disabled-radio-active', wrapper: 'disabled-radio', checked: true, disabled: true },
  ],
}

export default elementsShowcase
