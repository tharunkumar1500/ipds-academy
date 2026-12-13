import { CheckCircle2, Target } from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { BENEFICIARY_TARGETS, EXPECTED_OUTCOMES } from '../data/academyData';
import type { NavigateFn } from '../types';

interface ImpactProps {
  onNavigate: NavigateFn;
}

export default function Impact({ onNavigate }: ImpactProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Proposed Five-Year Targets
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Creating a Positive Impact Across India
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            IPDS Academy aims to reach 3,50,000 learners over a proposed five-year period
            through inclusive civic education, leadership development, and regional-language
            learning.
          </p>
        </div>
      </section>

      {/* Beneficiary Targets Table */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Projected Reach"
            title="Proposed Five-Year Beneficiary Targets"
            subtitle="All figures below represent proposed five-year educational targets rather than completed achievements."
          />

          <div className="bg-white rounded-2xl border border-gray-200 shadow-xs overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-navy text-white">
                    <th className="py-4 px-6 text-sm font-semibold">Beneficiary Category</th>
                    <th className="py-4 px-6 text-sm font-semibold text-right">
                      Proposed Five-Year Target
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {BENEFICIARY_TARGETS.map((row) => (
                    <tr key={row.category} className="hover:bg-surface/60 transition-colors">
                      <td className="py-4 px-6 text-sm sm:text-base text-gray-800 font-medium">
                        {row.category}
                      </td>
                      <td className="py-4 px-6 text-sm sm:text-base text-navy font-bold text-right">
                        {row.target}
                      </td>
                    </tr>
                  ))}
                  <tr className="bg-gold-light/60 font-bold">
                    <td className="py-4 px-6 text-base text-navy flex items-center gap-2">
                      <Target className="w-5 h-5 text-gold-dark" />
                      Total Proposed Five-Year Target
                    </td>
                    <td className="py-4 px-6 text-lg text-navy text-right">3,50,000</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* Expected Outcomes */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Long-Term Outcomes"
            title="Expected Educational Outcomes"
            subtitle="Anticipated societal and academic benefits of the proposed five-year programme."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {EXPECTED_OUTCOMES.map((outcome) => (
              <div
                key={outcome}
                className="bg-surface rounded-xl p-5 border border-gray-200 flex items-start gap-3.5"
              >
                <CheckCircle2 className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                <p className="text-gray-700 font-medium text-sm sm:text-base">{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
