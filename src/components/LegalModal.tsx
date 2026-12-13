import { X } from 'lucide-react';

interface LegalModalProps {
  doc: 'privacy' | 'terms' | null;
  onClose: () => void;
}

export default function LegalModal({ doc, onClose }: LegalModalProps) {
  if (!doc) return null;

  const isPrivacy = doc === 'privacy';

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="legal-modal-title"
    >
      <div className="bg-white rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl relative max-h-[85vh] overflow-y-auto">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-lg text-gray-500 hover:bg-surface hover:text-navy transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <h2 id="legal-modal-title" className="text-2xl font-bold text-navy mb-4 pr-8">
          {isPrivacy ? 'Privacy Policy' : 'Terms and Conditions'}
        </h2>

        {isPrivacy ? (
          <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
            <p>
              IPDS Academy respects the privacy of students, educators, institutional partners,
              and visitors who submit enquiries through this website.
            </p>
            <p>
              Information provided in the enquiry form (such as your name, email address,
              mobile number, organisation, and message) is used solely to respond to your
              request regarding proposed programmes, partnerships, or academic initiatives.
            </p>
            <p>
              We do not sell or share your personal contact details with third parties for
              commercial marketing.
            </p>
          </div>
        ) : (
          <div className="space-y-4 text-sm text-gray-600 leading-relaxed">
            <p>
              Welcome to the IPDS Academy website. Information presented on this site describes
              the proposed academic departments, educational programmes, digital learning
              initiatives, and five-year development goals of IPDS Academy.
            </p>
            <p>
              Proposed courses and training activities are non-degree educational programmes.
              Completion certificates are issued only for completed non-degree courses once
              programmes are formally launched.
            </p>
            <p>
              Programme details, timelines, and schedules are subject to formal institutional
              confirmation.
            </p>
          </div>
        )}

        <div className="mt-6 pt-4 border-t border-gray-100 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-dark transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
