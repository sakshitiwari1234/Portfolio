import { useState } from 'react';
import { DetailModal } from '../components/DetailModal';
import { ProjectCard } from '../components/ProjectCard';
import { ProjectVisual } from '../components/ProjectVisuals';
import { Reveal } from '../components/Reveal';
import { SectionLabel } from '../components/SectionLabel';
import { PROJECTS, SELECTED_WORK_META } from '../data/projects';

export function SelectedWork() {
  const [selected, setSelected] = useState(null);

  const modalData = selected
    ? {
        eyebrow: `${selected.number} · ${selected.category}`,
        title: selected.title,
        subtitle: selected.summary,
        customVisual:
          selected.visualType === 'vision-real-eye' ||
          selected.visualType === 'fashion-vyra' ? (
            <ProjectVisual project={selected} compact />
          ) : null,
        image:
          selected.visualType !== 'vision-real-eye' &&
          selected.visualType !== 'fashion-vyra'
            ? selected.visual
            : null,
        gallery: selected.gallery || null,
        problem: selected.problem,
        contributionLead: selected.contributionLead,
        contribution: selected.contribution,
        workflow: selected.workflow,
        architecture: selected.architecture,
        dataset: selected.dataset,
        results: selected.results,
        challenges: selected.challenges,
        status: selected.status,
        note: selected.note,
        tags: selected.tech,
        link: selected.link,
      }
    : null;

  return (
    <section id="work" className="section section-rule work-section">
      <div className="container">
        <Reveal className="work-header">
          <span className="work-ghost-number" aria-hidden="true">
            {SELECTED_WORK_META.sectionNumber}
          </span>

          <div className="work-header-main">
            <SectionLabel
              number={SELECTED_WORK_META.sectionNumber}
              label="SELECTED WORK"
            />
            <h2 className="heading-section work-title">{SELECTED_WORK_META.heading}</h2>
            <p className="heading-sub work-subtitle">{SELECTED_WORK_META.subheading}</p>
          </div>
        </Reveal>

        <div className="work-editorial-flow">
          {PROJECTS.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              delay={idx * 65}
              onSelect={setSelected}
            />
          ))}
        </div>
      </div>

      <DetailModal modal={modalData} onClose={() => setSelected(null)} />
    </section>
  );
}
