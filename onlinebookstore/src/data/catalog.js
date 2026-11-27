export const quickCategories = [
  { id: 'all', label: 'All' },
  { id: 'novels', label: 'Novels' },
  { id: 'islamic', label: 'Islamic' },
  { id: 'history', label: 'History' },
  { id: 'self-help', label: 'Self-Help' },
  { id: 'children', label: 'Kids' },
  { id: 'poetry', label: 'Poetry' },
  { id: 'a-level', label: 'A Levels' },
  { id: 'acca', label: 'ACCA' },
  { id: 'css', label: 'CSS Books' },
  { id: 'medical', label: 'Medical Books' },
  { id: 'school', label: 'School Books' },
  { id: 'o-level', label: 'O Levels' },
  { id: 'entry-test', label: 'Entry Test' },
  { id: 'accounting', label: 'Accounting' },
  { id: 'dictionaries', label: 'Dictionaries' },
  { id: 'law', label: 'Law Books' },
  { id: 'university', label: 'University' },
  { id: 'best-sellers', label: 'Best Sellers' },
  { id: 'under-1000', label: 'Under Rs. 1000' },
]

export const categoryLabels = {
  all: 'All Books',
  'a-level': 'A Levels',
  acca: 'ACCA',
  accounting: 'Accounting and Finance Books',
  bba: 'BBA',
  children: 'Children Books',
  css: 'CSS Books',
  dictionaries: 'Dictionaries',
  'entry-test': 'Entry Test / Standardized Test',
  'best-sellers': 'Best Sellers',
  history: 'History',
  'home-jobs': 'Home Jobs',
  islamic: 'Islamic Books',
  'under-1000': 'Under Rs. 1000',
  'self-help': 'Self-Help',
  poetry: 'Poetry',
  law: 'Law Books',
  mba: 'MBA',
  mbbs: 'MBBS',
  medical: 'Medical Books',
  novels: 'Novels (Urdu Novels)',
  'o-level': 'O Levels',
  other: 'Other Categories',
  sale: 'Sale',
  school: 'School Books',
  university: 'University Books',
}

export const bookTags = new Map([
  ['Amar Bail', 'Best Seller'],
  ['Aab-e-Hayat', 'Best Seller'],
  ['Pakistan Affairs', 'Best Seller'],
  ['Matilda', 'New'],
  ["Charlotte's Web", 'New'],
])

const categoryAliases = new Map([
  ['all', 'all'],
  ['all-books', 'all'],
  ['a-level', 'a-level'],
  ['a-levels', 'a-level'],
  ['acca', 'acca'],
  ['accounting', 'accounting'],
  ['accounting-and-finance', 'accounting'],
  ['accounting-and-finance-books', 'accounting'],
  ['bba', 'bba'],
  ['children', 'children'],
  ['children-books', 'children'],
  ['css', 'css'],
  ['css-books', 'css'],
  ['dictionaries', 'dictionaries'],
  ['dictionary', 'dictionaries'],
  ['entry-test', 'entry-test'],
  ['entry-test-standardized-test', 'entry-test'],
  ['history', 'history'],
  ['home-jobs', 'home-jobs'],
  ['islamic', 'islamic'],
  ['kids', 'children'],
  ['law', 'law'],
  ['law-books', 'law'],
  ['mba', 'mba'],
  ['mbbs', 'mbbs'],
  ['medical', 'medical'],
  ['medical-books', 'medical'],
  ['mdcat', 'entry-test'],
  ['novel', 'novels'],
  ['novels', 'novels'],
  ['novels-urdu-novels', 'novels'],
  ['other', 'other'],
  ['other-categories', 'other'],
  ['o-level', 'o-level'],
  ['o-levels', 'o-level'],
  ['sale', 'sale'],
  ['school', 'school'],
  ['school-books', 'school'],
  ['self-help', 'self-help'],
  ['poetry', 'poetry'],
  ['best-sellers', 'best-sellers'],
  ['under-1000', 'under-1000'],
  ['university', 'university'],
  ['university-books', 'university'],
])

export function categorySlug(value) {
  return String(value)
    .trim()
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
}

export function resolveCategory(value) {
  const slug = categorySlug(value)
  const category = categoryAliases.get(slug) ?? slug
  return Object.hasOwn(categoryLabels, category) ? category : null
}

export function bookMatchesCategory(book, category) {
  if (category === 'all') return true
  if (category === 'best-sellers') return bookTags.get(book.title) === 'Best Seller'
  if (category === 'under-1000') return getDiscountedPrice(book) < 1000
  if (category === 'sale') return getDiscountPercent(book) > 0
  if (category === 'other') {
    const otherCategories = ['entry-test', 'home-jobs', 'law', 'mbbs']
    return [book.category, ...(book.categories ?? [])]
      .some(bookCategory => otherCategories.includes(resolveCategory(bookCategory)))
  }
  return [book.category, ...(book.categories ?? [])]
    .some(bookCategory => resolveCategory(bookCategory) === category)
}

export function normalizeSearch(value) {
  return String(value)
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '')
}

export function bookSlug(book) {
  const slugPart = value => String(value)
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
  return `${slugPart(book.title)}-${slugPart(book.author)}`
}

export function getDiscountedPrice(book) {
  return Number(book.price ?? book.oldPrice ?? 0)
}

export function getRegularPrice(book) {
  return Number(book.oldPrice ?? book.price ?? 0)
}

export function getDiscountPercent(book) {
  const regularPrice = getRegularPrice(book)
  return regularPrice > 0
    ? Math.max(0, Math.round((regularPrice - getDiscountedPrice(book)) / regularPrice * 100))
    : 0
}

export function formatPrice(price) {
  return `Rs. ${Number(price).toLocaleString('en-US')}`
}
