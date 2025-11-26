import { useState } from 'react';
import { Lock, RefreshCw, Copy, Check, Shield } from 'lucide-react';
import { checkPasswordStrength, generatePassword, PasswordGeneratorOptions } from '../lib/passwordUtils';

export function PasswordTools() {
  const [activeTab, setActiveTab] = useState<'checker' | 'generator'>('checker');
  const [password, setPassword] = useState('');
  const [generatedPassword, setGeneratedPassword] = useState('');
  const [copied, setCopied] = useState(false);

  const [options, setOptions] = useState<PasswordGeneratorOptions>({
    length: 16,
    includeUppercase: true,
    includeLowercase: true,
    includeNumbers: true,
    includeSymbols: true
  });

  const strength = checkPasswordStrength(password);

  const handleGenerate = () => {
    const newPassword = generatePassword(options);
    setGeneratedPassword(newPassword);
    setCopied(false);
  };

  const handleCopy = async () => {
    if (generatedPassword) {
      await navigator.clipboard.writeText(generatedPassword);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const strengthPercentage = (strength.score / 7) * 100;

  return (
    <div className="min-h-screen py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <Lock className="h-16 w-16 text-green-400 glow-green" />
          </div>
          <h1 className="text-4xl font-bold gradient-text mb-4">Password Security Tools</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">
            Check your password strength and generate secure passwords
          </p>
        </div>

        <div className="flex gap-2 mb-8">
          <button
            onClick={() => setActiveTab('checker')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'checker'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/50 border-glow'
                : 'bg-gray-800/50 text-gray-400 border border-cyan-500/30 hover:bg-cyan-500/10'
            }`}
          >
            Password Strength Checker
          </button>
          <button
            onClick={() => setActiveTab('generator')}
            className={`flex-1 py-3 rounded-lg font-semibold transition-all duration-300 ${
              activeTab === 'generator'
                ? 'bg-cyan-500/20 text-cyan-400 border border-cyan-400/50 border-glow'
                : 'bg-gray-800/50 text-gray-400 border border-cyan-500/30 hover:bg-cyan-500/10'
            }`}
          >
            Password Generator
          </button>
        </div>

        {activeTab === 'checker' && (
          <div className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-8 border-glow">
            <div className="mb-6">
              <label className="block text-sm font-medium text-cyan-400 mb-2">
                Enter Your Password
              </label>
              <div className="relative">
                <Shield className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
                <input
                  type="text"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Type your password to check its strength..."
                  className="w-full bg-gray-800/50 border border-cyan-500/30 rounded-lg pl-10 pr-4 py-3 text-gray-100 placeholder-gray-500 focus:outline-none focus:border-cyan-400 transition-colors"
                />
              </div>
            </div>

            {password && (
              <div className="space-y-6">
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-gray-400">Password Strength</span>
                    <span className={`text-sm font-bold ${strength.color}`}>{strength.label}</span>
                  </div>
                  <div className="h-3 bg-gray-800 rounded-full overflow-hidden">
                    <div
                      className={`h-full transition-all duration-500 ${
                        strength.score <= 2
                          ? 'bg-red-500'
                          : strength.score <= 3
                          ? 'bg-orange-500'
                          : strength.score <= 4
                          ? 'bg-yellow-400'
                          : strength.score <= 5
                          ? 'bg-green-400'
                          : 'bg-cyan-400'
                      }`}
                      style={{ width: `${strengthPercentage}%` }}
                    />
                  </div>
                </div>

                {strength.feedback.length > 0 && (
                  <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                    <h3 className="text-sm font-semibold text-cyan-400 mb-2">Suggestions to Improve</h3>
                    <ul className="space-y-1">
                      {strength.feedback.map((tip, index) => (
                        <li key={index} className="text-sm text-gray-300 flex items-start gap-2">
                          <span className="text-cyan-400">•</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            )}
          </div>
        )}

        {activeTab === 'generator' && (
          <div className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-8 border-glow">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-cyan-400 mb-3">
                  Password Length: {options.length}
                </label>
                <input
                  type="range"
                  min="8"
                  max="32"
                  value={options.length}
                  onChange={(e) => setOptions({ ...options, length: parseInt(e.target.value) })}
                  className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-cyan-500"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>8</span>
                  <span>32</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { key: 'includeUppercase', label: 'Uppercase (A-Z)' },
                  { key: 'includeLowercase', label: 'Lowercase (a-z)' },
                  { key: 'includeNumbers', label: 'Numbers (0-9)' },
                  { key: 'includeSymbols', label: 'Symbols (!@#$...)' }
                ].map(({ key, label }) => (
                  <label key={key} className="flex items-center gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      checked={options[key as keyof PasswordGeneratorOptions] as boolean}
                      onChange={(e) => setOptions({ ...options, [key]: e.target.checked })}
                      className="w-5 h-5 rounded bg-gray-700 border-2 border-cyan-500/30 checked:bg-cyan-500 checked:border-cyan-500 focus:ring-2 focus:ring-cyan-500/50 cursor-pointer"
                    />
                    <span className="text-sm text-gray-300 group-hover:text-cyan-400 transition-colors">
                      {label}
                    </span>
                  </label>
                ))}
              </div>

              <button
                onClick={handleGenerate}
                className="w-full bg-gradient-to-r from-cyan-500 to-green-500 text-black font-semibold py-3 rounded-lg hover:from-cyan-400 hover:to-green-400 transition-all duration-300 transform hover:scale-[1.02] border-glow flex items-center justify-center gap-2"
              >
                <RefreshCw className="h-5 w-5" />
                Generate Password
              </button>

              {generatedPassword && (
                <div className="space-y-3">
                  <div className="relative">
                    <input
                      type="text"
                      value={generatedPassword}
                      readOnly
                      className="w-full bg-gray-800/50 border border-green-500/30 rounded-lg px-4 py-4 text-gray-100 font-mono text-lg pr-12"
                    />
                    <button
                      onClick={handleCopy}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 p-2 hover:bg-green-500/20 rounded transition-colors"
                      title="Copy to clipboard"
                    >
                      {copied ? (
                        <Check className="h-5 w-5 text-green-400" />
                      ) : (
                        <Copy className="h-5 w-5 text-gray-400" />
                      )}
                    </button>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3 text-center">
                    <p className={`text-sm font-semibold ${checkPasswordStrength(generatedPassword).color}`}>
                      Strength: {checkPasswordStrength(generatedPassword).label}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-8 bg-gradient-to-r from-cyan-500/10 to-green-500/10 border border-cyan-500/30 rounded-lg p-6">
          <h2 className="text-xl font-bold text-cyan-400 mb-3">Password Best Practices</h2>
          <ul className="space-y-2 text-gray-300 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>Use at least 12 characters for better security</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>Combine uppercase, lowercase, numbers, and symbols</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>Avoid using personal information or common words</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>Use unique passwords for different accounts</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400 mt-1">✓</span>
              <span>Consider using a password manager to store passwords securely</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
