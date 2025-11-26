import { CyberThreat, CyberLaw, MalwareType, SecurityIncident, LearningResource } from './types';

export const cyberThreats: CyberThreat[] = [
  {
    id: '1',
    name: 'Phishing',
    description: 'Fraudulent attempts to obtain sensitive information by disguising as trustworthy entities in electronic communications.',
    impact: 'Identity theft, financial loss, unauthorized access to systems, data breaches, and compromised credentials.',
    prevention: 'Verify sender email addresses, avoid clicking suspicious links, enable 2FA, use email filters, and educate users about phishing indicators.',
    severity: 'High'
  },
  {
    id: '2',
    name: 'Ransomware',
    description: 'Malicious software that encrypts victim data and demands payment for decryption keys.',
    impact: 'Complete data loss, business disruption, financial extortion, reputation damage, and potential permanent file encryption.',
    prevention: 'Regular backups, keep software updated, use antivirus software, implement network segmentation, and train employees on safe practices.',
    severity: 'Critical'
  },
  {
    id: '3',
    name: 'DDoS Attack',
    description: 'Distributed Denial of Service attacks overwhelm systems with traffic from multiple sources, making services unavailable.',
    impact: 'Service downtime, revenue loss, customer dissatisfaction, infrastructure costs, and potential data breaches during chaos.',
    prevention: 'Use DDoS protection services, implement rate limiting, have redundant infrastructure, monitor traffic patterns, and use CDNs.',
    severity: 'High'
  },
  {
    id: '4',
    name: 'Man-in-the-Middle',
    description: 'Attackers intercept and potentially alter communications between two parties without their knowledge.',
    impact: 'Data interception, credential theft, session hijacking, financial fraud, and compromised confidential communications.',
    prevention: 'Use HTTPS/SSL/TLS encryption, avoid public WiFi for sensitive tasks, use VPNs, implement certificate pinning, and verify certificates.',
    severity: 'High'
  },
  {
    id: '5',
    name: 'SQL Injection',
    description: 'Attackers insert malicious SQL code into input fields to manipulate databases and access unauthorized data.',
    impact: 'Database breach, data theft, data manipulation, complete system compromise, and unauthorized administrative access.',
    prevention: 'Use parameterized queries, input validation, least privilege database access, WAF implementation, and regular security audits.',
    severity: 'Critical'
  },
  {
    id: '6',
    name: 'Zero-Day Exploit',
    description: 'Attacks that exploit previously unknown vulnerabilities before developers can create patches.',
    impact: 'System compromise, data breach, malware installation, and extensive damage before detection and mitigation.',
    prevention: 'Keep all software updated, use intrusion detection systems, implement defense-in-depth strategy, and monitor for unusual activity.',
    severity: 'Critical'
  },
  {
    id: '7',
    name: 'Social Engineering',
    description: 'Psychological manipulation to trick people into divulging confidential information or performing actions.',
    impact: 'Unauthorized access, data breaches, financial loss, identity theft, and compromised organizational security.',
    prevention: 'Security awareness training, verify requests through known channels, implement verification procedures, and foster security culture.',
    severity: 'High'
  },
  {
    id: '8',
    name: 'Malvertising',
    description: 'Malicious advertising that delivers malware through legitimate online advertising networks.',
    impact: 'Malware infection, drive-by downloads, system compromise, and data theft without user interaction.',
    prevention: 'Use ad blockers, keep browsers updated, disable JavaScript for untrusted sites, and use comprehensive security software.',
    severity: 'Medium'
  }
];

export const cyberLaws: CyberLaw[] = [
  {
    id: '1',
    title: 'Information Technology Act',
    jurisdiction: 'India',
    year: 2000,
    description: 'Primary law in India dealing with cybercrime and electronic commerce, providing legal recognition for electronic transactions and digital signatures.',
    keyPoints: [
      'Legal recognition of electronic documents',
      'Digital signatures validity',
      'Cybercrime penalties and offenses',
      'Intermediary liability provisions',
      'Data protection guidelines',
      'Electronic governance framework'
    ]
  },
  {
    id: '2',
    title: 'IT Amendment Act',
    jurisdiction: 'India',
    year: 2008,
    description: 'Amendments to IT Act 2000 addressing new cyber threats, data privacy, and increasing penalties for cybercrimes.',
    keyPoints: [
      'Enhanced cybercrime definitions',
      'Stricter penalties for data breaches',
      'Body corporate liability',
      'Cyber cafe regulations',
      'Reasonable security practices mandate',
      'Child pornography provisions'
    ]
  },
  {
    id: '3',
    title: 'GDPR',
    jurisdiction: 'European Union',
    year: 2018,
    description: 'General Data Protection Regulation establishing comprehensive data protection and privacy framework for EU citizens.',
    keyPoints: [
      'Right to be forgotten',
      'Data portability rights',
      'Consent requirements',
      'Breach notification within 72 hours',
      'Heavy fines up to 4% of revenue',
      'Privacy by design principle'
    ]
  },
  {
    id: '4',
    title: 'CCPA',
    jurisdiction: 'California, USA',
    year: 2018,
    description: 'California Consumer Privacy Act granting residents rights over their personal information held by businesses.',
    keyPoints: [
      'Right to know data collected',
      'Right to delete personal data',
      'Right to opt-out of data sale',
      'Non-discrimination for exercising rights',
      'Business disclosure requirements',
      'Consumer data access rights'
    ]
  },
  {
    id: '5',
    title: 'Computer Fraud and Abuse Act',
    jurisdiction: 'United States',
    year: 1986,
    description: 'Federal law criminalizing unauthorized computer access and related fraudulent activities.',
    keyPoints: [
      'Unauthorized access prohibition',
      'Computer fraud penalties',
      'Trafficking in passwords',
      'Damage to protected computers',
      'Espionage provisions',
      'Civil action rights'
    ]
  },
  {
    id: '6',
    title: 'Budapest Convention',
    jurisdiction: 'International',
    year: 2001,
    description: 'First international treaty on crimes committed via the Internet and computer networks.',
    keyPoints: [
      'International cooperation framework',
      'Harmonization of national laws',
      'Cross-border investigation procedures',
      'Illegal access criminalization',
      'Data interference provisions',
      'Network security standards'
    ]
  }
];

export const malwareTypes: MalwareType[] = [
  {
    id: '1',
    name: 'Virus',
    behavior: 'Attaches itself to clean files and spreads throughout a computer system, infecting files with malicious code and replicating when executed.',
    examples: ['ILOVEYOU', 'Melissa', 'MyDoom', 'Code Red', 'Slammer'],
    prevention: 'Install reputable antivirus software, keep it updated, avoid opening suspicious email attachments, scan external drives before use, and maintain system updates.',
    severity: 'High'
  },
  {
    id: '2',
    name: 'Trojan',
    behavior: 'Disguises itself as legitimate software to trick users into installing it, creating backdoors for attackers to access systems.',
    examples: ['Zeus', 'Emotet', 'TrickBot', 'Dridex', 'Cryptolocker'],
    prevention: 'Download software only from trusted sources, use antivirus protection, enable firewall, avoid pirated software, and be cautious with email attachments.',
    severity: 'Critical'
  },
  {
    id: '3',
    name: 'Worm',
    behavior: 'Self-replicating malware that spreads across networks without user interaction, consuming bandwidth and system resources.',
    examples: ['Conficker', 'Stuxnet', 'SQL Slammer', 'Morris Worm', 'Blaster'],
    prevention: 'Keep operating systems patched, use network segmentation, implement strong passwords, disable unnecessary network services, and use intrusion detection systems.',
    severity: 'High'
  },
  {
    id: '4',
    name: 'Spyware',
    behavior: 'Secretly monitors user activity, collects personal information, browsing habits, and credentials without consent.',
    examples: ['Pegasus', 'FinFisher', 'CoolWebSearch', 'Gator', 'Zlob'],
    prevention: 'Use anti-spyware tools, avoid free software from untrusted sources, read EULAs carefully, use privacy-focused browsers, and regularly scan your system.',
    severity: 'High'
  },
  {
    id: '5',
    name: 'Adware',
    behavior: 'Automatically displays or downloads advertising material, often bundled with free software, causing system slowdowns and privacy concerns.',
    examples: ['Fireball', 'Appearch', 'DollarRevenue', 'Gator', 'Zango'],
    prevention: 'Download software from official sources, decline bundled offers during installation, use ad blockers, run regular malware scans, and review installed programs.',
    severity: 'Low'
  },
  {
    id: '6',
    name: 'Ransomware',
    behavior: 'Encrypts victim files and demands ransom payment for decryption, threatening permanent data loss or public exposure.',
    examples: ['WannaCry', 'Petya', 'Ryuk', 'Locky', 'CryptoLocker'],
    prevention: 'Maintain offline backups, use endpoint protection, keep systems updated, implement email filtering, train staff, and use application whitelisting.',
    severity: 'Critical'
  },
  {
    id: '7',
    name: 'Rootkit',
    behavior: 'Provides privileged access while hiding its presence, allowing attackers to maintain control and conceal malicious activities.',
    examples: ['Sony BMG rootkit', 'Stuxnet rootkit', 'ZeroAccess', 'Necurs', 'TDSS'],
    prevention: 'Use rootkit detection tools, keep antivirus updated, enable secure boot, monitor system behavior, avoid running as administrator, and perform regular integrity checks.',
    severity: 'Critical'
  },
  {
    id: '8',
    name: 'Keylogger',
    behavior: 'Records every keystroke made on a device to steal passwords, credit card numbers, and other sensitive typed information.',
    examples: ['Snake Keylogger', 'Agent Tesla', 'HawkEye', 'Olympic Vision', 'Ardamax'],
    prevention: 'Use on-screen keyboards for sensitive data, enable 2FA, install anti-keylogger software, avoid public computers for sensitive tasks, and keep security software updated.',
    severity: 'High'
  }
];

export const securityIncidents: SecurityIncident[] = [
  {
    id: '1',
    title: 'MOVEit Transfer Zero-Day Exploit',
    description: 'Russian ransomware group Cl0p exploited a zero-day vulnerability in MOVEit Transfer software, affecting thousands of organizations worldwide and compromising millions of records.',
    date: '2023-05-27',
    affectedEntities: 'Multiple corporations, government agencies, universities - over 2,000 organizations globally',
    incidentType: 'Zero-Day Exploit',
    severity: 'Critical'
  },
  {
    id: '2',
    title: 'LastPass Master Password Breach',
    description: 'Attackers gained access to LastPass cloud storage containing encrypted password vaults and customer information after compromising a DevOps engineer.',
    date: '2022-08-12',
    affectedEntities: 'LastPass users worldwide - millions of password vaults potentially exposed',
    incidentType: 'Data Breach',
    severity: 'Critical'
  },
  {
    id: '3',
    title: 'Colonial Pipeline Ransomware Attack',
    description: 'DarkSide ransomware group attacked Colonial Pipeline, causing major fuel supply disruptions across the US East Coast and resulting in $4.4M ransom payment.',
    date: '2021-05-07',
    affectedEntities: 'Colonial Pipeline, US fuel supply chain, millions of consumers',
    incidentType: 'Ransomware',
    severity: 'Critical'
  },
  {
    id: '4',
    title: 'SolarWinds Supply Chain Attack',
    description: 'Sophisticated nation-state attack compromised SolarWinds Orion software updates, affecting thousands of organizations including US government agencies.',
    date: '2020-12-13',
    affectedEntities: 'SolarWinds, 18,000+ customers including Fortune 500 and government agencies',
    incidentType: 'Supply Chain Attack',
    severity: 'Critical'
  },
  {
    id: '5',
    title: 'Twitter Bitcoin Scam Hack',
    description: 'Attackers compromised high-profile Twitter accounts through social engineering of employees, posting cryptocurrency scams to millions of followers.',
    date: '2020-07-15',
    affectedEntities: 'Twitter, verified accounts including Elon Musk, Bill Gates, Barack Obama, Apple',
    incidentType: 'Social Engineering',
    severity: 'High'
  },
  {
    id: '6',
    title: 'Marriott International Data Breach',
    description: 'Unauthorized access to Starwood guest reservation database exposed personal information of approximately 500 million guests over four years.',
    date: '2018-09-10',
    affectedEntities: 'Marriott International, Starwood Hotels, 500 million guests',
    incidentType: 'Data Breach',
    severity: 'Critical'
  },
  {
    id: '7',
    title: 'WannaCry Global Ransomware',
    description: 'Massive ransomware attack exploiting Windows SMB vulnerability affected over 200,000 computers across 150 countries in a single day.',
    date: '2017-05-12',
    affectedEntities: 'NHS (UK), FedEx, Renault, Deutsche Bahn, 200,000+ computers worldwide',
    incidentType: 'Ransomware',
    severity: 'Critical'
  },
  {
    id: '8',
    title: 'Equifax Data Breach',
    description: 'Major credit bureau breach exposed sensitive data of 147 million consumers due to unpatched Apache Struts vulnerability.',
    date: '2017-09-07',
    affectedEntities: 'Equifax, 147 million US consumers, additional UK and Canadian citizens',
    incidentType: 'Data Breach',
    severity: 'Critical'
  }
];

export const learningResources: LearningResource[] = [
  // 🟢 Beginner Level
  {
    id: '1',
    title: 'Introduction to Cyber Security – Simplilearn',
    youtubeId: 'rcDO8km6R6c',
    category: 'Beginner',
    description: 'Comprehensive introduction to cybersecurity fundamentals, covering basic concepts, threats, and security principles for beginners.',
    thumbnailUrl: 'https://i.ytimg.com/vi/rcDO8km6R6c/maxresdefault.jpg'
  },
  {
    id: '2',
    title: 'Introduction to Information Security – BYU OIT',
    youtubeId: 'tFiFhJh3C4s',
    category: 'Beginner',
    description: 'Educational course from Brigham Young University covering information security basics, risk management, and security frameworks.',
    thumbnailUrl: 'https://i.ytimg.com/vi/tFiFhJh3C4s/maxresdefault.jpg'
  },
  // 🟡 Intermediate Level
  {
    id: '3',
    title: 'Networking Basics for Cybersecurity',
    youtubeId: 'tSodBEAJz9Y',
    category: 'Intermediate',
    description: 'Essential networking concepts every cybersecurity professional should know, including TCP/IP, protocols, and network security fundamentals.',
    thumbnailUrl: 'https://i.ytimg.com/vi/tSodBEAJz9Y/maxresdefault.jpg'
  },
  {
    id: '4',
    title: 'Network Security Fundamentals – CompTIA Security+',
    youtubeId: 'VVbdPG6yAhI',
    category: 'Intermediate',
    description: 'CompTIA Security+ certification preparation covering network security, compliance, threats, and organizational security principles.',
    thumbnailUrl: 'https://i.ytimg.com/vi/VVbdPG6yAhI/maxresdefault.jpg'
  },
  // 🔴 Advanced Level
  {
    id: '5',
    title: 'Cyber Security Course for Beginners 2024 – Simplilearn',
    youtubeId: 'U_P23SqJaDc',
    category: 'Advanced',
    description: 'Advanced cybersecurity course covering modern threats, defense strategies, incident response, and advanced security techniques.',
    thumbnailUrl: 'https://i.ytimg.com/vi/U_P23SqJaDc/maxresdefault.jpg'
  },
  {
    id: '6',
    title: 'CS50\'s Introduction to Cybersecurity (Harvard)',
    youtubeId: 'VK_1hSHfNAE',
    category: 'Advanced',
    description: 'Harvard University\'s comprehensive cybersecurity course covering advanced topics in computer security, cryptography, and system protection.',
    thumbnailUrl: 'https://i.ytimg.com/vi/VK_1hSHfNAE/maxresdefault.jpg'
  }
];
