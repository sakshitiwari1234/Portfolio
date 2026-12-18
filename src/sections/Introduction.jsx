import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { INTRO_DATA } from '../data/site';

export function Introduction() {
  return (
    <section id="introduction" className="section section-rule intro-band">
      <div className="container intro-band-grid">
        <Reveal className="intro-band-lead-col">
          <SectionLabel number={INTRO_DATA.sectionNumber} label="INTRODUCTION" />
          <p className="intro-band-lead">{INTRO_DATA.lead}</p>
        </Reveal>

        <Reveal delay={80} className="intro-band-copy-col">
          {INTRO_DATA.paragraphs.map((text, idx) => (
            <p key={idx} className="body-copy intro-band-paragraph">
              {text}
            </p>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
