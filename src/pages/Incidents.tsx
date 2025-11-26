import { Zap, Calendar, Building2, AlertTriangle } from 'lucide-react';
import { securityIncidents } from '../lib/data';

const severityColors = {
  Low: 'text-blue-400 border-blue-400/30 bg-blue-500/10',
  Medium: 'text-yellow-400 border-yellow-400/30 bg-yellow-500/10',
  High: 'text-orange-400 border-orange-400/30 bg-orange-500/10',
  Critical: 'text-red-400 border-red-400/30 bg-red-500/10'
};

const incidentTypeColors: Record<string, string> = {
  'Zero-Day Exploit': 'bg-red-500/20 text-red-400 border-red-500/30',
  'Data Breach': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'Ransomware': 'bg-purple-500/20 text-purple-400 border-purple-500/30',
  'Supply Chain Attack': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
  'Social Engineering': 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30'
};

export function Incidents() {
  const sortedIncidents = [...securityIncidents].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
  );

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Zap className="h-16 w-16 text-yellow-400 glow" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">Real-Time Security Incidents</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Stay informed about major cybersecurity incidents and breaches worldwide
          </p>
        </div>

        <div className="mb-8 bg-gradient-to-r from-yellow-500/10 to-red-500/10 border border-yellow-500/30 rounded-lg p-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-6 w-6 text-yellow-400 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-lg font-bold text-yellow-400 mb-2">Stay Vigilant</h3>
              <p className="text-gray-300 text-sm">
                These incidents represent significant cybersecurity events that have impacted organizations and
                individuals worldwide. Learn from these cases to better protect yourself and your organization.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          {sortedIncidents.map((incident) => (
            <div
              key={incident.id}
              className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-6 hover:border-yellow-400 transition-all duration-300 border-glow"
            >
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4 mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-cyan-400 mb-3">{incident.title}</h2>

                  <div className="flex flex-wrap gap-3 mb-4">
                    <div className="flex items-center gap-2 text-sm text-gray-400">
                      <Calendar className="h-4 w-4" />
                      <span>{new Date(incident.date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}</span>
                    </div>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        incidentTypeColors[incident.incidentType] || 'bg-gray-500/20 text-gray-400 border-gray-500/30'
                      }`}
                    >
                      {incident.incidentType}
                    </span>

                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold border ${
                        severityColors[incident.severity]
                      }`}
                    >
                      {incident.severity}
                    </span>
                  </div>
                </div>
              </div>

              <p className="text-gray-300 mb-4 leading-relaxed">{incident.description}</p>

              <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                <div className="flex items-start gap-2">
                  <Building2 className="h-4 w-4 text-cyan-400 flex-shrink-0 mt-1" />
                  <div>
                    <h3 className="text-sm font-semibold text-cyan-400 mb-1">Affected Entities</h3>
                    <p className="text-gray-300 text-sm">{incident.affectedEntities}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-br from-red-500/10 to-orange-500/10 border border-red-500/30 rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-red-400 mb-2">
              {securityIncidents.filter(i => i.severity === 'Critical').length}
            </div>
            <p className="text-gray-400 text-sm">Critical Incidents</p>
          </div>

          <div className="bg-gradient-to-br from-orange-500/10 to-yellow-500/10 border border-orange-500/30 rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-orange-400 mb-2">
              {securityIncidents.filter(i => i.severity === 'High').length}
            </div>
            <p className="text-gray-400 text-sm">High Severity</p>
          </div>

          <div className="bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-6 text-center">
            <div className="text-4xl font-bold text-cyan-400 mb-2">
              {new Set(securityIncidents.map(i => i.incidentType)).size}
            </div>
            <p className="text-gray-400 text-sm">Attack Types</p>
          </div>
        </div>

        <div className="mt-8 bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-cyan-500/30 rounded-lg p-6">
          <h2 className="text-xl font-bold text-cyan-400 mb-4">Learning from Incidents</h2>
          <p className="text-gray-300 mb-4">
            Each security incident provides valuable lessons for improving cybersecurity practices. Common themes
            include the importance of timely patching, employee training, strong access controls, and incident
            response planning.
          </p>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <span>Implement defense-in-depth security strategies</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <span>Conduct regular security audits and vulnerability assessments</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <span>Maintain up-to-date incident response and disaster recovery plans</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">•</span>
              <span>Invest in security awareness training for all personnel</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
