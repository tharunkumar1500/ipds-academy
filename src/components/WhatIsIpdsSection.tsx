import { Briefcase, CheckCircle2, GraduationCap, Landmark, Leaf } from 'lucide-react';
import SectionTitle from './SectionTitle';
import { FOUR_CORE_MISSIONS, WHAT_IS_IPDS } from '../data/academyData';

const MISSION_ICONS = [
  <GraduationCap className="w-6 h-6 text-navy" key="edu" />,
  <Briefcase className="w-6 h-6 text-navy" key="emp" />,
  <Leaf className="w-6 h-6 text-navy" key="env" />,
  <Landmark className="w-6 h-6 text-navy" key="pol" />,
];

export default function WhatIsIpdsSection() {
  return (
    <section className="py-16 sm:py-20 bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Intro */}
        <SectionTitle
          eyebrow="Our Identity"
          title={WHAT_IS_IPDS.heading}
          subtitle={WHAT_IS_IPDS.lead}
        />
        <p className="text-center text-gray-600 text-base sm:text-lg max-w-3xl mx-auto -mt-6 mb-14 leading-relaxed">
          {WHAT_IS_IPDS.body}
        </p>

        {/* Four Core Missions */}
        <div className="mb-14">
          <h3 className="text-xl sm:text-2xl font-bold text-navy text-center mb-8">
            Our Four Core Missions
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {FOUR_CORE_MISSIONS.map((mission, idx) => (
              <div
                key={mission.number}
                className="bg-surface rounded-2xl p-7 border border-gray-200 hover:border-gold transition-colors flex items-start gap-5"
              >
                <div className="w-12 h-12 rounded-xl bg-lemon-soft border border-gold/30 flex items-center justify-center shrink-0">
                  {MISSION_ICONS[idx]}
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                    Mission {mission.number}
                  </span>
                  <h4 className="text-lg font-bold text-navy mt-0.5 mb-2">{mission.title}</h4>
                  <p className="text-sm text-gray-600 leading-relaxed">{mission.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Our Motto */}
        <div className="bg-navy text-white rounded-3xl p-8 sm:p-12 shadow-lg relative overflow-hidden">
          <div className="relative z-10 max-w-4xl mx-auto text-center">
            <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3.5 py-1 rounded-full bg-white/10 text-lemon mb-4">
              Our Motto
            </span>
            <h3 className="text-xl sm:text-2xl md:text-3xl font-extrabold tracking-wide text-lemon mb-8">
              {WHAT_IS_IPDS.mottoTitle}
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-left mb-8">
              {WHAT_IS_IPDS.mottoPoints.map((point) => (
                <div
                  key={point}
                  className="flex items-start gap-3 bg-white/5 border border-white/10 rounded-xl p-4"
                >
                  <CheckCircle2 className="w-5 h-5 text-lemon shrink-0 mt-0.5" />
                  <span className="text-sm sm:text-base text-gray-100 font-medium">
                    {point}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-6 border-t border-white/15">
              <p className="text-sm sm:text-base text-gray-200">
                <span className="font-bold text-lemon">Our Vision: </span>
                {WHAT_IS_IPDS.visionLine}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
