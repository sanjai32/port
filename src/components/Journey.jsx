import { journey } from '../data/portfolioData'
import Reveal from './Reveal'
import Section from './Section'
import StepList from './StepList'

export default function Journey() {
  return (
    <Section id="journey" title="Engineering journey" intro="How my work has developed, in order.">
      <Reveal>
        <StepList steps={journey} className="sm:grid-cols-2" />
      </Reveal>
    </Section>
  )
}
