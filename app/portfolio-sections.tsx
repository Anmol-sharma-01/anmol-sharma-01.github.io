'use client';
import { useRef, useState } from 'react';
import { motion } from 'motion/react';
import {
  FileText,
  ExternalLink,
  Layers,
  ZoomIn,
  X,
  Link2,
  Check,
} from 'lucide-react';
import { type Study, studies } from './cases';
import { Artwork } from './art';
import { Review, Trend } from './lab';

function Selectors({
  items,
  index,
  pick,
}: {
  items: string[];
  index: number;
  pick: (n: number) => void;
}) {
  return (
    <div className="selectors">
      {items.map((label, i) => (
        <button key={label} aria-pressed={index === i} onClick={() => pick(i)}>
          {label}
        </button>
      ))}
    </div>
  );
}
const osMetrics = [
  'Ease of use',
  'Data sources',
  'Accuracy',
  'Customization',
  'Performance',
  'Ethical compliance',
];
const osScores = [
  [8, 7, 9, 8, 7, 9],
  [9, 6, 7, 6, 9, 8],
  [7, 10, 9, 9, 6, 9],
];
const osText = [
  'Maltego made the chain of relationships visible, especially when explaining how the domain, hosting and certificate records fit together.',
  'Shodan was fastest to use for a quick infrastructure check. The results needed additional context before we could draw conclusions about ownership.',
  'SpiderFoot brought together the broadest set of sources. That breadth meant more records to review and a slower result.',
];
function Phishing() {
  const [tool, setTool] = useState(0);
  return (
    <>
      <div className="panel">
        <h3>Tracing the redirect</h3>
        <Steps
          data={[
            [
              'Email',
              'The message pointed to a familiar presentation service. The link alone did not tell us where a user would end up.',
            ],
            [
              'Google Slides',
              'The presentation contained a sign-in button. Its destination led away from the original service.',
            ],
            [
              'Outlook imitation',
              'A Weebly-hosted page asked for Microsoft credentials. The mismatch between the brand and the destination was the clearest clue.',
            ],
            [
              'Analyst decision',
              'Preserve the message and flag the specific destination. A shared hosting provider is too broad a basis for attribution.',
            ],
          ]}
        />
      </div>
      <div className="panel">
        <h3>OSINT tool comparison</h3>
        <Selectors
          items={['Maltego', 'Shodan', 'SpiderFoot']}
          index={tool}
          pick={setTool}
        />
        <div className="bars">
          {osMetrics.map((label, i) => (
            <div key={label}>
              <span>{label}</span>
              <i>
                <b style={{ width: osScores[tool][i] * 10 + '%' }} />
              </i>
              <strong>{osScores[tool][i]}/10</strong>
            </div>
          ))}
        </div>
        <p aria-live="polite">{osText[tool]}</p>
        <small>
          Team ratings from Figure 10 of our report. Accuracy is a qualitative
          assessment, not a measured detection rate.
        </small>
      </div>
    </>
  );
}
function Steps({ data }: { data: string[][] }) {
  const [n, pick] = useState(0);
  return (
    <>
      <Selectors items={data.map((x) => x[0])} index={n} pick={pick} />
      <p aria-live="polite">{data[n][1]}</p>
    </>
  );
}
const evidence = [
  [
    'log_malware',
    'Service log',
    'Conpot logged service initialization. This excerpt contains no ransomware alert.',
  ],
  [
    'usage',
    'Process activity',
    'The process list shows CPU and memory use at one moment in the lab.',
  ],
  [
    'newfile',
    'Host artifacts',
    'The directory listing includes RyukReadMe.html and files with the .RYK extension.',
  ],
  [
    'file_creation',
    'File metadata',
    'The ransom note was 627 bytes. Its last modification time was 21:57:19 UTC on November 24, 2024.',
  ],
  [
    'netstat',
    'Network snapshot',
    'The socket list shows listening services and local connections. It does not establish an external compromise.',
  ],
];
function Honeypots() {
  const [n, choose] = useState(0),
    [idx, pick] = useState(0);
  const dlg = useRef<HTMLDialogElement>(null);
  const ratings = [
    ['High', 'High', 'Moderate', 'High', 'High'],
    ['Moderate', 'High', 'Moderate', 'Minimal', 'High'],
    ['Poor', 'Minimal', 'High', 'Minimal', 'Minimal'],
  ];
  const current = evidence[idx];
  const image = '/research/conpot_' + current[0] + '.webp';
  return (
    <>
      <div className="panel">
        <h3>What the honeypots recorded</h3>
        <Selectors
          items={['Dionaea', 'Kippo', 'Conpot']}
          index={n}
          pick={choose}
        />
        <dl className="ratings">
          {[
            'Detection capability',
            'Log completeness',
            'Ease of setup',
            'Resource usage',
            'Data storage',
          ].map((item, i) => (
            <div key={item}>
              <dt>{item}</dt>
              <dd>{ratings[n][i]}</dd>
            </div>
          ))}
        </dl>
        <p aria-live="polite">
          {
            [
              'The network logs were the most detailed. Peak CPU usage reached 74.7% in the lab.',
              'Session transcripts gave us context about SSH activity with little overhead.',
              'The industrial service logs missed the file activity visible on the host.',
            ][n]
          }
        </p>
        <small>
          Qualitative ratings from our lab report, page 8. Higher resource usage
          means greater overhead.
        </small>
      </div>
      <div className="panel">
        <h3>Conpot evidence gallery</h3>
        <Selectors items={evidence.map((e) => e[1])} index={idx} pick={pick} />
        <button
          className="evidence"
          aria-label={'Enlarge ' + current[1]}
          onClick={() => dlg.current?.showModal()}
        >
          <img src={image} alt={current[1]} />
          <ZoomIn />
        </button>
        <p aria-live="polite">{current[2]}</p>
        <dialog className="zoom" ref={dlg} aria-label="Lab evidence">
          <div>
            <h3>{current[1]}</h3>
            <button
              className="icon"
              aria-label="Close screenshot"
              onClick={() => dlg.current?.close()}
            >
              <X />
            </button>
          </div>
          <figure>
            <img src={image} alt={current[2]} />
          </figure>
          <p>{current[2]}</p>
        </dialog>
      </div>
    </>
  );
}
const axes = [
  'Compliance leadership',
  'Transparency tools',
  'Industry compliance',
  'User empowerment',
  'Privacy automation',
  'Scalability',
  'Ethical AI',
  'Security',
  'Data sovereignty',
];
const providers = ['AWS', 'Azure', 'Google Cloud', 'IBM Cloud'];
// Visual transcription of the original nine-axis plot (Figure 9).
const psi = [
  [8, 7, 7, 7, 8, 9, 6, 9, 8],
  [9, 8, 8, 9, 9, 8, 9, 8, 8],
  [8, 10, 7, 9, 8, 9, 8, 9, 8],
  [9, 7, 9, 8, 8, 9, 8, 9, 9],
];
const pt = (v: number, i: number) => [
  v * 13 * Math.cos((i * 2 * Math.PI) / 9),
  -v * 13 * Math.sin((i * 2 * Math.PI) / 9),
];
const polygon = (row: number[]) =>
  row.map((n, i) => pt(n, i).join(',')).join(' ');
function Privacy() {
  const [n, pick] = useState(0);
  return (
    <div className="panel">
      <h3>Privacy Strength Index</h3>
      <Selectors items={providers} index={n} pick={pick} />
      <div className="radar">
        <svg
          viewBox="-165 -165 330 330"
          role="img"
          aria-label={providers[n] + ' privacy ratings out of 10'}
        >
          {[2, 4, 6, 8, 10].map((r) => (
            <polygon
              key={r}
              points={polygon(axes.map(() => r))}
              fill="none"
              stroke="var(--border)"
            />
          ))}
          {axes.map((name, i) => (
            <g key={name}>
              <line
                x2={pt(10, i)[0]}
                y2={pt(10, i)[1]}
                stroke="var(--border)"
              />
              <text
                x={pt(11.5, i)[0]}
                y={pt(11.5, i)[1] + 5}
                textAnchor="middle"
                fontSize="14"
                fill="var(--muted)"
              >
                {i + 1}
              </text>
            </g>
          ))}
          <motion.polygon
            fill="var(--tint)"
            stroke="var(--primary)"
            strokeWidth={2}
            animate={{ points: polygon(psi[n]) }}
            initial={false}
            points={polygon(psi[n])}
          />
          {psi[n].map((v, i) => (
            <circle
              key={i}
              cx={pt(v, i)[0]}
              cy={pt(v, i)[1]}
              r={4}
              fill="var(--second)"
            />
          ))}
        </svg>
        <ol aria-live="polite">
          {axes.map((a, i) => (
            <li key={a}>
              {a}
              <strong>{psi[n][i]}/10</strong>
            </li>
          ))}
        </ol>
      </div>
      <small>
        Approximate ratings read from the original chart. The research paper
        includes all four providers on the same axes.
      </small>
      <Trend provider={n} />
      <div className="trend">
        <h3>Industry examples</h3>
        <Steps
          data={[
            [
              'Healthcare',
              'The healthcare case examined how access roles can limit who sees patient records during collaboration.',
            ],
            [
              'Finance',
              'The finance example focused on audit trails and accountability when teams share sensitive records.',
            ],
            [
              'Government',
              'The government case explored access requirements and encryption for sensitive information.',
            ],
            [
              'Retail',
              'The retail example examined how anonymization and encryption can limit exposure of customer information in analytics.',
            ],
            [
              'Energy',
              'The energy case focused on monitoring and encryption during real-time data processing.',
            ],
          ]}
        />
      </div>
    </div>
  );
}
const other: Record<string, { title: string; items: string[][] }> = {
  ai: {
    title: 'How VulnX-Scanner compares reports',
    items: [
      [
        'Import reports',
        'The dashboard and API accept Markdown, JSON and CSV reports. Each tool can use its own format for the file path, location and description.',
      ],
      [
        'Align findings',
        'VulnX-Scanner standardizes file paths, removes duplicates and fills gaps in labels such as CWE, OWASP Top 10 and MITRE ATT&CK.',
      ],
      [
        'Match reports',
        'Fuzzy matching groups similar findings across tools. An optional language model compares the meaning of descriptions when the wording differs. The dashboard separates shared findings from those unique to one tool.',
      ],
      [
        'Evaluate results',
        'I compared precision, recall and F1 scores on Juliet (C/C++) and OWASP BenchmarkPython. I also tracked runtime, token usage and estimated cost to see what each comparison required.',
      ],
    ],
  },
  apt: {
    title: 'From samples to model comparison',
    items: [
      [
        'Research scope',
        'The research covered 40 APT groups. That number describes the groups studied, not a count of successful attributions.',
      ],
      [
        'Features',
        'We represented samples through patterns of operation codes, which describe the operations performed by machine instructions.',
      ],
      [
        'Models',
        'The evaluation included support vector machines, k-nearest neighbors, decision trees and deep learning. The repository contains the project submissions.',
      ],
    ],
  },
  toolkit: {
    title: 'Inside the toolkit',
    items: [
      [
        'Collection',
        'The opening checklist helps staff identify the client records they need and the approved method of receiving them.',
      ],
      [
        'Handling',
        'The data handling guide covers access, storage, transmission and disposal across the life of a client file.',
      ],
      [
        'Phishing',
        'The credential protection guide helps staff assess unusual requests and recognize attempts to impersonate clients.',
      ],
      [
        'Incidents',
        'The response material helps teams organize their initial actions and reporting when they suspect a ransomware incident.',
      ],
    ],
  },
};
export function StudyPage({
  study: s,
  back,
}: {
  study: Study;
  back: () => void;
}) {
  const [copied, setCopied] = useState(false);
  const next = studies[(studies.indexOf(s) + 1) % studies.length];
  return (
    <article className="case shell">
      <div className="controls">
        <button className="textlink" onClick={back}>
          <Layers />
          Back to projects
        </button>
        <button
          className="textlink"
          onClick={async () => {
            try {
              await navigator.clipboard.writeText(location.href);
              setCopied(true);
              setTimeout(() => setCopied(false), 1700);
            } catch {
              window.prompt('Project URL', location.href);
            }
          }}
        >
          {copied ? <Check /> : <Link2 />}
          {copied ? 'Link copied' : 'Copy link'}
        </button>
      </div>
      <div className="mast">
        <div>
          <small>{s.context}</small>
          <h1 id="case-title" tabIndex={-1}>
            {s.title}
            <span>.</span>
          </h1>
          <div className="tags">
            {s.tags.map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </div>
        <Artwork id={s.id} />
      </div>
      <div className="read">
        <h2>{s.question}</h2>
        <p>{s.work}</p>
        {s.credit && <div className="credit">{s.credit}</div>}
        {s.links.length > 0 && (
          <div className="actions">
            {s.links.map(([title, url], i) => (
              <a
                key={url}
                className={'button ' + (!i ? 'primary' : '')}
                target="_blank"
                rel="noreferrer"
                href={url}
              >
                {url.startsWith('/') ? <FileText /> : <ExternalLink />}
                {title}
              </a>
            ))}
          </div>
        )}
        {s.id === 'slidetrap' ? (
          <Phishing />
        ) : s.id === 'ryuk' ? (
          <Honeypots />
        ) : s.id === 'cloud' ? (
          <Privacy />
        ) : (
          <div className="panel">
            <h3>{other[s.id].title}</h3>
            <Steps data={other[s.id].items} />
          </div>
        )}
        <h2>{s.id === 'ai' ? 'What I learned' : 'Findings'}</h2>
        <p>{s.finding}</p>
        {(s.id === 'ai' || s.id === 'slidetrap') && (
          <Review ai={s.id === 'ai'} />
        )}
        <h2>Scope and limitations</h2>
        <p>{s.limit}</p>
        <div className="next">
          <small>Next project</small>
          <a href={'#project/' + next.id}>{next.title}</a>
        </div>
      </div>
    </article>
  );
}
