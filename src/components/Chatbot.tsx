import { useState, useRef } from 'react';
import { sendChatToBackend } from '../lib/chatbot';

// Fallback responses for common cybersecurity questions
const fallbackResponses: { [key: string]: string } = {
  'cyber law': 'Cyber laws are legal frameworks that govern digital activities. In India, the main cyber law is the Information Technology Act, 2000, which covers digital signatures, cybercrimes, and data protection. Key sections include penalties for hacking (Section 66), identity theft (Section 66C), and cyber terrorism (Section 66F).',
  'cyber laws': 'Cyber laws are legal frameworks that govern digital activities. In India, the main cyber law is the Information Technology Act, 2000, which covers digital signatures, cybercrimes, and data protection. Key sections include penalties for hacking (Section 66), identity theft (Section 66C), and cyber terrorism (Section 66F).',
  'ransomware': 'Ransomware is malicious software that encrypts your files and demands payment for decryption. Prevention includes: regular backups, keeping software updated, using antivirus protection, avoiding suspicious emails, and implementing network segmentation.',
  'phishing': 'Phishing is a cyber attack where attackers disguise as trustworthy entities to steal sensitive information. Signs include suspicious emails, urgent requests for personal info, and mismatched URLs. Always verify sender identity and never click suspicious links.',
  'password': 'Strong passwords should be at least 12 characters long, include uppercase, lowercase, numbers, and special characters. Use unique passwords for each account, enable 2FA, and consider using a password manager. Avoid personal information and common patterns.',
  'malware': 'Malware includes viruses, trojans, worms, spyware, and ransomware. Protection involves using antivirus software, keeping systems updated, avoiding suspicious downloads, using firewalls, and regular system scans.',
  'cyber threats': 'Common cyber threats include phishing, ransomware, malware, social engineering, DDoS attacks, man-in-the-middle attacks, and data breaches. Stay protected with updated software, strong passwords, security awareness, and regular backups.',
  'two factor authentication': '2FA adds an extra security layer by requiring two verification methods. It significantly reduces the risk of unauthorized access even if your password is compromised. Use authenticator apps, SMS, or hardware tokens.',
  'vpn': 'VPNs (Virtual Private Networks) encrypt your internet connection and hide your IP address. They\'re useful for privacy, accessing geo-restricted content, and securing connections on public Wi-Fi networks.',
  'firewall': 'Firewalls monitor and control network traffic based on security rules. They act as barriers between trusted internal networks and untrusted external networks, blocking unauthorized access attempts.'
};

function getResponse(input: string): string | null {
  const lowerInput = input.toLowerCase();
  for (const [key, response] of Object.entries(fallbackResponses)) {
    if (lowerInput.includes(key)) {
      return response;
    }
  }
  return null;
}

export function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([
    { sender: 'bot', text: 'Hi! I\'m your AI cybersecurity assistant. Ask me about cyber threats, password security, malware, cyber laws, or any technology questions!' }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [useApi, setUseApi] = useState(true);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSend = async () => {
    if (!input.trim()) return;
    const userMessage = { sender: 'user', text: input };
    setMessages((msgs) => [...msgs, userMessage]);
    const userInput = input;
    setInput('');
    setLoading(true);

    // Try fallback response first
    const fallbackResponse = getResponse(userInput);
    if (fallbackResponse) {
      setTimeout(() => {
        setMessages((msgs) => [...msgs, { sender: 'bot', text: fallbackResponse }]);
        setLoading(false);
        setTimeout(() => inputRef.current?.focus(), 100);
      }, 1000);
      return;
    }

    // If no fallback found and API is enabled, call backend Flask chatbot
    if (useApi) {
      try {
        const botText = await sendChatToBackend(userInput);
        setMessages((msgs) => [...msgs, { sender: 'bot', text: botText }]);
      } catch (e) {
        console.error('Chat error:', e);
        setUseApi(false); // Disable API on error
        setMessages((msgs) => [...msgs, { 
          sender: 'bot', 
          text: `I'm having trouble connecting to the AI service right now, but I can still help with common cybersecurity questions! Try asking about "cyber law", "ransomware", "phishing", "passwords", or "malware".` 
        }]);
      }
    } else {
      // API disabled, provide general response
      setMessages((msgs) => [...msgs, { 
        sender: 'bot', 
        text: `I don't have a specific answer for that, but I can help with topics like cyber laws, ransomware, phishing, password security, malware, cyber threats, 2FA, VPN, and firewalls. Try asking about any of these topics!` 
      }]);
    }
    
    setLoading(false);
    setTimeout(() => inputRef.current?.focus(), 100);
  };

  return (
    <>
      {/* Floating Chat Button */}
      <button
        className="fixed bottom-6 right-6 z-50 bg-cyan-500 hover:bg-cyan-600 text-white rounded-full shadow-lg p-4 focus:outline-none"
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI Chatbot"
      >
        <svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path fill="currentColor" d="M12 2a10 10 0 1 0 6.32 17.94l2.09.42a1 1 0 0 0 1.18-1.18l-.42-2.09A10 10 0 0 0 12 2Zm-1 14v-2h2v2h-2Zm0-4V7h2v5h-2Z"/></svg>
      </button>
      {/* Chat Window */}
      {open && (
        <div className="fixed bottom-20 right-6 z-50 w-80 max-w-[95vw] bg-gray-900 border border-cyan-500/50 rounded-xl shadow-2xl flex flex-col h-[420px]">
          <div className="flex items-center justify-between px-4 py-2 border-b border-cyan-500/20 bg-cyan-500/10 rounded-t-xl">
            <span className="font-bold text-cyan-400">AI Chatbot</span>
            <button onClick={() => setOpen(false)} className="text-cyan-400 hover:text-red-400 text-xl">×</button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-2 bg-gray-900">
            {messages.map((msg, i) => (
              <div key={i} className={`text-sm rounded-lg px-3 py-2 max-w-[90%] ${msg.sender === 'user' ? 'bg-cyan-500/20 text-cyan-200 self-end ml-auto' : 'bg-gray-800 text-gray-200 self-start mr-auto'}`}>{msg.text}</div>
            ))}
            {loading && <div className="text-xs text-cyan-400">AI is typing...</div>}
          </div>
          <form
            className="flex items-center border-t border-cyan-500/20 bg-gray-800 rounded-b-xl"
            onSubmit={e => { e.preventDefault(); handleSend(); }}
          >
            <input
              ref={inputRef}
              type="text"
              className="flex-1 bg-transparent px-3 py-2 text-white focus:outline-none"
              placeholder="Type your question..."
              value={input}
              onChange={e => setInput(e.target.value)}
              disabled={loading}
              autoFocus
            />
            <button
              type="submit"
              className="px-4 py-2 text-cyan-400 hover:text-cyan-200 disabled:opacity-50"
              disabled={loading || !input.trim()}
            >
              Send
            </button>
          </form>
        </div>
      )}
    </>
  );
}
