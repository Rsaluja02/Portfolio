import { RiReactjsLine, RiJavascriptFill } from "react-icons/ri";
import { BiLogoPython } from "react-icons/bi";
import { FaDatabase } from "react-icons/fa";
import { PRODUCT_SKILLS } from "../constants";

const TECH_ITEMS = [
	{ name: "Python", Icon: BiLogoPython },
	{ name: "REST APIs", Icon: FaDatabase },
	{ name: "React", Icon: RiReactjsLine },
	{ name: "JavaScript", Icon: RiJavascriptFill },
	{ name: "Figma", Icon: null },
	{ name: "Jira", Icon: null },
	{ name: "Lovable / Claude Code", Icon: null },
	{ name: "RICE Prioritization", Icon: null },
];

const Technologies = () => {
	return (
		<section id="skills" aria-labelledby="skills-heading" className="py-20 overflow-x-clip">
			<div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
				<h2 id="skills-heading" className="text-3xl md:text-4xl font-bold tracking-tight">
					Capabilities<span className="square-dot" aria-hidden="true" />
				</h2>
				<span className="font-mono-label text-xs text-[var(--muted)]">
					PRODUCT STRATEGY · TECHNICAL FLUENCY
				</span>
			</div>

			{/* Tilted 2-row marquee carousel with eased fade mask */}
			<div className="marquee-wrap overflow-hidden -rotate-1 py-4 space-y-4 eased-fade-mask">
				<div className="animate-marquee-left gap-3">
					{PRODUCT_SKILLS.map((skill, idx) => (
						<span
							key={`p-${idx}`}
							className="shrink-0 border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)]">
							{skill}
						</span>
					))}
					{PRODUCT_SKILLS.map((skill, idx) => (
						<span
							key={`p-dup-${idx}`}
							aria-hidden="true"
							className="shrink-0 border border-[var(--border)] bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)]">
							{skill}
						</span>
					))}
				</div>

				<div className="animate-marquee-right gap-3">
					{TECH_ITEMS.map(({ name, Icon }, idx) => (
						<span
							key={`t-${idx}`}
							className="shrink-0 inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--surface-alt)] px-5 py-2.5 font-mono-label text-xs text-[var(--text)]">
							{Icon && <Icon aria-hidden="true" className="text-base text-[var(--muted)]" />}
							{name}
						</span>
					))}
					{TECH_ITEMS.map(({ name, Icon }, idx) => (
						<span
							key={`t-dup-${idx}`}
							aria-hidden="true"
							className="shrink-0 inline-flex items-center gap-2.5 border border-[var(--border)] bg-[var(--surface-alt)] px-5 py-2.5 font-mono-label text-xs text-[var(--text)]">
							{Icon && <Icon aria-hidden="true" className="text-base text-[var(--muted)]" />}
							{name}
						</span>
					))}
				</div>
			</div>
		</section>
	);
};

export default Technologies;
