import { capabilities } from '../shared/content.js'

// The acronym as the page's architecture. Each letter of GAME is a chapter.
// Capabilities are sorted under the letter they belong to (all ten appear once).
export const chapters = [
  {
    letter: 'G',
    word: 'Global',
    anchor: 'ch-global',
    short: 'International partnerships, student exchange and foreign languages.',
    line: 'Students meet the world before they graduate.',
    caps: ['International partnerships', 'Foreign languages'],
  },
  {
    letter: 'A',
    word: 'Academy',
    anchor: 'programs',
    short: 'Programs, curriculum, trained faculty and one learning platform.',
    line: 'Programs designed with employers, taught by trained faculty, run on one platform.',
    caps: ['Curriculum design', 'Faculty development', 'Blended learning', 'LMS', 'Accreditations'],
  },
  {
    letter: 'M',
    word: 'Management',
    anchor: 'ch-management',
    short: 'Industry in the classroom, internships and the commerce stream.',
    line: 'Industry is in the room from the first semester.',
    caps: ['Industry integration', 'Internships'],
  },
  {
    letter: 'E',
    word: 'Entrepreneurship',
    anchor: 'ch-entrepreneurship',
    short: 'Research, deep-tech computing and a career you plan early.',
    line: 'Build things, work on real problems, plan a career early.',
    caps: ['Funded research projects'],
  },
]

export const capByTitle = Object.fromEntries(capabilities.map((c) => [c.title, c]))

export const streamLetter = { commerce: 'M', computing: 'E' }
