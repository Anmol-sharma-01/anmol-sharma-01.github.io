'use client';
import { useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';
const comparisons = [
  [
    'Email in logs',
    'Both tools',
    'The LLM reports “Customer email appears in diagnostics.” The SAST tool reports “Personal data written to log.” Both point to the same line in the same file.',
    'Count one shared finding. Both descriptions refer to the same email field and log entry. The reports agree, but a reviewer still needs to check the evidence.',
  ],
  [
    'Account roles',
    'LLM only',
    'The LLM flags a role that appears to grant extra permissions. The static analysis report has no matching entry.',
    'Keep this as a finding unique to the LLM. The reviewer needs the approved role definition to decide whether those permissions are appropriate.',
  ],
  [
    'Test identifier',
    'SAST only',
    'The static analysis tool flags a personal identifier in a test file. The LLM report has no corresponding entry.',
    'Keep this as a finding unique to the SAST tool. The test data documentation confirms that the identifier is fictional, so the reviewer can mark it as a false positive.',
  ],
];
const soc = [
  [
    'Sign-in page',
    'High',
    'A slide links to a page that requests Microsoft credentials. The final web address belongs to a third-party site.',
    'Treat the page as suspected phishing. Preserve the message and destination details, then check whether any recipients submitted information.',
  ],
  [
    'Shared address',
    'Medium',
    'Several unrelated sites use the address associated with the sign-in page. No other connection between the sites is visible.',
    'Limit the finding to the specific destination. Shared hosting is insufficient evidence to label neighboring sites malicious.',
  ],
  [
    'Certificate',
    'Low',
    'The page uses a valid wildcard certificate covering the hosting platform.',
    'A valid certificate does not establish who controls the page or whether the login request is legitimate. Keep this as context for the case.',
  ],
];
export function Review({ ai }: { ai: boolean }) {
  const rows = ai ? comparisons : soc;
  const [selected, pick] = useState(0);
  const [reviewed, setReviewed] = useState<number[]>([]);
  const row = rows[selected];
  const done = reviewed.includes(selected);
  return (
    <div className="panel">
      <small className="demo">Interactive simulation · Illustrative data</small>
      <h3>{ai ? 'Compare two reports' : 'SOC alert triage'}</h3>
      <p>
        {ai
          ? 'Explore three fictional findings from an LLM and a SAST tool. Select each finding to see how a reviewer would interpret the overlap.'
          : 'Explore three example alerts inspired by the phishing exercise. Review the evidence before opening each assessment.'}
      </p>
      <div className="queue">
        <div>
          {rows.map(([title, label], i) => (
            <button
              key={title}
              aria-pressed={selected === i}
              onClick={() => pick(i)}
            >
              <span>
                {title}
                {reviewed.includes(i) && (
                  <Check size={16} aria-label="Reviewed" />
                )}
              </span>
              <small>{ai ? label : label + ' priority'}</small>
            </button>
          ))}
        </div>
        <section aria-live="polite">
          <strong>{row[0]}</strong>
          <p>{row[2]}</p>
          {done ? (
            <div className="note">
              <strong>Analyst assessment</strong>
              <p>{row[3]}</p>
            </div>
          ) : (
            <button
              className="button small"
              onClick={() => setReviewed([...reviewed, selected])}
            >
              Show assessment
            </button>
          )}
        </section>
      </div>
      <div className="counter">
        <span>{reviewed.length} of 3 reviewed</span>
        <button
          onClick={() => {
            setReviewed([]);
            pick(0);
          }}
        >
          <RotateCcw size={15} />
          Reset
        </button>
      </div>
    </div>
  );
}
const history = [
  [5, 10, 15, 20, 27, 35, 40, 47, 55, 63],
  [4, 8, 12, 18, 24, 30, 36, 42, 49, 57],
  [3, 6, 10, 14, 19, 25, 31, 37, 44, 52],
  [4, 8, 14, 20, 27, 35, 43, 50, 58, 65],
];
const providers = ['AWS', 'Azure', 'Google Cloud', 'IBM Cloud'];
export function Trend({ provider: n }: { provider: number }) {
  const [index, choose] = useState(9);
  return (
    <div className="trend">
      <h3>Compliance certifications</h3>
      <p aria-live="polite">
        {providers[n]} · {2015 + index} · {history[n][index]} certifications
      </p>
      <svg
        viewBox="-5 0 370 115"
        role="img"
        aria-label={
          'Certification counts for ' + providers[n] + ' from 2015 to 2024'
        }
      >
        {[10, 40, 70, 100].map((y) => (
          <line x2="360" y1={y} y2={y} key={y} stroke="var(--border)" />
        ))}
        <polyline
          points={history[n]
            .map((v, i) => [40 * i, 106 - v * 1.5].join(','))
            .join(' ')}
          stroke="var(--primary)"
          strokeWidth="2"
          fill="none"
        />
        {history[n].map((v, i) => (
          <circle
            key={i}
            cx={40 * i}
            cy={106 - v * 1.5}
            r={index === i ? 5 : 2.2}
            fill={index === i ? 'var(--second)' : 'var(--primary)'}
          />
        ))}
      </svg>
      <input
        aria-label="Certification year"
        aria-valuetext={String(2015 + index)}
        type="range"
        min={0}
        max={9}
        value={index}
        onChange={(e) => choose(+e.target.value)}
      />
      <div className="counter">
        <span>2015</span>
        <span>2024</span>
      </div>
      <small>
        Historical counts as recorded in Table IV of our paper. Counts alone
        cannot establish the scope or effectiveness of privacy controls.
      </small>
    </div>
  );
}
