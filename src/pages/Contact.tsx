import { useState, useEffect, type FormEvent } from 'react';
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react';
import { ENQUIRY_TYPES, OFFICIAL_ADDRESS, OFFICIAL_CONTACT } from '../data/academyData';

interface ContactProps {
  defaultEnquiryType?: string;
}

export default function Contact({ defaultEnquiryType }: ContactProps) {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [mobile, setMobile] = useState('');
  const [organisation, setOrganisation] = useState('');
  const [enquiryType, setEnquiryType] = useState(
    defaultEnquiryType && ENQUIRY_TYPES.includes(defaultEnquiryType)
      ? defaultEnquiryType
      : ENQUIRY_TYPES[0],
  );
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (defaultEnquiryType && ENQUIRY_TYPES.includes(defaultEnquiryType)) {
      setEnquiryType(defaultEnquiryType);
    }
  }, [defaultEnquiryType]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !mobile.trim() || !message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const handleReset = () => {
    setFullName('');
    setEmail('');
    setMobile('');
    setOrganisation('');
    setMessage('');
    setSubmitted(false);
  };

  return (
    <div>
      {/* Header */}
      <section className="bg-navy text-white py-16 sm:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <span className="inline-block text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full bg-white/10 text-gold mb-4">
            Enquiries & Outreach
          </span>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4">
            Get in Touch With IPDS Academy
          </h1>
          <p className="text-gray-200 text-base sm:text-lg max-w-3xl leading-relaxed">
            Have questions about educational programmes, institutional partnerships, or national
            initiatives? Enquiries from students, educational institutions, organisations, and
            interested citizens are welcome.
          </p>
        </div>
      </section>

      {/* Contact Content */}
      <section className="py-16 sm:py-20 bg-surface">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
            {/* Address Card */}
            <div className="lg:col-span-5 space-y-6">
              <div className="bg-white rounded-2xl p-8 border border-gray-200 shadow-xs space-y-6">
                <div>
                  <div className="w-12 h-12 rounded-xl bg-navy text-gold flex items-center justify-center mb-5">
                    <MapPin className="w-6 h-6" />
                  </div>
                  <h2 className="text-xl font-bold text-navy mb-3">Academy Address</h2>
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed space-y-1">
                    <p className="font-semibold text-gray-900">{OFFICIAL_ADDRESS.name}</p>
                    {OFFICIAL_ADDRESS.lines.map((line) => (
                      <p key={line}>{line}</p>
                    ))}
                  </div>
                </div>

                <div className="pt-5 border-t border-gray-100 space-y-4">
                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <div className="text-sm sm:text-base">
                      <p className="font-semibold text-navy">Office Number</p>
                      <a
                        href={`tel:${OFFICIAL_CONTACT.officeNumber.replace(/\s+/g, '')}`}
                        className="text-gray-600 hover:text-navy transition-colors"
                      >
                        {OFFICIAL_CONTACT.officeNumber}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Phone className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <div className="text-sm sm:text-base">
                      <p className="font-semibold text-navy">Contact Number</p>
                      <a
                        href={`tel:${OFFICIAL_CONTACT.contactNumber.replace(/\s+/g, '')}`}
                        className="text-gray-600 hover:text-navy transition-colors"
                      >
                        {OFFICIAL_CONTACT.contactNumber}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Mail className="w-5 h-5 text-gold-dark shrink-0 mt-0.5" />
                    <div className="text-sm sm:text-base">
                      <p className="font-semibold text-navy">Email</p>
                      <a
                        href={`mailto:${OFFICIAL_CONTACT.email}`}
                        className="text-gray-600 hover:text-navy transition-colors break-all"
                      >
                        {OFFICIAL_CONTACT.email}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-navy text-white rounded-2xl p-8">
                <h3 className="text-lg font-bold text-gold mb-2">Who Can Enquire?</h3>
                <ul className="space-y-2 text-sm text-gray-200">
                  <li>• College & university students and youth learners</li>
                  <li>• Educational institutions & faculty members</li>
                  <li>• Research collaborators & civil society organisations</li>
                  <li>• Community & rural education partners</li>
                </ul>
              </div>
            </div>

            {/* Enquiry Form */}
            <div className="lg:col-span-7">
              <div className="bg-white rounded-2xl p-7 sm:p-10 border border-gray-200 shadow-xs">
                {submitted ? (
                  <div className="text-center py-10">
                    <div className="w-16 h-16 rounded-full bg-gold-light text-navy flex items-center justify-center mx-auto mb-5">
                      <CheckCircle2 className="w-9 h-9 text-gold-dark" />
                    </div>
                    <h2 className="text-2xl font-bold text-navy mb-3">
                      Thank You for Your Enquiry
                    </h2>
                    <p className="text-gray-600 max-w-md mx-auto text-sm sm:text-base leading-relaxed mb-6">
                      We have received your details under{' '}
                      <span className="font-semibold text-navy">{enquiryType}</span>. Thank you
                      for your interest in IPDS Academy.
                    </p>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="px-6 py-2.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-dark transition-colors cursor-pointer"
                    >
                      Submit Another Enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <h2 className="text-2xl font-bold text-navy mb-1">Enquiry Form</h2>
                      <p className="text-sm text-gray-500">
                        Please fill out the form below to connect with IPDS Academy.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="block text-sm font-semibold text-gray-700 mb-1.5"
                        >
                          Full Name <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="fullName"
                          type="text"
                          required
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          placeholder="Enter your full name"
                          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="block text-sm font-semibold text-gray-700 mb-1.5"
                        >
                          Email Address <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="you@example.com"
                          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <div>
                        <label
                          htmlFor="mobile"
                          className="block text-sm font-semibold text-gray-700 mb-1.5"
                        >
                          Mobile Number <span className="text-red-500">*</span>
                        </label>
                        <input
                          id="mobile"
                          type="tel"
                          required
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="Enter your mobile number"
                          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="organisation"
                          className="block text-sm font-semibold text-gray-700 mb-1.5"
                        >
                          Organisation <span className="text-gray-400 font-normal">(Optional)</span>
                        </label>
                        <input
                          id="organisation"
                          type="text"
                          value={organisation}
                          onChange={(e) => setOrganisation(e.target.value)}
                          placeholder="College, institution, or organisation"
                          className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="enquiryType"
                        className="block text-sm font-semibold text-gray-700 mb-1.5"
                      >
                        Enquiry Type <span className="text-red-500">*</span>
                      </label>
                      <select
                        id="enquiryType"
                        value={enquiryType}
                        onChange={(e) => setEnquiryType(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                      >
                        {ENQUIRY_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="message"
                        className="block text-sm font-semibold text-gray-700 mb-1.5"
                      >
                        Your Message <span className="text-red-500">*</span>
                      </label>
                      <textarea
                        id="message"
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Share your questions, programme interest, or collaboration details..."
                        className="w-full px-4 py-2.5 rounded-lg border border-gray-300 text-sm focus:outline-none focus:ring-2 focus:ring-navy/30 focus:border-navy"
                      />
                    </div>

                    <button
                      type="submit"
                      className="w-full sm:w-auto px-7 py-3.5 rounded-lg bg-navy text-white text-sm font-semibold hover:bg-navy-dark transition-colors inline-flex items-center justify-center gap-2 cursor-pointer shadow-xs"
                    >
                      <Send className="w-4 h-4 text-gold" />
                      Submit Enquiry
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
