import { Shield, Lock, AlertTriangle, Book, Database, Zap, PhoneCall } from 'lucide-react';
import { User } from '../lib/types';

interface HomeProps {
  user: User;
  onNavigate: (page: string) => void;
}

export function Home({ user, onNavigate }: HomeProps) {
  const features = [
    {
      icon: AlertTriangle,
      title: 'Cyber Threats',
      description: 'Learn about the latest cybersecurity threats and how to protect yourself',
      page: 'threats',
      color: 'text-red-400'
    },
    {
      icon: Book,
      title: 'Cyber Laws',
      description: 'Understand cybersecurity laws and regulations worldwide',
      page: 'laws',
      color: 'text-blue-400'
    },
    {
      icon: Lock,
      title: 'Password Tools',
      description: 'Check password strength and generate secure passwords',
      page: 'password-tools',
      color: 'text-green-400'
    },
    {
      icon: Database,
      title: 'Malware Database',
      description: 'Comprehensive information about malware types and prevention',
      page: 'malware',
      color: 'text-purple-400'
    },
    {
      icon: Zap,
      title: 'Real-Time Incidents',
      description: 'Stay updated with recent cybersecurity incidents',
      page: 'incidents',
      color: 'text-yellow-400'
    },
    {
      icon: Shield,
      title: 'Learning Resources',
      description: 'Access curated educational videos and tutorials',
      page: 'learning',
      color: 'text-cyan-400'
    },
    {
      icon: PhoneCall,
      title: 'Emergency Assistance',
      description: 'Reach cybercrime helplines and reporting portals instantly',
      page: 'emergency',
      color: 'text-red-400'
    }
  ];

  return (
    <div className="min-h-screen">
      <div className="relative overflow-hidden py-20 cyber-grid">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <div className="flex justify-center mb-6">
            <Shield className="h-20 w-20 text-cyan-400 glow" />
          </div>
          <h1 className="text-5xl md:text-6xl font-bold mb-6">
            <span className="gradient-text">Welcome, {user.name}!</span>
          </h1>
          <p className="text-xl text-gray-400 max-w-3xl mx-auto mb-8">
            Your comprehensive platform for cybersecurity awareness, education, and protection.
            Explore our resources to stay safe in the digital world.
          </p>
          <div className="flex justify-center gap-4">
            <button
              onClick={() => onNavigate('threats')}
              className="px-8 py-3 bg-gradient-to-r from-cyan-500 to-green-500 text-black font-semibold rounded-lg hover:from-cyan-400 hover:to-green-400 transition-all duration-300 transform hover:scale-105 border-glow"
            >
              Explore Threats
            </button>
            <button
              onClick={() => onNavigate('learning')}
              className="px-8 py-3 bg-gray-800/50 border border-cyan-500/30 text-cyan-400 font-semibold rounded-lg hover:bg-gray-700/50 transition-all duration-300"
            >
              Start Learning
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <h2 className="text-3xl font-bold text-center mb-12 glow">Explore Our Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.page}
                onClick={() => onNavigate(feature.page)}
                className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-6 cursor-pointer hover:border-cyan-400 hover:border-glow transition-all duration-300 transform hover:scale-105 group"
              >
                <Icon className={`h-12 w-12 ${feature.color} mb-4 group-hover:scale-110 transition-transform`} />
                <h3 className="text-xl font-bold text-cyan-400 mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-gradient-to-r from-cyan-500/10 to-green-500/10 border-y border-cyan-500/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <h3 className="text-4xl font-bold glow-green mb-2">1000+</h3>
              <p className="text-gray-400">Security Tips</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold glow mb-2">24/7</h3>
              <p className="text-gray-400">Protection Updates</p>
            </div>
            <div>
              <h3 className="text-4xl font-bold glow-green mb-2">100%</h3>
              <p className="text-gray-400">Commitment to Safety</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="bg-gray-900/50 border border-cyan-500/30 rounded-lg p-8 border-glow">
          <h2 className="text-2xl font-bold text-cyan-400 mb-4">Why Cybersecurity Matters</h2>
          <div className="space-y-4 text-gray-300">
            <p>
              In today's digital age, cybersecurity is more critical than ever. Every day, millions of cyber attacks
              occur worldwide, targeting individuals, businesses, and governments.
            </p>
            <p>
              Our platform provides you with the knowledge and tools to protect yourself, understand the threat
              landscape, and stay informed about the latest security practices and regulations.
            </p>
            <p className="text-cyan-400 font-semibold">
              Knowledge is your best defense against cyber threats. Start exploring now!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
