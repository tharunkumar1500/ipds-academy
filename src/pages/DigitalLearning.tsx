import {
  Award,
  BookOpenCheck,
  CheckCircle,
  Globe,
  Laptop,
  PlayCircle,
  Presentation,
  Video,
} from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { DIGITAL_FEATURES } from '../data/academyData';
import type { NavigateFn } from '../types';

interface DigitalLearningProps {
  onNavigate: NavigateFn;
}

const FEATURE_ICONS = [
  <Laptop className="w-6 h-6 text-navy" key="laptop" />,
  <PlayCircle className="w-6 h-6 text-navy" key="play" />,
  <Presentation className="w-6 h-6 text-navy" key="pres" />,
  <BookOpenCheck className="w-6 h-6 text-navy" key="book" />,
  <Globe className="w-6 h-6 text-navy" key="globe" />,
  <CheckCircle className="w-6 h-6 text-navy" key="check" />,
  <Video className="w-6 h-6 text-navy" key="video" />,
  <Award className="w-6 h-6 text-navy" key="award" />,
];

export default function DigitalLearning({ onNavigate }: DigitalLearningProps) {
  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Proposed Digital Platform
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Learn Anytime, Anywhere
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            The proposed digital learning platform aims to make political and constitutional
            education accessible to learners across India, including in regional Indian
            languages.
          </p>
        </div>
      </section>

      {/* Platform Features */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Digital Capabilities"
            title="Proposed E-Learning Features"
            subtitle="Designed to support self-paced study, live digital classrooms, and non-degree certification."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DIGITAL_FEATURES.map((feature, idx) => (
              <div
                key={feature.title}
                className="bg-white rounded-2xl p-6 border border-gray-200 shadow-xs hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 rounded-xl bg-gold-light flex items-center justify-center mb-4">
                  {FEATURE_ICONS[idx]}
                </div>
                <h3 className="text-lg font-bold text-navy mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            ))}
          </div>

          {/* Non-degree notice */}
          <div className="mt-12 bg-white border-l-4 border-gold rounded-r-2xl p-6 shadow-xs max-w-4xl mx-auto">
            <h3 className="text-base font-bold text-navy mb-1">
              Non-Degree Certification Note
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">
              Digital certificates are planned for completed non-degree courses and training
              programmes. IPDS Academy does not offer formal academic degrees.
            </p>
          </div>
        </div>
      </section>

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
