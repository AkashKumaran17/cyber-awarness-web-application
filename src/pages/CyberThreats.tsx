import { AlertTriangle, Shield, Info } from 'lucide-react';
import { cyberThreats } from '../lib/data';

const severityColors = {
  Low: 'text-blue-400 border-blue-400/30 bg-blue-500/10',
  Medium: 'text-yellow-400 border-yellow-400/30 bg-yellow-500/10',
  High: 'text-orange-400 border-orange-400/30 bg-orange-500/10',
  Critical: 'text-red-400 border-red-400/30 bg-red-500/10'
};

export function CyberThreats() {
  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <AlertTriangle className="h-16 w-16 text-red-400 glow" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">Cyber Threats Encyclopedia</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Comprehensive guide to understanding modern cybersecurity threats, their impact, and how to protect yourself
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {cyberThreats.map((threat) => (
            <div
              key={threat.id}
              className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-6 hover:border-cyan-400 transition-all duration-300 border-glow"
            >
              <div className="flex items-start justify-between mb-4">
                <h2 className="text-2xl font-bold text-cyan-400">{threat.name}</h2>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                    severityColors[threat.severity]
                  }`}
                >
                  {threat.severity}
                </span>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Info className="h-4 w-4 text-cyan-400" />
                    <h3 className="text-sm font-semibold text-cyan-400">Description</h3>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{threat.description}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertTriangle className="h-4 w-4 text-orange-400" />
                    <h3 className="text-sm font-semibold text-orange-400">Impact</h3>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{threat.impact}</p>
                </div>

                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Shield className="h-4 w-4 text-green-400" />
                    <h3 className="text-sm font-semibold text-green-400">Prevention</h3>
                  </div>
                  <p className="text-gray-300 text-sm leading-relaxed">{threat.prevention}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-cyan-500/30 rounded-lg p-8">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">Stay Protected</h2>
          <ul className="space-y-3 text-gray-300">
            <li className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span>Keep all software and systems updated with the latest security patches</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span>Use strong, unique passwords and enable two-factor authentication</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span>Be cautious with emails, links, and attachments from unknown sources</span>
            </li>
            <li className="flex items-start gap-3">
              <Shield className="h-5 w-5 text-green-400 flex-shrink-0 mt-0.5" />
              <span>Regular backups of important data can protect against ransomware</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
