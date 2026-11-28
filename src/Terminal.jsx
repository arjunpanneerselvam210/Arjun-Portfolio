"use strict";
import { useRef, useState } from "react";
import { ChevronRight, TerminalSquare, X } from "lucide-react";
import { education, personal, profiles, skills } from "./data";
const commands = ["help", "whoami", "about", "skills", "education", "leetcode", "github", "gfg", "codechef", "linkedin", "contact", "resume", "clear", "theme", "date", "exit"];
export default function Terminal({ toggleTheme, resume }) {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [lines, setLines] = useState([]);
  const history = useRef([]);
  const cursor = useRef(0);
  const output = useRef(null);
  const launch = useRef(null);
  function close() {
    setOpen(false);
    requestAnimationFrame(() => launch.current?.focus());
  }
  function run(raw) {
    const command = raw.trim().toLowerCase();
    if (!command) return;
    history.current.push(command);
    cursor.current = history.current.length;
    setInput("");
    const profile = profiles.find((profile2) => profile2.command === command);
    let result;
    if (profile || command === "linkedin") {
      window.open(profile?.url ?? personal.linkedin, "_blank", "noopener,noreferrer");
      result = "Opening " + (profile?.name ?? "LinkedIn") + "\u2026";
    } else {
      switch (command) {
        case "help":
          result = commands.join("  \xB7  ");
          break;
        case "whoami":
        case "about":
          result = personal.name + " \u2014 " + personal.introduction;
          break;
        case "skills":
          result = Object.entries(skills).map(([group, items]) => group + " \u2014 " + items.join(", ")).join("\n");
          break;
        case "education":
          result = education.map((item) => [item.institution, item.degree, item.detail, ...(item.results ?? item.exams.map(exam => [exam.name, exam.mark, exam.date].join("  ")))].join(" \xB7 ")).join("\n");
          break;
        case "contact":
          result = personal.email + "\n" + personal.location;
          break;
        case "resume":
          if (personal.resume) resume();
          result = personal.resume ? "Opening r\xE9sum\xE9\u2026" : "The r\xE9sum\xE9 is currently unavailable.";
          break;
        case "theme":
          toggleTheme();
          result = "Theme switched.";
          break;
        case "date":
          result = (/* @__PURE__ */ new Date()).toLocaleString();
          break;
        case "clear":
          setLines([]);
          return;
        case "exit":
          close();
          return;
        default:
          result = "Unknown command. Type help to see available commands.";
      }
    }
    setLines((previous) => [...previous, "$ " + command, result]);
    requestAnimationFrame(() => {
      if (output.current) output.current.scrollTop = output.current.scrollHeight;
    });
  }
  return <div className="glass terminal">
    <div className="terminal-bar"><span className="lights" aria-hidden="true"><i /><i /><i /></span><span>arjun@portfolio:~</span>{open && <button className="icon-button" aria-label="Close terminal" onClick={close}><X size={16} /></button>}</div>
    <div className="terminal-body">
      {open ? <>
        <div className="terminal-output" ref={output} role="log"><p>Type help to see available commands.</p>{lines.map((line, index) => <p key={index}>{line}</p>)}</div>
        <form onSubmit={(event) => {
    event.preventDefault();
    run(input);
  }}>
          <label htmlFor="command">arjun@portfolio:~$</label>
          <input id="command" autoFocus value={input} onChange={(event) => setInput(event.target.value)} autoComplete="off" spellCheck={false} onKeyDown={(event) => {
    if (event.key === "Tab" && input && !event.shiftKey) {
      const match = commands.find((command) => command !== input && command.startsWith(input.toLowerCase()));
      if (match) {
        event.preventDefault();
        setInput(match);
      }
    }
    if (event.key === "ArrowUp" || event.key === "ArrowDown") {
      event.preventDefault();
      cursor.current = Math.max(0, Math.min(history.current.length, cursor.current + (event.key === "ArrowUp" ? -1 : 1)));
      setInput(history.current[cursor.current] ?? "");
    }
  }} />
        </form>
        <div className="suggestions">{(input ? commands.filter((command) => command.startsWith(input.toLowerCase())) : ["help", "whoami", "skills"]).slice(0, 5).map((command) => <button key={command} onClick={() => run(command)}>{command}</button>)}</div>
      </> : <><TerminalSquare className="terminal-icon" size={34} /><h3>Developer Terminal</h3><p>Explore the portfolio from the command line.</p><button ref={launch} className="button" onClick={() => setOpen(true)}><ChevronRight size={16} /> Launch Terminal</button></>}
    </div>
  </div>;
}
