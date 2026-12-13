import { CheckCircle2, Compass, Eye, HeartHandshake } from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { CORE_OBJECTIVES, GUIDING_VALUES, LEADERSHIP_TEAM } from '../data/academyData';
import type { NavigateFn } from '../types';

interface AboutProps {
  onNavigate: NavigateFn;
}

export default function About({ onNavigate }: AboutProps) {
  return (
    <div>
      {/* Page Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Organisation Overview
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            About IPDS Academy
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            IPDS Academy aims to develop an educational platform that promotes political
            awareness, constitutional knowledge, democratic values and responsible citizenship.
          </p>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-surface rounded-2xl p-8 border border-gray-200">
              <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center mb-5">
                <Eye className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-navy mb-3">Our Vision</h2>
              <p className="text-gray-600 leading-relaxed">
                To create a society where every citizen understands their constitutional rights,
                responsibilities and democratic institutions.
              </p>
            </div>

            <div className="bg-surface rounded-2xl p-8 border border-gray-200">
              <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center mb-5">
                <Compass className="w-6 h-6" />
              </div>
              <h2 className="text-2xl font-bold text-navy mb-3">Our Mission</h2>
              <p className="text-gray-600 leading-relaxed">
                To make political and constitutional education accessible through structured
                educational programmes, professional training, research, digital learning and
                institutional partnerships.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Objectives */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Purpose & Mandate"
            title="Core Objectives"
            subtitle="Key educational goals guiding IPDS Academy's proposed programmes and outreach."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-5xl mx-auto">
            {CORE_OBJECTIVES.map((objective) => (
              <div
                key={objective}
                className="bg-white rounded-xl p-5 border border-gray-200 flex items-start gap-3.5 shadow-2xs"
              >
                <CheckCircle2 className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <p className="text-gray-700 font-medium text-sm sm:text-base">{objective}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Leadership"
            title="Founder & General Secretary"
            subtitle="Meet the leadership guiding IPDS Academy's mission of constitutional literacy and democratic empowerment."
          />

          <div className="space-y-8">
            {LEADERSHIP_TEAM.map((leader) => (
              <div
                key={leader.name}
                className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
                  <div className="lg:col-span-4 bg-surface/60 flex items-center justify-center p-6 sm:p-8 border-b lg:border-b-0 lg:border-r border-gray-200">
                    <div className="w-full max-w-[280px]">
                      <img
                        src={leader.image}
                        alt={`${leader.name} — ${leader.role}`}
                        className="w-full aspect-[4/5] object-cover object-top rounded-xl shadow-md border-2 border-gold/40 bg-white"
                      />
                    </div>
                  </div>

                  <div className="lg:col-span-8 p-7 sm:p-10 flex flex-col justify-center">
                    <span className="inline-block w-fit text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gold-light text-navy mb-3">
                      {leader.role}
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-navy mb-1">
                      {leader.name}
                    </h3>
                    <p className="text-sm font-medium text-gold-dark mb-5">
                      {leader.subtitle}
                    </p>
                    <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                      {leader.bio.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Guiding Values */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Institutional Ethos"
            title="Guiding Values"
            subtitle="Principles that shape our curriculum, research, and community engagement."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {GUIDING_VALUES.map((val) => (
              <div
                key={val.title}
                className="rounded-2xl p-7 bg-surface border border-gray-200 hover:border-gold transition-colors"
              >
                <div className="w-10 h-10 rounded-lg bg-gold-light text-navy flex items-center justify-center mb-4">
                  <HeartHandshake className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{val.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{val.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
