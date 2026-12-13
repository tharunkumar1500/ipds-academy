import {
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  FileSearch,
  Landmark,
  Scale,
  ShieldCheck,
  Users,
  Vote,
} from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import WhatIsIpdsSection from '../components/WhatIsIpdsSection';
import { FOCUS_AREAS, NATIONAL_MISSION_PILLARS } from '../data/academyData';
import type { NavigateFn } from '../types';

interface HomeProps {
  onNavigate: NavigateFn;
}

const FOCUS_ICONS = [
  <Scale className="w-6 h-6 text-navy" key="scale" />,
  <Landmark className="w-6 h-6 text-navy" key="landmark" />,
  <Vote className="w-6 h-6 text-navy" key="vote" />,
  <Users className="w-6 h-6 text-navy" key="users" />,
  <Building2 className="w-6 h-6 text-navy" key="building" />,
  <FileSearch className="w-6 h-6 text-navy" key="search" />,
];

export default function Home({ onNavigate }: HomeProps) {
  return (
    <div>
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-navy via-navy to-navy-dark text-white overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#D5A43B_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-24 lg:py-28">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-lemon/30 text-lemon text-xs font-semibold uppercase tracking-wider mb-6">
                An Educational Trust • National Educational Initiative
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight tracking-tight mb-6">
                Empowering Citizens Through{' '}
                <span className="text-lemon">Political Education</span> and Democratic Leadership
              </h1>
              <p className="text-base sm:text-lg text-gray-200 leading-relaxed max-w-2xl mb-8">
                Building an informed, responsible and empowered society through constitutional
                education, democratic awareness, leadership development and public administration
                studies.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="px-7 py-3.5 rounded-lg bg-lemon text-navy-dark font-semibold hover:bg-lemon-hover transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  Explore Our Academy
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('programmes')}
                  className="px-7 py-3.5 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  Discover Our Programmes
                </button>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-white/10 backdrop-blur-xs border border-white/15 rounded-2xl p-6 sm:p-8 shadow-2xl">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-11 h-11 rounded-xl bg-gold/20 border border-gold/40 flex items-center justify-center">
                    <Compass className="w-6 h-6 text-gold" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-gold">
                      Project at a Glance
                    </p>
                    <h2 className="text-lg font-bold text-white">Proposed Institutional Scope</h2>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-2xl font-bold text-lemon">8</p>
                    <p className="text-xs text-gray-200 mt-1">Proposed Academic Departments</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-2xl font-bold text-lemon">8</p>
                    <p className="text-xs text-gray-200 mt-1">Educational Programmes</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-2xl font-bold text-lemon">3,50,000</p>
                    <p className="text-xs text-gray-200 mt-1">Proposed 5-Year Target Learners</p>
                  </div>
                  <div className="bg-white/5 rounded-xl p-4 border border-white/10">
                    <p className="text-2xl font-bold text-lemon">3 Tiers</p>
                    <p className="text-xs text-gray-200 mt-1">National, State & District Network</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate('initiatives')}
                  className="mt-5 w-full py-2.5 px-4 rounded-lg bg-white/10 hover:bg-white/15 text-sm font-medium text-white flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  View Our Proposed Initiatives
                  <ArrowRight className="w-4 h-4 text-gold" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* What Is IPDS Academy, Core Missions & Motto */}
      <WhatIsIpdsSection />

      {/* About IPDS Academy */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7">
              <SectionTitle
                eyebrow="About IPDS Academy"
                title="Making Constitutional & Democratic Knowledge Accessible"
                align="left"
              />
              <p className="text-gray-600 text-base sm:text-lg leading-relaxed mb-6">
                IPDS Academy is a proposed national educational initiative focused on promoting
                political education, constitutional awareness and democratic leadership across
                India. Its vision is to make knowledge of democracy, governance and constitutional
                values accessible to every section of society.
              </p>
              <button
                type="button"
                onClick={() => onNavigate('about')}
                className="inline-flex items-center gap-2 text-navy font-semibold hover:text-gold-dark transition-colors cursor-pointer"
              >
                Read more about our objectives and values
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            <div className="lg:col-span-5">
              <div className="bg-surface border border-gray-200 rounded-2xl p-7 sm:p-8">
                <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center mb-5">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-navy mb-3">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  To establish a nationally recognised institution that promotes constitutional
                  literacy, democratic understanding, responsible citizenship and ethical
                  leadership among the people of India.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Our Focus Areas */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Academic Scope"
            title="Our Focus Areas"
            subtitle="Six foundational pillars guiding our proposed curriculum, programmes, and policy research."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {FOCUS_AREAS.map((area, idx) => (
              <div
                key={area.title}
                className="bg-white rounded-2xl p-7 border border-gray-200/80 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-lemon-soft border border-gold/25 flex items-center justify-center mb-5">
                  {FOCUS_ICONS[idx]}
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{area.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{area.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('academics')}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-dark transition-colors cursor-pointer"
            >
              <BookOpen className="w-4 h-4 text-gold" />
              Explore Proposed Academic Departments
            </button>
          </div>
        </div>
      </section>

      {/* Our National Mission */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Nationwide Framework"
            title="Our National Mission"
            subtitle="A three-tier implementation model designed to reach learners from national institutions to district communities."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {NATIONAL_MISSION_PILLARS.map((pillar, index) => (
              <div
                key={pillar.level}
                className="rounded-2xl p-7 bg-surface border border-gray-200 relative overflow-hidden"
              >
                <span className="inline-block text-xs font-bold uppercase tracking-wider text-gold-dark bg-gold-light px-3 py-1 rounded-full mb-4">
                  Tier {index + 1}
                </span>
                <h3 className="text-lg font-bold text-navy mb-3">{pillar.level}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{pillar.description}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <button
              type="button"
              onClick={() => onNavigate('initiatives')}
              className="inline-flex items-center gap-2 text-navy font-semibold hover:text-gold-dark transition-colors cursor-pointer"
            >
              View our five-year development roadmap
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </section>

      {/* CTA */}
      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
