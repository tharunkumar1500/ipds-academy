import { CalendarClock, Layers } from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { DEVELOPMENT_TIMELINE, INITIATIVE_LEVELS } from '../data/academyData';
import type { NavigateFn } from '../types';

interface InitiativesProps {
  onNavigate: NavigateFn;
}

export default function Initiatives({ onNavigate }: InitiativesProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Implementation Roadmap
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Building a Nationwide Educational Network
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            A phased national, state, and district implementation plan designed to establish
            academic excellence and community-level civic education across India.
          </p>
        </div>
      </section>

      {/* Implementation Levels */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Three-Tier Structure"
            title="Proposed Implementation Levels"
            subtitle="Coordinating institutional development from our proposed Chennai headquarters to state and district communities."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {INITIATIVE_LEVELS.map((item) => (
              <div
                key={item.level}
                className="bg-white rounded-2xl p-7 border border-gray-200 shadow-xs"
              >
                <div className="w-11 h-11 rounded-xl bg-gold-light text-navy flex items-center justify-center mb-5">
                  <Layers className="w-5 h-5" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">{item.level} Level</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.activities}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Five-Year Development Timeline */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Phased Growth"
            title="Proposed Five-Year Development Timeline"
            subtitle="A year-by-year roadmap for institutional establishment, expansion, and independent evaluation."
          />

          <div className="space-y-4">
            {DEVELOPMENT_TIMELINE.map((item, idx) => (
              <div
                key={item.year}
                className="flex flex-col sm:flex-row sm:items-center gap-4 bg-surface rounded-2xl p-6 border border-gray-200"
              >
                <div className="flex items-center gap-3 sm:w-44 shrink-0">
                  <div className="w-10 h-10 rounded-xl bg-navy text-gold flex items-center justify-center font-bold text-sm">
                    {idx + 1}
                  </div>
                  <div className="flex items-center gap-1.5">
                    <CalendarClock className="w-4 h-4 text-gold-dark" />
                    <span className="font-heading font-bold text-navy text-lg">{item.year}</span>
                  </div>
                </div>
                <p className="text-sm sm:text-base text-gray-700 leading-relaxed">{item.plan}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
