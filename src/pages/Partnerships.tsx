import { ArrowRight, Handshake } from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { PARTNERSHIP_OPPORTUNITIES } from '../data/academyData';
import type { NavigateFn } from '../types';

interface PartnershipsProps {
  onNavigate: NavigateFn;
}

export default function Partnerships({ onNavigate }: PartnershipsProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Collaborate With IPDS Academy
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Partner With Us to Strengthen Democratic Education
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
            We welcome educational institutions, research organisations, community groups, and
            suitable partners to collaborate on learning programmes, research, and community
            education across India.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() =>
                onNavigate('contact', {
                  enquiryType: 'Institutional / Academic Partnership',
                })
              }
              className="px-7 py-3.5 rounded-lg bg-lemon text-navy-dark font-semibold hover:bg-lemon-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
            >
              Become a Partner
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onNavigate('contact', {
                  enquiryType: 'Institutional / Academic Partnership',
                })
              }
              className="px-7 py-3.5 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors cursor-pointer"
            >
              Partnership Enquiry
            </button>
          </div>
        </div>
      </section>

      {/* Partnership Opportunities */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Collaboration Areas"
            title="Partnership Opportunities"
            subtitle="Explore meaningful ways to collaborate with IPDS Academy on civic literacy and leadership education."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PARTNERSHIP_OPPORTUNITIES.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-2xl p-7 border border-gray-200 shadow-xs flex flex-col justify-between"
              >
                <div>
                  <div className="w-11 h-11 rounded-xl bg-gold-light text-navy flex items-center justify-center mb-5">
                    <Handshake className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-2.5">{item.title}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    {item.description}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      enquiryType: 'Institutional / Academic Partnership',
                    })
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors cursor-pointer"
                >
                  Enquire About This Partnership
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
