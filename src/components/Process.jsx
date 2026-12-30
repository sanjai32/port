import { process } from '../data/portfolioData'
import Reveal from './Reveal'
import Section from './Section'
import StepList from './StepList'

export default function Process() {
  return (
    <Section id="process" title="How I build" intro="The steps I follow on every project.">
      <Reveal>
        <StepList steps={process} />
      </Reveal>
    </Section>
  )
}
