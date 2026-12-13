import { useState, useRef, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';
import type { NavigateFn, PageId } from '../types';

interface NavbarProps {
  currentPage: PageId;
  onNavigate: NavigateFn;
}

interface DropdownGroup {
  id: string;
  label: string;
  items: { page: PageId; label: string }[];
}

const DROPDOWN_GROUPS: DropdownGroup[] = [
  {
    id: 'academics-group',
    label: 'Academics',
    items: [
      { page: 'academics', label: 'Academic Departments' },
      { page: 'programmes', label: 'Programmes & Training' },
      { page: 'digital-learning', label: 'Digital Learning' },
      { page: 'research', label: 'Research & Policy' },
    ],
  },
  {
    id: 'initiatives-group',
    label: 'Initiatives',
    items: [
      { page: 'initiatives', label: 'Our Initiatives' },
      { page: 'partnerships', label: 'Partnerships' },
    ],
  },
];

export default function Navbar({ currentPage, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setOpenDropdown(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelect = (page: PageId) => {
    setOpenDropdown(null);
    setMobileOpen(false);
    onNavigate(page);
  };

  const isGroupActive = (group: DropdownGroup) =>
    group.items.some((item) => item.page === currentPage);

  return (
    <header
      ref={navRef}
      className="fixed top-0 inset-x-0 z-50 bg-white/95 backdrop-blur-md border-b border-gray-200 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Brand */}
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="flex items-center gap-3 text-left focus:outline-none group cursor-pointer"
          >
            <img
              src="/logo.jpg"
              alt="IPDS Academy Logo"
              className="h-12 w-auto rounded-lg object-contain border border-gray-200 shadow-2xs"
            />
            <div>
              <span className="block font-heading text-lg sm:text-xl font-bold text-navy tracking-tight leading-none group-hover:text-navy-light transition-colors">
                IPDS ACADEMY
              </span>
              <span className="block text-[11px] font-semibold text-gold-dark tracking-wide mt-0.5">
                An Educational Trust
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-2" aria-label="Primary Navigation">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'home'
                  ? 'text-navy bg-surface font-semibold'
                  : 'text-gray-700 hover:text-navy hover:bg-surface/60'
              }`}
            >
              Home
            </button>

            <button
              type="button"
              onClick={() => handleSelect('about')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'about'
                  ? 'text-navy bg-surface font-semibold'
                  : 'text-gray-700 hover:text-navy hover:bg-surface/60'
              }`}
            >
              About Us
            </button>

            <button
              type="button"
              onClick={() => handleSelect('skill-development')}
              className={`px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                currentPage === 'skill-development'
                  ? 'text-navy bg-surface font-semibold'
                  : 'text-gray-700 hover:text-navy hover:bg-surface/60'
              }`}
            >
              Skill Development
            </button>

            {DROPDOWN_GROUPS.map((group) => {
              const active = isGroupActive(group);
              const isOpen = openDropdown === group.id;

              return (
                <div key={group.id} className="relative">
                  <button
                    type="button"
                    onClick={() => setOpenDropdown(isOpen ? null : group.id)}
                    aria-expanded={isOpen}
                    className={`flex items-center gap-1.5 px-3.5 py-2 rounded-lg text-sm font-medium transition-colors cursor-pointer ${
                      active
                        ? 'text-navy bg-surface font-semibold'
                        : 'text-gray-700 hover:text-navy hover:bg-surface/60'
                    }`}
                  >
                    {group.label}
                    <ChevronDown
                      className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  {isOpen && (
                    <div className="absolute left-0 mt-2 w-60 bg-white rounded-xl shadow-xl border border-gray-100 py-2 z-50">
                      {group.items.map((item) => (
                        <button
                          key={item.page}
                          type="button"
                          onClick={() => handleSelect(item.page)}
                          className={`w-full text-left px-4 py-2.5 text-sm transition-colors cursor-pointer ${
                            currentPage === item.page
                              ? 'bg-gold-light text-navy font-semibold border-l-4 border-gold'
                              : 'text-gray-700 hover:bg-surface hover:text-navy'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => handleSelect('contact')}
              className="ml-2 px-5 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-dark transition-colors shadow-xs border border-navy cursor-pointer"
            >
              Contact Us
            </button>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden p-2 rounded-lg text-navy hover:bg-surface transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="lg:hidden bg-white border-t border-gray-200 max-h-[calc(100vh-5rem)] overflow-y-auto">
          <div className="px-4 py-4 space-y-1">
            <button
              type="button"
              onClick={() => handleSelect('home')}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentPage === 'home' ? 'bg-surface text-navy font-semibold' : 'text-gray-700'
              }`}
            >
              Home
            </button>
            <button
              type="button"
              onClick={() => handleSelect('about')}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentPage === 'about' ? 'bg-surface text-navy font-semibold' : 'text-gray-700'
              }`}
            >
              About Us
            </button>
            <button
              type="button"
              onClick={() => handleSelect('skill-development')}
              className={`block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium ${
                currentPage === 'skill-development'
                  ? 'bg-surface text-navy font-semibold'
                  : 'text-gray-700'
              }`}
            >
              Skill Development
            </button>

            {DROPDOWN_GROUPS.map((group) => (
              <div key={group.id} className="pt-2">
                <div className="px-3 py-1 text-xs font-semibold uppercase tracking-wider text-gray-400">
                  {group.label}
                </div>
                <div className="space-y-1 mt-1">
                  {group.items.map((item) => (
                    <button
                      key={item.page}
                      type="button"
                      onClick={() => handleSelect(item.page)}
                      className={`block w-full text-left px-3 py-2 rounded-lg text-sm ${
                        currentPage === item.page
                          ? 'bg-gold-light text-navy font-semibold'
                          : 'text-gray-700 hover:bg-surface'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="pt-3">
              <button
                type="button"
                onClick={() => handleSelect('contact')}
                className="w-full px-4 py-3 rounded-lg bg-navy text-white text-sm font-semibold text-center"
              >
                Contact Us & Enquiries
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
