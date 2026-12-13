import { ArrowRight } from 'lucide-react';
import type { NavigateFn } from '../types';

interface CTASectionProps {
  onNavigate: NavigateFn;
}

export default function CTASection({ onNavigate }: CTASectionProps) {
  return (
    <section className="bg-navy text-white py-16 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-lemon mb-4">
          Get Involved
        </span>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
          Be Part of a More Informed and Democratic India.
        </h2>
        <p className="text-gray-200 text-base sm:text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
          Whether you are a student seeking constitutional and leadership education or an
          institution looking to collaborate, connect with IPDS Academy.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            type="button"
            onClick={() =>
              onNavigate('contact', { enquiryType: 'Student / Learner Enquiry' })
            }
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-lemon text-navy-dark font-semibold hover:bg-lemon-hover transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            Become a Learner
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => onNavigate('partnerships')}
            className="w-full sm:w-auto px-7 py-3.5 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors cursor-pointer"
          >
            Partner With Us
          </button>
        </div>
      </div>
    </section>
  );
}
