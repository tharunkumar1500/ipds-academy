import { useState } from 'react';
import { BookOpen, CheckCircle2, ChevronRight, X } from 'lucide-react';
import CTASection from '../components/CTASection';
import SectionTitle from '../components/SectionTitle';
import { DEPARTMENTS } from '../data/academyData';
import type { Department, NavigateFn } from '../types';

interface AcademicsProps {
  onNavigate: NavigateFn;
}

export default function Academics({ onNavigate }: AcademicsProps) {
  const [selectedDept, setSelectedDept] = useState<Department | null>(null);

  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Proposed Academic Structure
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Academic Departments
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            IPDS Academy proposes eight specialised academic departments dedicated to
            constitutional law, democratic governance, public administration, and ethical
            leadership.
          </p>
        </div>
      </section>

      {/* Departments Grid */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Eight Proposed Departments"
            title="Curriculum & Subject Areas"
            subtitle="Select any department below to view its proposed curriculum modules and learning objectives."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {DEPARTMENTS.map((dept, index) => (
              <div
                key={dept.id}
                className="bg-white rounded-2xl p-7 border border-gray-200 shadow-xs hover:shadow-md transition-shadow flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full bg-gold-light text-navy">
                      Department {String(index + 1).padStart(2, '0')}
                    </span>
                    <BookOpen className="w-5 h-5 text-navy/70" />
                  </div>
                  <h3 className="text-xl font-bold text-navy mb-3">{dept.name}</h3>
                  <p className="text-sm text-gray-600 leading-relaxed mb-6">
                    <span className="font-semibold text-gray-800">Topics covered: </span>
                    {dept.topics}
                  </p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy hover:text-gold-dark transition-colors cursor-pointer"
                  >
                    View Curriculum
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      onNavigate('contact', { enquiryType: 'Student / Learner Enquiry' })
                    }
                    className="text-xs font-medium text-gray-500 hover:text-navy transition-colors cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Curriculum Modal */}
      {selectedDept && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="dept-modal-title"
        >
          <div className="bg-white rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto">
            <button
              type="button"
              onClick={() => setSelectedDept(null)}
              aria-label="Close curriculum modal"
              className="absolute top-4 right-4 p-2 rounded-lg text-gray-500 hover:bg-surface hover:text-navy transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-gold-light text-navy mb-3">
              Proposed Curriculum Overview
            </span>
            <h2 id="dept-modal-title" className="text-2xl font-bold text-navy mb-2 pr-8">
              {selectedDept.name}
            </h2>
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">{selectedDept.topics}</p>

            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy mb-3">
                  Learning Objectives
                </h3>
                <ul className="space-y-2.5">
                  {selectedDept.objectives.map((obj) => (
                    <li key={obj} className="flex items-start gap-2.5 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                      <span>{obj}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy mb-3">
                  Proposed Core Modules
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {selectedDept.modules.map((mod, idx) => (
                    <div
                      key={mod}
                      className="p-3.5 rounded-xl bg-surface border border-gray-200 text-sm text-gray-800 font-medium"
                    >
                      <span className="text-xs font-bold text-gold-dark block mb-1">
                        Module {idx + 1}
                      </span>
                      {mod}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-7 pt-5 border-t border-gray-100 flex flex-col sm:flex-row justify-end gap-3">
              <button
                type="button"
                onClick={() => setSelectedDept(null)}
                className="px-5 py-2.5 rounded-lg border border-gray-200 text-sm font-semibold text-gray-700 hover:bg-surface cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  setSelectedDept(null);
                  onNavigate('contact', { enquiryType: 'Student / Learner Enquiry' });
                }}
                className="px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-dark cursor-pointer"
              >
                Enquire About This Department
              </button>
            </div>
          </div>
        </div>
      )}

      <CTASection onNavigate={onNavigate} />
    </div>
  );
}
