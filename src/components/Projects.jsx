import { CASE_STUDIES, PROJECTS } from "../constants";

const Projects = () => {
	return (
		<section aria-labelledby="case-studies" className="py-20">
			{/* ── Featured Case Study ── */}
			<div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
				<h2 id="case-studies" className="text-3xl md:text-4xl font-bold tracking-tight">
					Case Studies<span className="square-dot" aria-hidden="true" />
				</h2>
				<span className="font-mono-label text-xs text-[var(--muted)]">FEATURED PRD · 01</span>
			</div>

			<div className="mb-20 bg-[var(--surface)] shadow-[var(--shadow-tinted)]">
				{CASE_STUDIES.map((study, index) => (
					<div key={index} className="grid grid-cols-1 md:grid-cols-12 gap-8 p-6 md:p-8 items-center">
						{study.image && (
							<div className="md:col-span-5">
								<a
									href={study.link}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`Open ${study.title} PRD`}
									className="crop-frame block group">
									<img
										src={study.image}
										alt={`${study.title} cover`}
										loading="lazy"
										decoding="async"
										className="w-full h-auto object-cover group-hover:opacity-90 transition-opacity"
									/>
								</a>
							</div>
						)}
						<div className="md:col-span-7 space-y-4">
							<span className="inline-block font-mono-label text-xs uppercase tracking-wider text-highlight">
								Featured Case Study
							</span>
							<h3 className="text-2xl font-bold leading-snug text-[var(--text)]">
								{study.title}
							</h3>
							{study.subtitle && (
								<p className="text-sm font-semibold text-[var(--text)]">
									{study.subtitle}
								</p>
							)}
							<p className="text-sm font-medium text-[var(--muted)] leading-relaxed text-left">
								{study.description}
							</p>
							<div className="flex flex-wrap gap-2">
								{study.technologies.map((tech, i) => (
									<span
										key={i}
										className="bg-[var(--surface-alt)] px-2.5 py-1 font-mono-label text-xs text-[var(--muted)]">
										{tech}
									</span>
								))}
							</div>
							<div className="pt-2">
								<a
									href={study.link}
									target="_blank"
									rel="noopener noreferrer"
									className="whitespace-nowrap inline-flex items-center bg-[var(--keycap-bg)] text-[var(--keycap-text)] font-mono-label text-xs uppercase tracking-wider overflow-hidden border border-[var(--border-strong)] hover:opacity-90 transition-opacity">
									<span className="px-3 py-2.5 border-r border-current/20">READ</span>
									<span className="px-4 py-2.5 font-semibold">PRD NOW →</span>
								</a>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* ── Projects & Prototypes ── */}
			<div className="flex flex-wrap items-baseline justify-between gap-4 mb-8">
				<h2 id="projects" className="text-3xl md:text-4xl font-bold tracking-tight">
					Projects<span className="square-dot" aria-hidden="true" />
				</h2>
				<span className="font-mono-label text-xs text-[var(--muted)]">
					WORKS · 0{PROJECTS.length}
				</span>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{PROJECTS.map((project, index) => {
					const isGithub = project.link.includes("github.com/");
					return (
						<article
							key={index}
							className="bg-[var(--surface)] shadow-[var(--shadow-tinted)] p-6 md:p-8 flex flex-col justify-between gap-6">
							<div>
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${project.title} preview`}
									className="crop-frame block mb-5 group">
									<img
										src={project.image}
										alt={`${project.title} screenshot`}
										loading="lazy"
										decoding="async"
										className="w-full h-48 object-cover group-hover:opacity-90 transition-opacity"
									/>
								</a>
								<h3 className="mb-2 font-bold text-xl text-[var(--text)]">
									{project.title}
								</h3>
								<p className="mb-4 text-[var(--muted)] text-sm font-medium leading-relaxed text-left">
									{project.description}
								</p>
							</div>

							<div className="space-y-4">
								<div className="flex flex-wrap gap-1.5">
									{project.technologies.map((tech, i) => (
										<span
											key={i}
											className="bg-[var(--surface-alt)] px-2 py-0.5 font-mono-label text-xs text-[var(--muted)]">
											{tech}
										</span>
									))}
								</div>
								<a
									href={project.link}
									target="_blank"
									rel="noopener noreferrer"
									className="whitespace-nowrap inline-flex items-center bg-[var(--keycap-bg)] text-[var(--keycap-text)] font-mono-label text-xs uppercase tracking-wider border border-[var(--border-strong)] hover:opacity-90 transition-opacity">
									<span className="px-3 py-2 border-r border-current/20">
										{isGithub ? "VIEW" : "LIVE"}
									</span>
									<span className="px-3.5 py-2 font-semibold">
										{isGithub ? "GITHUB →" : "DEMO →"}
									</span>
								</a>
							</div>
						</article>
					);
				})}
			</div>
		</section>
	);
};

export default Projects;
