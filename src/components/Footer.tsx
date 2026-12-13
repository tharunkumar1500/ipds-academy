import { Mail, MapPin, Phone } from 'lucide-react';
import { OFFICIAL_ADDRESS, OFFICIAL_CONTACT } from '../data/academyData';
import type { NavigateFn } from '../types';

interface FooterProps {
  onNavigate: NavigateFn;
  onOpenLegal: (doc: 'privacy' | 'terms') => void;
}

export default function Footer({ onNavigate, onOpenLegal }: FooterProps) {
  return (
    <footer className="bg-navy-dark text-gray-300 border-t-4 border-lemon">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-10">
          {/* Brand & Address */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img
                src="/logo.jpg"
                alt="IPDS Academy Logo"
                className="h-12 w-auto rounded-lg object-contain bg-white p-0.5 shadow-xs"
              />
              <div>
                <span className="block font-heading text-xl font-bold text-white tracking-tight leading-none">
                  IPDS ACADEMY
                </span>
                <span className="block text-xs font-semibold text-lemon tracking-wide mt-1">
                  An Educational Trust
                </span>
              </div>
            </div>
            <p className="text-sm text-gray-300 leading-relaxed mb-5">
              IPDS Academy promotes constitutional awareness, democratic education and ethical
              leadership for a more informed society.
            </p>
            <div className="space-y-2.5 text-xs text-gray-400 leading-relaxed">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-semibold text-gray-200">{OFFICIAL_ADDRESS.name}</p>
                  {OFFICIAL_ADDRESS.lines.map((line) => (
                    <p key={line}>{line}</p>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-gold shrink-0" />
                <span>
                  Office:{' '}
                  <a
                    href={`tel:${OFFICIAL_CONTACT.officeNumber.replace(/\s+/g, '')}`}
                    className="hover:text-gold transition-colors"
                  >
                    {OFFICIAL_CONTACT.officeNumber}
                  </a>{' '}
                  | Contact:{' '}
                  <a
                    href={`tel:${OFFICIAL_CONTACT.contactNumber.replace(/\s+/g, '')}`}
                    className="hover:text-gold transition-colors"
                  >
                    {OFFICIAL_CONTACT.contactNumber}
                  </a>
                </span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-gold shrink-0" />
                <a
                  href={`mailto:${OFFICIAL_CONTACT.email}`}
                  className="hover:text-gold transition-colors"
                >
                  {OFFICIAL_CONTACT.email}
                </a>
              </div>
            </div>
          </div>

          {/* About */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              About
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Vision
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Mission
                </button>
              </li>
            </ul>
          </div>

          {/* Academics */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Academics
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('academics')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Departments
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('academics')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Curriculum
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('programmes')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Programmes
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('skill-development')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Skill Development
                </button>
              </li>
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
              Resources
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('digital-learning')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Digital Learning
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Research
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onNavigate('research')}
                  className="hover:text-gold transition-colors cursor-pointer"
                >
                  Publications
                </button>
              </li>
            </ul>
          </div>

          {/* Get Involved & Legal */}
          <div className="space-y-6">
            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-4">
                Get Involved
              </h3>
              <ul className="space-y-2.5 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('partnerships')}
                    className="hover:text-gold transition-colors cursor-pointer"
                  >
                    Partnerships
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onNavigate('contact')}
                    className="hover:text-gold transition-colors cursor-pointer"
                  >
                    Enquiries
                  </button>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-white uppercase tracking-wider mb-3">
                Legal
              </h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('privacy')}
                    className="hover:text-gold transition-colors cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => onOpenLegal('terms')}
                    className="hover:text-gold transition-colors cursor-pointer"
                  >
                    Terms and Conditions
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-400">
          <p>&copy; {new Date().getFullYear()} IPDS Academy. All rights reserved.</p>
          <p>Proposed national initiative for political education and democratic leadership.</p>
        </div>
      </div>
    </footer>
  );
}
