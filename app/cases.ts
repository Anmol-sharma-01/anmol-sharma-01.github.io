import { profile } from './content';
export const cv = '/research/Anmol-Sharma-Resume.pdf';
const repo = profile.github + '/';
const toolkit = repo + 'Safeguarding-Client-Data-in-Ontario-Small-Audit-Firms';
const team = 'Abhijeet Singh, Jivitesh Badhwar and Anmol Sharma';
export type Study = {
  id: string;
  category: string;
  title: string;
  summary: string;
  tags: string[];
  caption: string;
  context: string;
  question: string;
  work: string;
  finding: string;
  limit: string;
  credit?: string;
  links: [string, string][];
};
export const studies: Study[] = [
  {
    id: 'ai',
    category: 'Application security',
    title: 'VulnX-Scanner',
    summary:
      'I helped build a dashboard at eSentire Labs to compare vulnerability reports from large language models and static analysis tools.',
    tags: ['LLMs', 'SAST', 'OWASP', 'CWE'],
    caption: 'eSentire Labs × CyberScience Lab',
    context: 'Industry research  /  Nov 2025 – Mar 2026',
    question:
      'When two tools describe a bug differently, how do we know they found the same one?',
    work: 'At eSentire Labs and the University of Guelph CyberScience Lab, I helped build VulnX-Scanner. We brought reports from large language models (LLMs) and static application security testing (SAST) tools into one dashboard. I compared the issues they flagged and evaluated their accuracy on two labeled benchmarks.',
    finding:
      'Some apparent disagreements came down to file paths and missing labels. Once we standardized those fields, we could see where the tools agreed. Asking a language model to compare descriptions helped us match findings with different wording, but added time and cost.',
    limit:
      'On Juliet and OWASP BenchmarkPython, we could check findings against known answers. On GitHub projects without those labels, we could measure agreement alone. Two tools can agree and still be wrong, and a finding from just one tool may be valid.',
    credit:
      'Anmol Sharma · March 2026 research paper · VulnX-Scanner: A Framework for Comparing LLM and SAST Vulnerability Findings',
    links: [],
  },
  {
    id: 'slidetrap',
    category: 'Threat intelligence',
    title: 'Operation SlideTrap',
    summary:
      'I traced a simulated phishing link from a Google Slides presentation to a fake Outlook sign-in page.',
    tags: ['Maltego', 'SpiderFoot', 'Shodan'],
    caption: 'OSINT phishing investigation',
    context: 'Digital forensics  /  March 2025',
    question:
      'What could we learn about a suspicious sign-in page from public records?',
    work: 'Our three-person team traced the redirect, reviewed DNS and certificate records, and compared three OSINT tools across six criteria. We used Python and Matplotlib to visualize the results.',
    finding:
      'The most useful clue was the mismatch between the Outlook branding and the final destination. The page lived on a Weebly subdomain. A familiar link at the start of the journey gave no assurance about the page at the end.',
    limit:
      'Several sites shared network addresses or certificates. Those links describe the hosting environment and cannot establish common ownership. We kept our conclusions specific to this simulated case.',
    credit: team,
    links: [['Read case brief', '/research/SlideTrap.pdf']],
  },
  {
    id: 'ryuk',
    category: 'Detection',
    title: 'Ryuk ransomware and honeypots',
    summary:
      'Three honeypots saw different parts of the same lab scenario. I compared their logs with evidence on the host.',
    tags: ['HoneyDrive', 'Conpot', 'Dionaea', 'Kippo'],
    caption: 'Honeypot evaluation',
    context: 'Ransomware research  /  November 2024',
    question: 'Which parts of the lab activity did each honeypot record?',
    work: 'I evaluated Dionaea, Kippo and Conpot as part of a three-person team. In our isolated HoneyDrive lab, I compared connection records, session transcripts and file metadata against what each honeypot logged.',
    finding:
      'Dionaea gave us the most useful network records, including connection times and ports. Kippo captured SSH sessions. Conpot recorded its industrial services, while the host showed a ransom note and .RYK files that were missing from the Conpot log.',
    limit:
      'These ratings reflect one lab configuration. The file names alone cannot confirm that a file was encrypted. The mismatch between host evidence and service logs is why I would check both during an investigation.',
    credit: team,
    links: [
      ['Read report', '/research/honeypots.pdf'],
      ['View slides', '/research/slides.pdf'],
    ],
  },
  {
    id: 'apt',
    category: 'Detection',
    title: 'Classifying malware with machine learning',
    summary:
      'I studied instruction patterns in malware associated with 40 advanced persistent threat groups.',
    tags: ['Python', 'OpCodes', 'Machine learning'],
    caption: 'Malware classification',
    context: 'Malware analysis  /  Academic research',
    question:
      'Can patterns in machine instructions help distinguish groups of malware samples?',
    work: 'I studied the tactics and techniques of 40 APT groups and worked with instruction-level features extracted from malware samples. The project compared support vector machines, nearest neighbors and decision trees alongside deep learning approaches.',
    finding:
      'The comparison focused on how each model used the same kind of input. Operation codes capture the instructions a program contains and give a classifier a way to compare samples beyond filenames.',
    limit:
      'Similar instructions can appear in unrelated programs. A classification is a lead for analysts to review alongside other evidence before attributing a sample to a group.',
    links: [
      [
        'View on GitHub',
        repo +
          'AI-driven-APT-detection-using-OpCodes-ML-classifiers-and-deep-learning-for-malware-analysis.',
      ],
    ],
  },
  {
    id: 'cloud',
    category: 'Privacy',
    title: 'Cloud Privacy Strength Index',
    summary:
      'We compared nine privacy criteria across AWS, Azure, Google Cloud and IBM Cloud using provider documentation.',
    tags: ['Python', 'Pandas', 'Cloud security'],
    caption: 'Cloud privacy research',
    context: 'Cloud security  /  Comparative study',
    question:
      'How do cloud providers compare when privacy requirements differ by industry?',
    work: 'I co-developed a Privacy Strength Index with Princedeep. We structured public documentation into a dataset and compared four providers across nine dimensions. We used Jupyter, Pandas and Matplotlib to present the analysis and explored examples across five industries.',
    finding:
      'Our assessment showed how the choice of criteria can change the comparison. For example, we rated Google Cloud highly for transparency tools and Azure highly for privacy automation. The radar chart lets you compare the individual ratings.',
    limit:
      'These are our team’s qualitative scores from the study period. They do not certify compliance or describe current service configurations. The chart reproduces Figure 9 from the paper.',
    links: [['Read paper', '/research/privacy.pdf']],
  },
  {
    id: 'toolkit',
    category: 'Privacy',
    title: 'Protecting client data in audit firms',
    summary:
      'I turned privacy requirements into checklists for small Ontario firms handling sensitive financial records.',
    tags: ['PIPEDA', 'Incident response'],
    caption: 'Client data protection toolkit',
    context: 'Governance and privacy  /  Capstone',
    question:
      'What should a small audit team do when sensitive records arrive, change hands or need to be deleted?',
    work: 'I helped build plain-language guides for staff handling client records remotely. We mapped the data lifecycle to PIPEDA considerations and developed checklists covering phishing, secure file handling and incident readiness.',
    finding:
      'The toolkit gives staff two starting points. One guide covers suspicious messages and credential protection. The other follows client information through collection, storage, transfer, disposal and incident response.',
    limit:
      'These checklists support staff training and internal review. Firms should assess their own obligations and policies before adopting them.',
    links: [
      [
        'Phishing guide',
        toolkit +
          '/blob/main/Toolkits/Anti-Phishing%20%26%20Credential%20Protection%20Guide.pdf',
      ],
      [
        'Data handling guide',
        toolkit +
          '/blob/main/Toolkits/Secure%20Data%20Handling%2C%20Transmission%2C%20and%20Incident%20Response%20Toolkit.pdf',
      ],
      [
        'Full report',
        toolkit +
          '/blob/main/Client%20Data%20Protection%20Toolkit%20-%20Final%20Report.pdf',
      ],
      ['View on GitHub', toolkit],
    ],
  },
];
