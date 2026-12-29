import { useRef, useState } from 'react';
import { Terminal as TerminalIcon, Copy, RotateCcw } from 'lucide-react';
import SectionTitle from './SectionTitle.jsx';
import { profile, projects, skillGroups, experience } from '../data/portfolio.js';

const helpText = ['Available commands:', 'help     Show available commands', 'about    A short introduction', 'skills   List technical skill groups', 'projects List featured projects', 'experience Show internship details', 'contact  Show contact information', 'clear    Clear the terminal'];

export default function DeveloperTerminal() {
  const [lines, setLines] = useState([{ kind: 'output', text: 'Welcome to tanmay.dev — type “help” to explore.' }]);
  const [command, setCommand] = useState('');
  const inputRef = useRef(null);

  const runCommand = value => {
    const cmd = value.trim().toLowerCase();
    if (!cmd) return;
    if (cmd === 'clear') { setLines([]); setCommand(''); return; }
    let output;
    if (cmd === 'help') output = helpText;
    else if (cmd === 'about') output = [`${profile.name} — ${profile.role}.`, profile.intro];
    else if (cmd === 'skills') output = skillGroups.map(group => `${group.name}: ${group.skills.map(skill => skill.name).join(', ')}`);
    else if (cmd === 'projects') output = projects.map(project => `${project.title} — ${project.status}`);
    else if (cmd === 'experience') output = experience.flatMap(item => [`${item.role} @ ${item.company} (${item.period})`, ...item.points.map(point => `• ${point}`)]);
    else if (cmd === 'contact') output = [`Email: ${profile.email}`, `Phone: ${profile.phone}`, `GitHub: ${profile.github}`];
    else output = [`Command not found: ${cmd}`, 'Type “help” to see available commands.'];
    setLines(prev => [...prev, { kind: 'command', text: `$ ${value.trim()}` }, ...output.map(text => ({ kind: 'output', text }))].slice(-32));
    setCommand('');
  };

  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(profile.email); setLines(prev => [...prev, { kind: 'output', text: 'Email address copied to clipboard.' }]); }
    catch { setLines(prev => [...prev, { kind: 'output', text: `Email: ${profile.email}` }]); }
  };

  return (
    <section className="section terminal-section" id="playground">
      <div className="container">
        <SectionTitle eyebrow="Developer playground" title="A little terminal magic." description="Try a few commands to explore my profile. This is a small interactive portfolio feature, not a real system shell." />
        <div className="terminal-window reveal" onClick={() => inputRef.current?.focus()}>
          <div className="terminal-topbar"><div className="terminal-lights"><i /><i /><i /></div><div className="terminal-title"><TerminalIcon size={14} /> tanmay@portfolio:~</div><div className="terminal-tools"><button onClick={event => { event.stopPropagation(); copyEmail(); }} title="Copy email"><Copy size={14} /></button><button onClick={event => { event.stopPropagation(); setLines([{ kind: 'output', text: 'Terminal reset. Type “help” to start.' }]); }} title="Reset terminal"><RotateCcw size={14} /></button></div></div>
          <div className="terminal-output" aria-live="polite">
            {lines.map((line, index) => <div key={`${index}-${line.text}`} className={`terminal-line ${line.kind}`}>{line.text}</div>)}
            <form className="terminal-input-row" onSubmit={event => { event.preventDefault(); runCommand(command); }}>
              <span>$</span><input ref={inputRef} value={command} onChange={event => setCommand(event.target.value)} autoComplete="off" spellCheck="false" aria-label="Terminal command" placeholder="type a command and press enter" />
            </form>
          </div>
          <div className="terminal-footer"><span>INTERACTIVE PROFILE</span><span>CLIENT-SIDE DEMO · SAFE COMMANDS ONLY</span></div>
        </div>
        <div className="terminal-hints"><span>Try:</span>{['help', 'about', 'skills', 'projects', 'experience', 'contact'].map(item => <button key={item} onClick={() => runCommand(item)}>{item}</button>)}</div>
      </div>
    </section>
  );
}
