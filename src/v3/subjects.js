import { series } from '../shared/content.js'

// Board subjects a Class XII student already studies. Each course is tagged by
// matching these patterns against its `board` text in shared/content.js, so a
// course can belong to several subjects (e.g. Computer Vision: Maths, Physics, CS).
export const SUBJECTS = [
  { id: 'Mathematics', test: /math|matrices|probability|statistic|\bLPP\b/i },
  { id: 'Physics', test: /physics|^science\b/i },
  { id: 'Computer Science', test: /computer|technology|\bIP\b/i },
  { id: 'Economics', test: /econom/i },
  { id: 'Accountancy', test: /accountancy/i },
  { id: 'Business Studies', test: /business studies|entrepreneurship/i },
  { id: 'English', test: /english|essay/i },
]

export const STREAMS = series.streams.map((s) => ({ id: s.id, name: s.name, for: s.for }))

export const COURSES = series.streams.flatMap((s) =>
  s.courses.map((c, i) => ({
    ...c,
    key: `${s.id}-${i}`,
    stream: s.id,
    streamName: s.name,
    subjects: SUBJECTS.filter((x) => x.test.test(c.board)).map((x) => x.id),
  })),
)
