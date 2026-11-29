import { School, Clock, Award, GraduationCap, Plane, Briefcase } from 'lucide-react'
import { journey, series, partners } from '../../shared/content.js'
import { Question } from '../ui.jsx'

// Six stations on the route. Copy comes from the shared journey + series facts.
const stations = [
  {
    icon: School,
    title: 'Class XII',
    text: `You are studying for boards and deciding what comes next. ${series.format.eligibility} can all join.`,
  },
  {
    icon: Clock,
    title: 'A free four-hour course',
    text: journey[0].text,
    link: { href: '#four-hours', label: 'See what happens in the four hours' },
  },
  {
    icon: Award,
    title: 'Certificate and campus visit',
    text: `${journey[1].text} On campus you also tour the labs and career centre at ${partners.universities[0]}.`,
  },
  {
    icon: GraduationCap,
    title: 'Undergraduate at a partner university',
    text: journey[2].text,
    link: { href: '#programs', label: 'See the programs' },
  },
  {
    icon: Plane,
    title: 'Internships and global exposure',
    text: journey[3].text,
  },
  {
    icon: Briefcase,
    title: 'Career',
    text: journey[4].text,
  },
]

export default function Journey() {
  return (
    <section id="journey" className="v4-section v4-journey" aria-labelledby="journey-title">
      <div className="v4-wrap">
        <Question
          id="journey-title"
          intro="Six stops, from a Saturday in Class XII to a first job. The line you are following down this page is that route."
        >
          Where does the path lead?
        </Question>
        <ol className="v4-stations">
          <li className="v4-way-gutter" data-way aria-hidden="true" />
          {stations.map((s, i) => {
            const Icon = s.icon
            return (
              <li key={s.title} className={`v4-station v4-station--${i % 2 ? 'right' : 'left'}`} data-lit-scope>
                <span className="v4-station__node" data-way aria-hidden="true">
                  <Icon size={26} strokeWidth={2} />
                </span>
                <div className="v4-station__body">
                  <span className="v4-station__num" aria-hidden="true">{i + 1}</span>
                  <h3><span className="v4-sr">Stop {i + 1}: </span>{s.title}</h3>
                  <p>{s.text}</p>
                  {s.link && <a className="v4-textlink" href={s.link.href}>{s.link.label}</a>}
                </div>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
