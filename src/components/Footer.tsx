import { Shield, Mail, Github, Linkedin } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black border-t border-cyan-500/30 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center mb-4">
              <Shield className="h-6 w-6 text-cyan-400 mr-2" />
              <span className="text-lg font-bold glow">CyberAware</span>
            </div>
            <p className="text-gray-400 text-sm">
              Your comprehensive platform for cybersecurity awareness, education, and protection.
            </p>
          </div>

          <div>
            <h3 className="text-cyan-400 font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="hover:text-cyan-400 transition-colors">About Us</li>
              <li className="hover:text-cyan-400 transition-colors">Privacy Policy</li>
              <li className="hover:text-cyan-400 transition-colors">Terms of Service</li>
              <li className="hover:text-cyan-400 transition-colors">Contact Support</li>
            </ul>
          </div>

          <div>
            <h3 className="text-cyan-400 font-semibold mb-4">Connect With Us</h3>
            <div className="flex space-x-4">
              <a
                href="mailto:akash014589@gmail.com"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                aria-label="Email Akash Kumaran"
              >
                <Mail className="h-5 w-5" />
              </a>
              <a
                href="https://github.com/AKASHKUMARANT"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                aria-label="Visit Akash Kumaran's GitHub profile"
              >
                <Github className="h-5 w-5" />
              </a>
              <a
                href="https://www.linkedin.com/in/akash-kumaran-993845300?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-cyan-400 transition-colors"
                aria-label="Visit Akash Kumaran's LinkedIn profile"
              >
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
            <div className="mt-4 text-sm text-gray-400">
              <p>Email: <a href="mailto:akash014589@gmail.com" className="hover:text-cyan-400 transition-colors">akash014589@gmail.com</a></p>
              <p className="mt-1">Connect anytime for cybersecurity support</p>
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-cyan-500/20 text-center text-sm text-gray-500">
          <p>&copy; 2025 CyberAware. All rights reserved. Stay safe online.</p>
        </div>
      </div>
    </footer>
  );
}
