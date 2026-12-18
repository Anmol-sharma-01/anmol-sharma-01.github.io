'use client';
import { useEffect, useRef, useState, type RefObject } from 'react';
import {
  CornerDownLeft,
  Terminal,
  X,
  ArrowUpRight,
  Download,
} from 'lucide-react';
import { studies, cv } from './cases';
import { profile } from './content';

type Item = { key: string; title: string; href?: string; keywords?: string };
const commands: Item[] = [
  { key: 'projects', title: 'Explore selected projects', href: '#work' },
  {
    key: 'resume',
    title: 'Download résumé as PDF',
    href: cv,
    keywords: 'cv résumé',
  },
  { key: 'skills', title: 'Technical skills', href: '#expertise' },
  { key: 'experience', title: 'Work experience', href: '#journey' },
  {
    key: 'whoami',
    title: 'About Anmol',
    href: '#about',
    keywords: 'about education',
  },
  {
    key: 'contact',
    title: 'Get in touch',
    href: '#contact',
    keywords: 'email',
  },
  { key: 'github', title: 'Open GitHub profile', href: profile.github },
  { key: 'home', title: 'Back to the top', href: '#top' },
  { key: 'help', title: 'How to use this terminal' },
];
const all = commands.concat(
  studies.map((s) => ({
    key: 'open ' + s.id,
    title: s.title,
    href: '#project/' + s.id,
    keywords: [s.category, s.caption, ...s.tags].join(' '),
  })),
);
const normalize = (s: string) =>
  s
    .toLowerCase()
    .trim()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export default function PortfolioTerminal({
  dialog,
  onProjects,
}: {
  dialog: RefObject<HTMLDialogElement | null>;
  onProjects: () => void;
}) {
  const [query, setQuery] = useState(''),
    [cursor, setCursor] = useState(0),
    [help, helpOpen] = useState(false);
  const field = useRef<HTMLInputElement>(null);
  const rows = useRef<HTMLDivElement>(null);
  const term = normalize(query).replace(/^[>$]\s*/, '');
  const matches = term
    ? all
        .filter((c) =>
          normalize([c.key, c.title, c.keywords].join(' ')).includes(term),
        )
        .sort(
          (a, b) =>
            Number(b.key.startsWith(term)) - Number(a.key.startsWith(term)),
        )
    : all;
  function reset() {
    setQuery('');
    setCursor(0);
    helpOpen(false);
    if (rows.current) rows.current.scrollTop = 0;
  }
  function run(item: Item) {
    if (!item.href) {
      reset();
      helpOpen(true);
      field.current?.focus();
      return;
    }
    if (item.href === '#work') onProjects();
    dialog.current?.close();
    if (item.href === cv || item.href === profile.github) {
      const a = document.createElement('a');
      a.href = item.href;
      if (item.href === cv) a.download = 'Anmol-Sharma-Resume.pdf';
      else {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      document.body.appendChild(a);
      a.click();
      a.remove();
    } else if (location.hash === item.href) {
      document.getElementById(item.href.slice(1))?.scrollIntoView();
      if (item.href.startsWith('#project/')) window.scrollTo(0, 0);
    } else location.hash = item.href;
  }
  useEffect(() => {
    rows.current?.children[cursor]?.scrollIntoView({
      block: 'nearest',
      behavior: 'instant',
    });
  }, [cursor]);
  return (
    <dialog
      ref={dialog}
      className="console"
      aria-label="Portfolio terminal"
      onClose={reset}
      onClick={(e) => {
        if (e.target === dialog.current) e.currentTarget.close();
      }}
    >
      <div>
        <div className="console-top">
          <Terminal size={18} /> <strong>Portfolio terminal</strong>
          <button
            className="icon"
            aria-label="Close terminal"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        <div className="prompt">
          <span aria-hidden="true">~ $</span>
          <input
            ref={field}
            autoFocus
            autoComplete="off"
            autoCapitalize="off"
            enterKeyHint="go"
            spellCheck={false}
            placeholder="Type a command or search projects"
            aria-label="Command or project"
            role="combobox"
            aria-controls="matches"
            aria-expanded="true"
            aria-autocomplete="list"
            aria-activedescendant={
              matches[cursor] ? 'choice-' + cursor : undefined
            }
            value={query}
            onChange={(e) => {
              reset();
              setQuery(e.target.value);
            }}
            onKeyDown={(e) => {
              if (e.nativeEvent.isComposing) return;
              if (e.key === 'Enter') {
                e.preventDefault();
                if (matches[cursor]) run(matches[cursor]);
              }
              if (
                (e.key === 'ArrowDown' || e.key === 'ArrowUp') &&
                matches.length
              ) {
                e.preventDefault();
                setCursor(
                  (i) =>
                    (i + (e.key === 'ArrowDown' ? 1 : -1) + matches.length) %
                    matches.length,
                );
              }
            }}
          />
        </div>
        {help && (
          <p role="status">
            Type a command and press Enter, or tap a row. Search by project or
            tool, like “VulnX” or “HoneyDrive”. Commands only navigate this
            portfolio or open the listed links.
          </p>
        )}
        <div
          id="matches"
          role="listbox"
          aria-label="Portfolio commands"
          ref={rows}
        >
          {matches.map((c, i) => (
            <div
              role="option"
              key={c.key}
              aria-selected={cursor === i}
              id={'choice-' + i}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => run(c)}
            >
              <code>{c.key}</code>
              <span>{c.title}</span>
              {c.href === cv ? (
                <Download />
              ) : c.href === profile.github ? (
                <ArrowUpRight />
              ) : (
                <CornerDownLeft />
              )}
            </div>
          ))}
        </div>
        {!matches.length && (
          <p role="status">No matches. Try “projects”, “skills” or “help”.</p>
        )}
        <div className="keys">
          <span>↑ ↓ &nbsp;Choose</span>
          <span>↵ &nbsp;Open</span>
          <span>Esc &nbsp;Close</span>
        </div>
      </div>
    </dialog>
  );
}
