// Public profile and repository sources are recorded in README.md.
export const profile = {
  name: 'Anmol Sharma',
  email: 'asanmolsharma54@gmail.com',
  github: 'https://github.com/Anmol-sharma-01',
  linkedin: 'https://www.linkedin.com/in/anmol-sharma-914371271/',
  location: 'Kitchener–Waterloo, Ontario',
};

export const expertise = [
  {
    id: 'security',
    label: 'Cybersecurity',
    title: 'Understand the threat. Strengthen the defense.',
    description:
      'From malware behavior and attack paths to code vulnerabilities and actionable detection.',
    groups: [
      {
        label: 'ANALYSIS & DETECTION',
        tools: [
          'Wireshark',
          'Burp Suite',
          'Nmap',
          'Metasploit',
          'CodeQL',
          'Snyk',
        ],
      },
      {
        label: 'INTELLIGENCE & FRAMEWORKS',
        tools: [
          'MITRE ATT&CK',
          'OWASP Top 10',
          'CWE',
          'NIST CSF',
          'Shodan',
          'Maltego',
        ],
      },
    ],
  },
  {
    id: 'ml',
    label: 'AI & machine learning',
    title: 'Find the signal in complex data.',
    description:
      'Feature extraction, model comparison, and experimentation for malware analysis and AI code security.',
    groups: [
      {
        label: 'MODELING & RESEARCH',
        tools: [
          'PyTorch',
          'TensorFlow',
          'Scikit-learn',
          'SVM',
          'Deep learning',
          'LLM security',
        ],
      },
      {
        label: 'DATA & EXPERIMENTATION',
        tools: [
          'Python',
          'Pandas',
          'NumPy',
          'OpCode analysis',
          'Feature extraction',
          'Model evaluation',
        ],
      },
    ],
  },
  {
    id: 'engineering',
    label: 'Engineering',
    title: 'Build the systems that support the research.',
    description:
      'Programming, automation, and secure development practices that connect research to usable tools.',
    groups: [
      {
        label: 'LANGUAGES',
        tools: ['Python', 'Java', 'C++', 'Bash', 'JavaScript', 'SQL'],
      },
      {
        label: 'PLATFORMS & WORKFLOWS',
        tools: [
          'Linux',
          'Kali Linux',
          'Docker',
          'Git',
          'GitHub Actions',
          'Jira',
        ],
      },
    ],
  },
];

export const experience = [
  {
    date: 'NOV 2025 — MAR 2026',
    role: 'Research Associate',
    organization: 'eSentire Labs & CyberScience Lab',
    description:
      'Researched context-aware security scanning for AI-generated code. Worked with SAST and dynamic analysis pipelines, vulnerability benchmarking, and security dashboards.',
    tags: ['AI code security', 'CodeQL', 'Snyk'],
  },
  {
    date: 'JAN 2023 — JUN 2023',
    role: 'Java Intern',
    organization: 'Excellence Technology',
    description:
      'Built backend modules with role-based access control, authentication, and session security. Contributed to vulnerability testing, patch verification, and peer code reviews.',
    tags: ['Java', 'Secure development', 'RBAC'],
  },
];

export const education = [
  {
    date: '2024 — 2025',
    title: 'Master of Cybersecurity and Threat Intelligence',
    institution: 'University of Guelph',
    location: 'Ontario, Canada',
  },
  {
    date: '2019 — 2023',
    title: 'Bachelor of Engineering in Computer Engineering and Technology',
    institution: 'I.K. Gujral Punjab Technical University',
    location: 'India',
  },
];
