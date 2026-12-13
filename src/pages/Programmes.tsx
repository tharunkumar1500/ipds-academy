import { ArrowRight, CheckCircle2, Users } from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { PROGRAMMES } from '../data/academyData';
import type { NavigateFn } from '../types';

interface ProgrammesProps {
  onNavigate: NavigateFn;
}

export default function Programmes({ onNavigate }: ProgrammesProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Proposed Training & Outreach
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Educational Programmes and Training
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            IPDS Academy proposes educational programmes designed to develop constitutional
            awareness, democratic understanding and leadership skills among citizens.
          </p>
        </div>
      </section>

      {/* Programmes Grid */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Eight Proposed Programmes"
            title="Structured Learning for Citizens, Youth & Communities"
            subtitle="All listed programmes are proposed non-degree educational initiatives. Register your interest to receive updates as cohorts open."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PROGRAMMES.map((prog) => (
              <div
                key={prog.id}
                className="bg-white rounded-2xl p-7 border border-gray-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <span className="inline-block text-xs font-semibold text-gold-dark bg-gold-light px-3 py-1 rounded-full mb-3">
                    {prog.format}
                  </span>
                  <h3 className="text-xl font-bold text-navy mb-2.5">{prog.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-4">
                    {prog.description}
                  </p>

                  <div className="flex items-center gap-2 text-xs font-medium text-navy bg-surface px-3.5 py-2 rounded-lg mb-4">
                    <Users className="w-4 h-4 text-gold-dark shrink-0" />
                    <span>
                      <strong className="font-semibold">Target Audience:</strong> {prog.audience}
                    </span>
                  </div>

                  <ul className="space-y-2 mb-6">
                    {prog.objectives.map((obj) => (
                      <li key={obj} className="flex items-start gap-2 text-sm text-gray-700">
                        <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-gray-100">
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', { enquiryType: 'Programme Registration Interest' })
                    }
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-dark transition-colors cursor-pointer"
                  >
                    Register Interest
                    <ArrowRight className="w-4 h-4 text-gold" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
