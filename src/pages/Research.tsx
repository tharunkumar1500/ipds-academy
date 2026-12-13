import { BookMarked, FileText, Newspaper, SearchCheck } from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { RESEARCH_AREAS } from '../data/academyData';
import type { NavigateFn } from '../types';

interface ResearchProps {
  onNavigate: NavigateFn;
}

const PUBLICATION_STREAMS = [
  {
    icon: <FileText className="w-6 h-6 text-gold" />,
    title: 'Research Papers',
    description:
      'In-depth academic papers examining constitutional interpretation, parliamentary functioning, and public policy.',
  },
  {
    icon: <BookMarked className="w-6 h-6 text-gold" />,
    title: 'Publications & Reports',
    description:
      'Structured policy briefs, state legislative analyses, and governance evaluation reports.',
  },
  {
    icon: <Newspaper className="w-6 h-6 text-gold" />,
    title: 'Articles & Research Announcements',
    description:
      'Accessible commentaries on democratic institutions and updates on upcoming research initiatives.',
  },
];

export default function Research({ onNavigate }: ResearchProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Academic Inquiry
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Research and Policy Studies
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            IPDS Academy proposes to promote independent academic research into Indian
            democracy, governance, public administration and public policy.
          </p>
        </div>
      </section>

      {/* Research Areas */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Eight Research Focus Areas"
            title="Proposed Areas of Study"
            subtitle="Supporting evidence-based scholarship across national, state, and local governance."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {RESEARCH_AREAS.map((area) => (
              <div
                key={area.title}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs"
              >
                <div className="w-10 h-10 rounded-lg bg-navy/5 text-navy flex items-center justify-center mb-4">
                  <SearchCheck className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{area.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Publication Streams */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Knowledge Dissemination"
            title="Proposed Publications & Resources"
            subtitle="Outputs planned to support students, educators, policymakers, and citizens."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {PUBLICATION_STREAMS.map((stream) => (
              <div
                key={stream.title}
                className="rounded-2xl p-7 bg-navy text-white flex flex-col justify-between"
              >
                <div>
                  <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-5">
                    {stream.icon}
                  </div>
                  <h3 className="text-xl font-bold mb-3">{stream.title}</h3>
                  <p className="text-sm text-gray-200 leading-relaxed">{stream.description}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() =>
                onNavigate('contact', { enquiryType: 'Research Collaboration' })
              }
              className="px-6 py-3 rounded-lg bg-gold text-navy-dark text-sm font-semibold hover:bg-gold-dark transition-colors cursor-pointer"
            >
              Enquire About Research Collaborations
            </button>
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
