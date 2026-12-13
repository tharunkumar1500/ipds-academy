import {
  ArrowRight,
  Award,
  BadgeCheck,
  BookOpen,
  Briefcase,
  Building2,
  CheckCircle2,
  ClipboardCheck,
  Code2,
  GraduationCap,
  ShieldCheck,
  TrendingUp,
  Users,
} from 'lucide-react';
import SectionTitle from '../components/SectionTitle';
import {
  COMPETITIVE_EXAMS_LIST,
  SKILL_ELIGIBILITY_CRITERIA,
  SKILL_INDUSTRIES,
  SKILL_QUALIFICATIONS,
  SKILL_WHO_CAN_APPROACH,
  SKILL_ZERO_FEES,
} from '../data/academyData';
import type { NavigateFn } from '../types';

interface SkillDevelopmentProps {
  onNavigate: NavigateFn;
}

export default function SkillDevelopment({ onNavigate }: SkillDevelopmentProps) {
  return (
    <div>
      {/* Hero Banner */}
      <section className="relative bg-gradient-to-br from-navy via-navy to-navy-dark text-white py-16 sm:py-22 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#FDE047_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/10 border border-lemon/30 text-lemon text-xs font-semibold uppercase tracking-wider mb-5">
            A Great Opportunity for Job Seekers!
          </span>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold leading-tight mb-4 max-w-4xl">
            IPDS Skill Development and Career Academy
          </h1>
          <p className="text-lg sm:text-xl font-semibold text-lemon mb-6">
            From Education to Employment – Our Employment Coordination Services Are 100% Free!
          </p>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed mb-8">
            Our primary objective is to help educated young men and women from both rural and
            urban areas access suitable employment opportunities across Tamil Nadu and various
            parts of India, based on their educational qualifications and eligibility.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button
              type="button"
              onClick={() =>
                onNavigate('contact', { enquiryType: 'Skill Development & Career Enquiry' })
              }
              className="px-7 py-3.5 rounded-lg bg-lemon text-navy-dark font-semibold hover:bg-lemon-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              Share Your Qualifications
              <ArrowRight className="w-4 h-4" />
            </button>
            <a
              href="#training-and-coaching"
              className="px-7 py-3.5 rounded-lg border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors inline-flex items-center justify-center"
            >
              IT Training & Competitive Exams
            </a>
          </div>
        </div>
      </section>

      {/* Our Main Objective */}
      <section className="py-14 sm:py-16 bg-white border-b border-gray-100">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SectionTitle
            eyebrow="Our Main Objective"
            title="Equal Access for Rural and Urban Youth"
          />
          <div className="space-y-4 text-gray-600 text-base sm:text-lg leading-relaxed max-w-3xl mx-auto -mt-4">
            <p>
              IPDS Skill Development and Career Academy provides employment guidance and
              coordination services to connect job seekers with suitable companies across Tamil
              Nadu and various parts of India, based on their educational qualifications and
              eligibility.
            </p>
            <p className="font-medium text-navy">
              Our mission is to ensure that rural youth have equal access to employment
              opportunities, just like their urban counterparts.
            </p>
          </div>
        </div>
      </section>

      {/* 1. Who Can Apply & 2. Employment Opportunities */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* 1. Who Can Apply */}
            <div className="lg:col-span-5 bg-white rounded-2xl p-7 sm:p-8 border border-gray-200 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-lemon-soft border border-gold/25 flex items-center justify-center mb-5">
                <GraduationCap className="w-6 h-6 text-navy" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                Section 1
              </span>
              <h2 className="text-2xl font-bold text-navy mt-1 mb-3">Who Can Apply?</h2>
              <p className="text-sm text-gray-600 mb-5">
                Both male and female candidates with the following educational qualifications are
                welcome to apply:
              </p>

              <ul className="space-y-3 mb-6">
                {SKILL_QUALIFICATIONS.map((qual) => (
                  <li
                    key={qual}
                    className="flex items-center gap-3 p-3 rounded-xl bg-surface border border-gray-100 text-sm font-semibold text-navy"
                  >
                    <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0" />
                    <span>{qual}</span>
                  </li>
                ))}
              </ul>

              <div className="p-4 rounded-xl bg-lemon-soft border border-gold/30 text-sm font-semibold text-navy">
                Freshers and candidates without prior work experience can also apply.
              </div>
            </div>

            {/* 2. Employment Opportunities Available */}
            <div className="lg:col-span-7 bg-white rounded-2xl p-7 sm:p-8 border border-gray-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-lemon-soft border border-gold/25 flex items-center justify-center mb-5">
                  <Building2 className="w-6 h-6 text-navy" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                  Section 2
                </span>
                <h2 className="text-2xl font-bold text-navy mt-1 mb-3">
                  Employment Opportunities Available
                </h2>
                <p className="text-sm text-gray-600 mb-5">
                  We coordinate employment opportunities with companies across various
                  industries, including:
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-6">
                  {SKILL_INDUSTRIES.map((industry) => (
                    <div
                      key={industry}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-surface border border-gray-100 text-sm text-gray-800 font-medium"
                    >
                      <Briefcase className="w-4 h-4 text-navy shrink-0 mt-0.5" />
                      <span>{industry}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="space-y-3">
                <p className="text-sm text-gray-700 font-medium">
                  Every month, we receive information about numerous job openings and recruitment
                  opportunities from various companies.
                </p>
                <div className="p-4 rounded-xl bg-navy/5 border-l-4 border-navy text-sm text-gray-700">
                  <strong className="text-navy">Note:</strong> Software / IT industry job
                  opportunities are not included in this free coordination service.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Eligibility & 4. 100% Free Feature */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* 3. Eligibility */}
            <div className="bg-surface rounded-2xl p-7 sm:p-8 border border-gray-200">
              <div className="w-12 h-12 rounded-xl bg-navy text-lemon flex items-center justify-center mb-5">
                <ClipboardCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                Section 3
              </span>
              <h2 className="text-2xl font-bold text-navy mt-1 mb-3">
                Employment Eligibility and Selection Process
              </h2>
              <p className="text-sm text-gray-600 mb-5 leading-relaxed">
                Candidates will be considered based on the recruitment requirements of the
                respective companies. The basic eligibility criteria may include:
              </p>

              <ul className="space-y-2.5 mb-6">
                {SKILL_ELIGIBILITY_CRITERIA.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <p className="text-sm font-medium text-navy bg-white p-4 rounded-xl border border-gray-200">
                We guide eligible candidates and help them participate in suitable company
                interviews and recruitment processes.
              </p>
            </div>

            {/* 4. 100% Free Feature */}
            <div className="bg-navy text-white rounded-2xl p-7 sm:p-8 shadow-lg">
              <div className="w-12 h-12 rounded-xl bg-white/10 text-lemon flex items-center justify-center mb-5">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-lemon">
                Section 4 • Our Special Feature
              </span>
              <h2 className="text-2xl font-bold mt-1 mb-2">
                100% Free Employment Service
              </h2>
              <p className="text-lemon font-semibold text-sm sm:text-base mb-4">
                No Fees. No Hidden Charges. Completely Free!
              </p>
              <p className="text-sm text-gray-200 mb-5 leading-relaxed">
                Candidates do not have to pay us anything for our employment coordination
                services.
              </p>

              <ul className="space-y-2.5 mb-6">
                {SKILL_ZERO_FEES.map((fee) => (
                  <li
                    key={fee}
                    className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-xl px-4 py-2.5 text-sm font-medium"
                  >
                    <BadgeCheck className="w-4 h-4 text-lemon shrink-0" />
                    <span>{fee}</span>
                  </li>
                ))}
              </ul>

              <p className="text-xs sm:text-sm text-gray-200 leading-relaxed">
                Our employment coordination services for non-IT industries are completely free of
                charge. If any company has specific fee-related requirements, those details will
                be communicated to candidates in advance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Who Can Approach Us & 6. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white rounded-2xl p-7 sm:p-8 border border-gray-200 shadow-xs">
              <div className="w-12 h-12 rounded-xl bg-lemon-soft border border-gold/25 flex items-center justify-center mb-5">
                <Users className="w-6 h-6 text-navy" />
              </div>
              <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                Section 5
              </span>
              <h2 className="text-2xl font-bold text-navy mt-1 mb-4">Who Can Approach Us?</h2>
              <ul className="space-y-3">
                {SKILL_WHO_CAN_APPROACH.map((person) => (
                  <li key={person} className="flex items-start gap-2.5 text-sm text-gray-700">
                    <CheckCircle2 className="w-4 h-4 text-gold-dark shrink-0 mt-0.5" />
                    <span>{person}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-2xl p-7 sm:p-8 border border-gray-200 shadow-xs flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-lemon-soft border border-gold/25 flex items-center justify-center mb-5">
                  <Award className="w-6 h-6 text-navy" />
                </div>
                <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                  Section 6
                </span>
                <h2 className="text-2xl font-bold text-navy mt-1 mb-4">
                  Why Choose IPDS Skill Development and Career Academy?
                </h2>
                <div className="space-y-4 text-sm sm:text-base text-gray-600 leading-relaxed">
                  <p>
                    We help candidates identify suitable job opportunities based on their
                    educational qualifications and share relevant recruitment information from
                    various companies.
                  </p>
                  <p>
                    Our guidance helps candidates understand the employment process and
                    participate in company interviews and selection procedures.
                  </p>
                  <p className="font-semibold text-navy">
                    We believe that every educated individual deserves an opportunity to build a
                    better future through employment.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* IT Training & Competitive Exam Coaching */}
      <section id="training-and-coaching" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <SectionTitle
            eyebrow="Training & Coaching"
            title="IT Skill Training & Competitive Exam Coaching"
            subtitle="In addition to our free non-IT employment coordination service, IPDS Academy provides IT skill training with placement support and coaching for major competitive examinations."
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* IT Courses & Placement */}
            <div className="lg:col-span-5 bg-navy text-white rounded-2xl p-7 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="w-12 h-12 rounded-xl bg-white/10 text-lemon flex items-center justify-center mb-5">
                  <Code2 className="w-6 h-6" />
                </div>
                <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-lemon mb-3">
                  Career Training
                </span>
                <h3 className="text-2xl font-bold mb-3">
                  IT-Related Courses & Placement Support
                </h3>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-6">
                  We offer structured training in industry-relevant IT courses along with
                  dedicated placement guidance and career readiness support to help learners
                  enter technology roles.
                </p>
              </div>
              <button
                type="button"
                onClick={() =>
                  onNavigate('contact', { enquiryType: 'Skill Development & Career Enquiry' })
                }
                className="w-full py-3 px-5 rounded-lg bg-lemon text-navy-dark font-semibold hover:bg-lemon-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
              >
                Enquire About IT Training
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>

            {/* Competitive Exams */}
            <div className="lg:col-span-7 bg-surface rounded-2xl p-7 sm:p-8 border border-gray-200">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-11 h-11 rounded-xl bg-lemon-soft border border-gold/25 flex items-center justify-center">
                  <BookOpen className="w-5 h-5 text-navy" />
                </div>
                <div>
                  <span className="text-xs font-bold uppercase tracking-wider text-gold-dark">
                    Exam Coaching
                  </span>
                  <h3 className="text-xl font-bold text-navy">
                    Competitive & Entrance Exam Coaching
                  </h3>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {COMPETITIVE_EXAMS_LIST.map((exam) => (
                  <div
                    key={exam.name}
                    className="bg-white rounded-xl p-4 border border-gray-200 shadow-2xs"
                  >
                    <h4 className="text-base font-bold text-navy mb-1">{exam.name}</h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {exam.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Business Development Support */}
          <div className="mt-8 bg-gradient-to-r from-navy to-navy-dark text-white rounded-2xl p-7 sm:p-10 shadow-md">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-11 h-11 rounded-xl bg-white/10 text-lemon flex items-center justify-center shrink-0">
                    <TrendingUp className="w-6 h-6" />
                  </div>
                  <span className="inline-block text-xs font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-white/10 text-lemon">
                    Entrepreneurship & Growth
                  </span>
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold mb-3">
                  Business Development Support for Newcomers &amp; All
                </h3>
                <p className="text-sm sm:text-base text-gray-200 leading-relaxed mb-5 max-w-3xl">
                  We help newcomers, first-time entrepreneurs, and anyone looking to build or
                  expand a business with practical business development guidance—covering
                  planning, market readiness, and sustainable growth.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-gray-100">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-lemon shrink-0" />
                    <span>Guidance for Newcomers &amp; First-Time Founders</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-lemon shrink-0" />
                    <span>Open to All Aspiring Business Owners</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-lemon shrink-0" />
                    <span>Business Planning &amp; Strategy Support</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-lemon shrink-0" />
                    <span>Growth, Operations &amp; Market Guidance</span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-4 flex lg:justify-end">
                <button
                  type="button"
                  onClick={() =>
                    onNavigate('contact', {
                      enquiryType: 'Business Development & Entrepreneurship',
                    })
                  }
                  className="w-full lg:w-auto px-6 py-3.5 rounded-lg bg-lemon text-navy-dark font-semibold hover:bg-lemon-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
                >
                  Enquire About Business Support
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA + Disclaimer */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-lemon mb-4">
            Looking for a Job? Don&apos;t Worry – We Are Here to Guide You!
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-4">
            Let Your Educational Qualification Shape Your Future!
          </h2>
          <p className="text-gray-200 text-base sm:text-lg max-w-2xl mx-auto mb-6 leading-relaxed">
            Simply share your educational qualifications with us. We will provide information
            about suitable job opportunities and guide you towards participating in the
            recruitment process.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 text-sm font-semibold text-lemon mb-8">
            <span>Our Mission: Employment Opportunities for Everyone!</span>
            <span className="hidden sm:inline text-white/40">•</span>
            <span>Our Commitment: Employment Coordination Services Are Completely Free!</span>
          </div>

          <button
            type="button"
            onClick={() =>
              onNavigate('contact', { enquiryType: 'Skill Development & Career Enquiry' })
            }
            className="px-8 py-3.5 rounded-lg bg-lemon text-navy-dark font-semibold hover:bg-lemon-hover transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-md"
          >
            Contact Us Today and Take the First Step Towards Your Career!
            <ArrowRight className="w-4 h-4" />
          </button>

          <p className="mt-10 pt-6 border-t border-white/15 text-xs text-gray-300 max-w-3xl mx-auto leading-relaxed">
            <em>
              Note: Employment opportunities are subject to company vacancies, eligibility
              criteria, and recruitment procedures. Participation in interviews or selection
              processes does not guarantee employment. Final selection and appointment decisions
              are made solely by the respective companies.
            </em>
          </p>
        </div>
      </section>
    </div>
  );
}
