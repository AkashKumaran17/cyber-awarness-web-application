import { useState } from 'react';
import { Scale, Search, MapPin, Calendar } from 'lucide-react';
import { cyberLaws } from '../lib/data';

export function CyberLaws() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedJurisdiction, setSelectedJurisdiction] = useState('All');

  const jurisdictions = ['All', ...Array.from(new Set(cyberLaws.map(law => law.jurisdiction)))];

  const filteredLaws = cyberLaws.filter(law => {
    const matchesSearch = law.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         law.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesJurisdiction = selectedJurisdiction === 'All' || law.jurisdiction === selectedJurisdiction;
    return matchesSearch && matchesJurisdiction;
  });

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Scale className="h-16 w-16 text-blue-400 glow" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">Cyber Laws & Regulations</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Explore cybersecurity laws and regulations from around the world
          </p>
        </div>

        <div className="mb-8 space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search laws by title or description..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-lg pl-10 pr-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
            />
          </div>

          <div className="flex flex-wrap gap-2">
            {jurisdictions.map((jurisdiction) => (
              <button
                key={jurisdiction}
                onClick={() => setSelectedJurisdiction(jurisdiction)}
                className={`px-4 py-2 rounded-lg transition-all duration-300 ${
                  selectedJurisdiction === jurisdiction
                    ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/50 border-glow'
                    : 'bg-gray-800/50 text-gray-400 border border-cyan-500/30 hover:bg-cyan-500/10'
                }`}
              >
                {jurisdiction}
              </button>
            ))}
          </div>
        </div>

        {filteredLaws.length === 0 ? (
          <div className="text-center py-12 text-gray-400">
            <p>No laws found matching your search criteria.</p>
          </div>
        ) : (
          <div className="space-y-6">
            {filteredLaws.map((law) => (
              <div
                key={law.id}
                className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-400 transition-all duration-300 border-glow"
              >
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4 gap-4">
                  <div>
                    <h2 className="text-2xl font-bold text-cyan-400 mb-2">{law.title}</h2>
                    <div className="flex flex-wrap gap-4 text-sm">
                      <div className="flex items-center gap-2 text-gray-400">
                        <MapPin className="h-4 w-4" />
                        <span>{law.jurisdiction}</span>
                      </div>
                      <div className="flex items-center gap-2 text-gray-400">
                        <Calendar className="h-4 w-4" />
                        <span>Enacted {law.year}</span>
                      </div>
                    </div>
                  </div>
                </div>

                <p className="text-gray-300 mb-4 leading-relaxed">{law.description}</p>

                <div>
                  <h3 className="text-lg font-semibold text-cyan-400 mb-3">Key Points</h3>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {law.keyPoints.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-2 text-gray-300 text-sm"
                      >
                        <div className="h-1.5 w-1.5 rounded-full bg-green-400 flex-shrink-0 mt-2" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Key Cyber Laws in India Section */}
        <div className="mt-12 space-y-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold gradient-text mb-4">Key Cyber Laws in India</h2>
            <p className="text-gray-400 max-w-3xl mx-auto">
              Comprehensive overview of India's cybersecurity legal framework and regulations
            </p>
          </div>

          {/* IT Act 2000 */}
          <div className="bg-gradient-to-r from-blue-500/10 to-cyan-500/10 border border-blue-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-blue-400 mb-4">1. Information Technology Act, 2000 (IT Act)</h3>
            <p className="text-gray-300 mb-4">
              The IT Act serves as the cornerstone of India's cyber legal framework, covering:
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-2" />
                <span>Legal recognition of electronic records and digital signatures, facilitating secure online transactions.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-2" />
                <span>Cybercrimes and penalties, including hacking, identity theft, and cyber terrorism.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-2" />
                <span>Regulation of certifying authorities for digital signatures.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-blue-400 flex-shrink-0 mt-2" />
                <span>Establishment of the Cyber Appellate Tribunal to resolve disputes.</span>
              </li>
            </ul>
          </div>

          {/* IT Amendment Act 2008 */}
          <div className="bg-gradient-to-r from-green-500/10 to-blue-500/10 border border-green-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-green-400 mb-4">2. Information Technology (Amendment) Act, 2008</h3>
            <p className="text-gray-300 mb-4">
              This amendment expanded the IT Act to address emerging cyber threats and introduced:
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-400 flex-shrink-0 mt-2" />
                <span>Section 66A, penalizing offensive online messages (later struck down by the Supreme Court in 2015).</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-400 flex-shrink-0 mt-2" />
                <span>Section 69, granting authorities powers to intercept and monitor electronic communications.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-green-400 flex-shrink-0 mt-2" />
                <span>Provisions addressing cyber terrorism, child pornography, and identity theft.</span>
              </li>
            </ul>
          </div>

          {/* IT Rules 2011 */}
          <div className="bg-gradient-to-r from-purple-500/10 to-pink-500/10 border border-purple-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-purple-400 mb-4">3. Information Technology (Reasonable Security Practices and Procedures and Sensitive Personal Data or Information) Rules, 2011</h3>
            <p className="text-gray-300 mb-4">These rules mandate:</p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-purple-400 flex-shrink-0 mt-2" />
                <span>Reasonable security practices for handling sensitive personal data.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-purple-400 flex-shrink-0 mt-2" />
                <span>Consent-based data collection and mandatory breach reporting.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-purple-400 flex-shrink-0 mt-2" />
                <span>Data retention and transfer protocols for sensitive information.</span>
              </li>
            </ul>
          </div>

          {/* National Cyber Security Policy 2013 */}
          <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-yellow-400 mb-4">4. National Cyber Security Policy, 2013</h3>
            <p className="text-gray-300 mb-4">
              Aimed at protecting public and private infrastructure from cyber threats, this policy focuses on:
            </p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2" />
                <span>Critical information infrastructure protection.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2" />
                <span>Capacity building and awareness programs.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-yellow-400 flex-shrink-0 mt-2" />
                <span>Public-private partnerships to enhance cybersecurity resilience.</span>
              </li>
            </ul>
          </div>

          {/* Digital Personal Data Protection Act 2022 */}
          <div className="bg-gradient-to-r from-red-500/10 to-pink-500/10 border border-red-500/30 rounded-lg p-8">
            <h3 className="text-2xl font-bold text-red-400 mb-4">5. Digital Personal Data Protection Act, 2022</h3>
            <p className="text-gray-300 mb-4">This act, passed in 2023, addresses:</p>
            <ul className="space-y-2 text-gray-300">
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                <span>Data processing and storage within India.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                <span>Rights of individuals, including access, correction, and erasure of personal data.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                <span>Establishment of a Data Protection Authority to enforce compliance.</span>
              </li>
            </ul>
          </div>

          {/* Penalties Section */}
          <div className="bg-gradient-to-r from-gray-800/50 to-gray-900/50 border border-red-500/50 rounded-lg p-8">
            <div className="flex items-center gap-3 mb-6">
              <Scale className="h-8 w-8 text-red-400" />
              <h3 className="text-2xl font-bold text-red-400">⚖️ Penalties for Cyber Offenses</h3>
            </div>
            <p className="text-gray-300 mb-6">
              The IT Act and its amendments prescribe penalties for various cyber offenses:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <span className="text-red-400 font-semibold">Section 66:</span>
                    <span className="text-gray-300"> Penalizes hacking and data theft.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <span className="text-red-400 font-semibold">Section 66C:</span>
                    <span className="text-gray-300"> Punishes identity theft.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <span className="text-red-400 font-semibold">Section 66D:</span>
                    <span className="text-gray-300"> Addresses cheating by personation using computer resources.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <span className="text-red-400 font-semibold">Section 66E:</span>
                    <span className="text-gray-300"> Deals with violation of privacy.</span>
                  </div>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <span className="text-red-400 font-semibold">Section 66F:</span>
                    <span className="text-gray-300"> Defines cyber terrorism.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <span className="text-red-400 font-semibold">Section 67:</span>
                    <span className="text-gray-300"> Punishes publishing obscene material in electronic form.</span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <div className="h-1.5 w-1.5 rounded-full bg-red-400 flex-shrink-0 mt-2" />
                  <div>
                    <span className="text-red-400 font-semibold">Section 67A:</span>
                    <span className="text-gray-300"> Addresses publishing sexually explicit content.</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Footer Note */}
          <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-8">
            <h2 className="text-2xl font-bold text-cyan-400 mb-4">Understanding Cyber Laws</h2>
            <p className="text-gray-300 mb-4">
              Cybersecurity laws and regulations are essential frameworks that govern digital activities, protect user
              data, and establish consequences for cybercrime. India's comprehensive legal framework ensures robust
              protection against cyber threats while promoting digital innovation and growth.
            </p>
            <p className="text-gray-400 text-sm">
              Always consult with legal professionals for specific advice related to cybersecurity compliance and
              regulations in your jurisdiction.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
