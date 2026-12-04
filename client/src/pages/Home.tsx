import {
  ArrowUpRight,
  Check,
  ChevronDown,
  Code2,
  Command,
  ExternalLink,
  Gamepad2,
  GitCompare,
  Info,
  Layers3,
  Package,
  RotateCcw,
  Search,
  Server,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Terminal,
  Users,
  X,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  audienceOptions,
  distros,
  experienceOptions,
  goalOptions,
  type Distro,
  type Experience,
} from "@/data/distros";

type FilterKey = "audience" | "goal" | "experience";

const experienceTone: Record<Experience, string> = {
  Beginner: "beginner",
  Intermediate: "intermediate",
  Advanced: "advanced",
};

const audienceIcon = (key: string) => {
  if (key.includes("security")) return ShieldCheck;
  if (key.includes("developers")) return Code2;
  if (key.includes("admins")) return Server;
  if (key.includes("power")) return Terminal;
  if (key.includes("desktop")) return Gamepad2;
  return Users;
};

function LogoMark() {
  return (
    <div className="logo-mark" aria-hidden="true">
      <span />
      <span />
      <span />
    </div>
  );
}

function ExperienceBadge({ level }: { level: Experience }) {
  return (
    <span className={`experience-badge ${experienceTone[level]}`}>
      <span className="level-dots" aria-hidden="true">
        <i />
        <i />
        <i />
      </span>
      {level}
    </span>
  );
}

function DistroGlyph({ distro }: { distro: Distro }) {
  return (
    <div className="distro-glyph" style={{ "--glyph": distro.accent } as React.CSSProperties}>
      <span>{distro.name === "elementary OS" ? "e" : distro.name.slice(0, 1)}</span>
    </div>
  );
}

function FilterSelect({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { key: string; label: string }[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="filter-select">
      <span>{label}</span>
      <span className="select-wrap">
        <select value={value} onChange={(event) => onChange(event.target.value)} aria-label={label}>
          <option value="all">All {label.toLowerCase()}</option>
          {options.map((option) => (
            <option value={option.key} key={option.key}>
              {option.label}
            </option>
          ))}
        </select>
        <ChevronDown size={15} aria-hidden="true" />
      </span>
    </label>
  );
}

function DistroCard({
  distro,
  isCompared,
  onOpen,
  onCompare,
}: {
  distro: Distro;
  isCompared: boolean;
  onOpen: (distro: Distro) => void;
  onCompare: (id: string) => void;
}) {
  const Icon = audienceIcon(distro.audienceKey);
  return (
    <article className="distro-card">
      <div className="card-topline">
        <DistroGlyph distro={distro} />
        <div className="card-ident">
          <div className="card-kicker">{distro.family}</div>
          <h3>{distro.name}</h3>
        </div>
        <button className={`compare-toggle ${isCompared ? "is-selected" : ""}`} onClick={() => onCompare(distro.id)} aria-pressed={isCompared}>
          {isCompared ? <Check size={15} /> : <GitCompare size={15} />}
          <span>{isCompared ? "Added" : "Compare"}</span>
        </button>
      </div>
      <div className="card-meta-row">
        <ExperienceBadge level={distro.experience} />
        <span className="icon-label"><Icon size={14} /> {distro.tags[0]}</span>
      </div>
      <p className="card-summary">{distro.summary}</p>
      <div className="card-tag-row">
        {distro.tags.slice(0, 3).map((tag) => <span className="micro-tag" key={tag}>{tag}</span>)}
      </div>
      <div className="card-footer">
        <button className="text-button" onClick={() => onOpen(distro)}>View profile <ArrowUpRight size={15} /></button>
        <a className="source-link" href={distro.officialUrl} target="_blank" rel="noreferrer">Official site <ExternalLink size={13} /></a>
      </div>
    </article>
  );
}

function DetailModal({ distro, onClose, onCompare, compared }: { distro: Distro; onClose: () => void; onCompare: () => void; compared: boolean }) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKeyDown);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [onClose]);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => event.target === event.currentTarget && onClose()}>
      <div className="detail-modal" role="dialog" aria-modal="true" aria-labelledby="detail-title">
        <button className="close-button" onClick={onClose} aria-label="Close details"><X size={18} /></button>
        <div className="modal-heading">
          <DistroGlyph distro={distro} />
          <div>
            <div className="card-kicker">{distro.family} · {distro.release}</div>
            <h2 id="detail-title">{distro.name}</h2>
            <div className="modal-badges"><ExperienceBadge level={distro.experience} /> {distro.tags.map((tag) => <span className="micro-tag" key={tag}>{tag}</span>)}</div>
          </div>
        </div>
        <p className="modal-summary">{distro.summary}</p>
        <div className="modal-grid">
          <div className="detail-block"><span className="detail-label"><Layers3 size={14} /> Technical base</span><strong>{distro.base}</strong></div>
          <div className="detail-block"><span className="detail-label"><Package size={14} /> Package manager</span><strong>{distro.packageManager}</strong></div>
          <div className="detail-block detail-wide"><span className="detail-label"><Users size={14} /> Best for</span><strong>{distro.audience}</strong></div>
          <div className="detail-block detail-wide"><span className="detail-label"><Sparkles size={14} /> The goal</span><strong>{distro.goal}</strong></div>
        </div>
        <div className="modal-lower">
          <div>
            <div className="section-label">Why people choose it</div>
            <ul className="strength-list">{distro.strengths.map((item) => <li key={item}><Check size={15} />{item}</li>)}</ul>
          </div>
          <div className="tradeoff"><div className="section-label">Know before you choose</div><p>{distro.tradeoffs}</p></div>
        </div>
        <div className="modal-actions">
          <button className={`primary-button ${compared ? "is-active" : ""}`} onClick={onCompare}>{compared ? <Check size={16} /> : <GitCompare size={16} />}{compared ? "In comparison" : "Add to comparison"}</button>
          <a className="secondary-button" href={distro.officialUrl} target="_blank" rel="noreferrer">Open official site <ExternalLink size={15} /></a>
          <a className="source-citation" href={distro.sourceUrl} target="_blank" rel="noreferrer">Source & context</a>
        </div>
      </div>
    </div>
  );
}

function Comparison({ items, onRemove }: { items: Distro[]; onRemove: (id: string) => void }) {
  if (items.length < 2) return null;
  return (
    <section className="comparison-section" id="compare">
      <div className="section-heading compact-heading">
        <div><div className="section-eyebrow">Side by side · advanced view</div><h2>Compare the trade-offs</h2><p>Put the practical details next to each other before you commit to a download.</p></div>
        <span className="comparison-count">{items.length} of 3 selected</span>
      </div>
      <div className="comparison-table-wrap">
        <table className="comparison-table">
          <thead><tr><th>Signal</th>{items.map((item) => <th key={item.id}><div className="table-distro"><DistroGlyph distro={item} /><span>{item.name}</span><button onClick={() => onRemove(item.id)} aria-label={`Remove ${item.name}`}><X size={13} /></button></div></th>)}</tr></thead>
          <tbody>
            <tr><td>Experience</td>{items.map((item) => <td key={item.id}><ExperienceBadge level={item.experience} /></td>)}</tr>
            <tr><td>Base</td>{items.map((item) => <td key={item.id}><strong>{item.base}</strong></td>)}</tr>
            <tr><td>Packages</td>{items.map((item) => <td key={item.id}>{item.packageManager}</td>)}</tr>
            <tr><td>Release model</td>{items.map((item) => <td key={item.id}>{item.release}</td>)}</tr>
            <tr><td>Best for</td>{items.map((item) => <td key={item.id} className="table-copy">{item.audience}</td>)}</tr>
            <tr><td>Primary goal</td>{items.map((item) => <td key={item.id} className="table-copy">{item.goal}</td>)}</tr>
            <tr className="comparison-pros-row"><td><span className="table-signal positive">+ Pros</span></td>{items.map((item) => <td key={item.id}><ul className="table-list">{item.strengths.map((strength) => <li key={strength}><Check size={13} />{strength}</li>)}</ul></td>)}</tr>
            <tr className="comparison-cons-row"><td><span className="table-signal caution">− Cons</span></td>{items.map((item) => <td key={item.id} className="table-copy table-cons">{item.tradeoffs}</td>)}</tr>
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function Home() {
  const [query, setQuery] = useState("");
  const [audience, setAudience] = useState("all");
  const [goal, setGoal] = useState("all");
  const [experience, setExperience] = useState<Experience | "all">("all");
  const [selected, setSelected] = useState<Distro | null>(null);
  const [compareIds, setCompareIds] = useState<string[]>([]);

  const filtered = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    return distros.filter((distro) => {
      const searchable = [distro.name, distro.summary, distro.family, distro.base, distro.tags.join(" ")].join(" ").toLowerCase();
      return (!normalized || searchable.includes(normalized))
        && (audience === "all" || distro.audienceKey.includes(audience))
        && (goal === "all" || distro.goalKey.includes(goal))
        && (experience === "all" || distro.experience === experience);
    });
  }, [query, audience, goal, experience]);

  const compared = useMemo(() => compareIds.map((id) => distros.find((distro) => distro.id === id)).filter(Boolean) as Distro[], [compareIds]);
  const activeFilterCount = [audience !== "all", goal !== "all", experience !== "all"].filter(Boolean).length;

  const clearFilters = () => { setQuery(""); setAudience("all"); setGoal("all"); setExperience("all"); };
  const toggleCompare = (id: string) => setCompareIds((current) => current.includes(id) ? current.filter((item) => item !== id) : current.length < 3 ? [...current, id] : current);

  return (
    <div className="atlas-shell">
      <header className="site-header">
        <a className="brand" href="#top" aria-label="Linux Distro Atlas home"><LogoMark /><span>Linux Distro <b>Atlas</b></span></a>
        <nav className="top-nav" aria-label="Main navigation"><a href="#explore">Explore</a><a href="#method">How to read this</a>{compared.length > 1 && <a href="#compare">Compare <span className="nav-count">{compared.length}</span></a>}</nav>
        <div className="header-shortcut"><Command size={14} /> <span>Linux, mapped</span></div>
      </header>

      <main id="top">
        <section className="hero-section">
          <div className="hero-copy">
            <div className="eyebrow"><span className="live-dot" /> CURATED FIELD GUIDE <span className="eyebrow-line" /> {distros.length} DISTROS</div>
            <h1>Find the Linux<br /><em>that fits.</em></h1>
            <p className="hero-lede">A clearer way to choose your next operating system. Browse popular distributions by who they serve, what they’re built for, and how much Linux you want to own.</p>
            <div className="hero-actions"><a className="primary-button hero-button" href="#explore">Start exploring <ArrowUpRight size={17} /></a><a className="quiet-link" href="#method">Read the signals <ChevronDown size={15} /></a></div>
          </div>
          <div className="hero-orbit" aria-hidden="true">
            <div className="orbit orbit-one" /><div className="orbit orbit-two" /><div className="orbit orbit-three" />
            <div className="orbit-core"><Terminal size={30} /><span>open source<br />by design</span></div>
            <span className="orbit-label label-one">desktop</span><span className="orbit-label label-two">server</span><span className="orbit-label label-three">security</span>
          </div>
        </section>

        <section className="signal-strip" aria-label="Catalog summary">
          <div><strong>{distros.length}</strong><span>popular picks</span></div><div><strong>7</strong><span>use-case lanes</span></div><div><strong>3</strong><span>experience levels</span></div><div className="signal-note"><Info size={15} /><span>Profiles are concise guides, not rankings.</span></div>
        </section>

        <section className="explorer-section" id="explore">
          <div className="section-heading">
            <div><div className="section-eyebrow">The explorer</div><h2>Choose your starting point</h2><p>Filter the field by intent. The right distro is usually the one whose defaults match your day-to-day.</p></div>
            <div className="result-counter"><span className="result-number">{filtered.length.toString().padStart(2, "0")}</span><span>matching profiles</span></div>
          </div>
          <div className="explorer-layout">
            <aside className="filter-panel">
              <div className="filter-panel-title"><SlidersHorizontal size={16} /><span>Refine the field</span>{activeFilterCount > 0 && <span className="filter-count">{activeFilterCount}</span>}</div>
              <label className="search-box"><Search size={17} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search by name, use, or tag…" /><span className="search-key">/</span></label>
              <FilterSelect label="Audience" value={audience} options={audienceOptions} onChange={setAudience} />
              <FilterSelect label="Goal" value={goal} options={goalOptions} onChange={setGoal} />
              <FilterSelect label="Experience" value={experience} options={experienceOptions} onChange={(value) => setExperience(value as Experience | "all")} />
              <div className="quick-filter-group">
                <span className="quick-filter-label">Quick lens</span>
                <button className={`quick-filter ${goal === "gaming" ? "is-active" : ""}`} onClick={() => setGoal(goal === "gaming" ? "all" : "gaming")} aria-pressed={goal === "gaming"}>
                  <Gamepad2 size={14} /> Gaming &amp; creators
                </button>
              </div>
              {activeFilterCount > 0 || query ? <button className="reset-button" onClick={clearFilters}><RotateCcw size={14} /> Reset all filters</button> : <div className="filter-tip"><Sparkles size={15} /><span>Try “gaming”, “server”, or “beginner”.</span></div>}
            </aside>
            <div className="results-column">
              <div className="results-toolbar"><span>Showing <strong>{filtered.length}</strong> of {distros.length}</span><span className="toolbar-hint">Profiles ordered for discovery</span></div>
              {filtered.length > 0 ? <div className="distro-grid">{filtered.map((distro) => <DistroCard key={distro.id} distro={distro} isCompared={compareIds.includes(distro.id)} onOpen={setSelected} onCompare={toggleCompare} />)}</div> : <div className="empty-state"><div className="empty-icon"><Search size={22} /></div><h3>No profiles match that lens.</h3><p>Try removing a filter or searching for a broader use case.</p><button className="secondary-button" onClick={clearFilters}>Reset the explorer <RotateCcw size={15} /></button></div>}
            </div>
          </div>
        </section>

        {compared.length > 0 && <div className="compare-dock"><div className="compare-dock-copy"><GitCompare size={17} /><span><strong>{compared.length}</strong> selected for comparison</span></div><div className="dock-items">{compared.map((item) => <button key={item.id} className="dock-item" onClick={() => toggleCompare(item.id)}><DistroGlyph distro={item} /><span>{item.name}</span><X size={13} /></button>)}</div>{compared.length > 1 ? <a className="primary-button dock-button" href="#compare">Compare now <ArrowUpRight size={15} /></a> : <span className="dock-hint">Add one more to compare</span>}</div>}

        <Comparison items={compared} onRemove={toggleCompare} />

        <section className="method-section" id="method">
          <div className="method-note"><div className="section-eyebrow">How to read this atlas</div><h2>Defaults matter more<br />than distro tribalism.</h2><p>Every profile is organized around a practical question: who is it for, what job does it make easier, and how much configuration does it ask of you?</p><a className="text-button" href="https://www.linuxfoundation.org/" target="_blank" rel="noreferrer">Explore the Linux ecosystem <ArrowUpRight size={15} /></a></div>
          <div className="method-cards"><div className="method-card"><span>01</span><strong>Audience</strong><p>The people and workflows the project explicitly supports.</p></div><div className="method-card"><span>02</span><strong>Goal</strong><p>The problem the distro’s defaults try to solve first.</p></div><div className="method-card"><span>03</span><strong>Experience</strong><p>A plain-language estimate of how much ownership you’ll have.</p></div></div>
        </section>
      </main>

      <footer className="site-footer"><div className="brand footer-brand"><LogoMark /><span>Linux Distro <b>Atlas</b></span></div><span>Built for curious humans · Sources link to each project</span><a href="#top">Back to top <ArrowUpRight size={14} /></a></footer>
      {selected && <DetailModal distro={selected} compared={compareIds.includes(selected.id)} onClose={() => setSelected(null)} onCompare={() => toggleCompare(selected.id)} />}
    </div>
  );
}
