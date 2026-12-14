import { useState } from "react";
import { EXPERIENCES } from "../constants";

const Experience = () => {
	const [openIndex, setOpenIndex] = useState(0);

	return (
		<section id="experience" aria-labelledby="experience-heading" className="py-20">
			<h2 id="experience-heading" className="mb-10 text-3xl md:text-4xl font-bold tracking-tight">
				Experience<span className="square-dot" aria-hidden="true" />
			</h2>

			<div className="space-y-4">
				{EXPERIENCES.map((experience, index) => {
					const isOpen = openIndex === index;
					return (
						<div key={index} className="bg-[var(--surface)] p-5 sm:p-6 shadow-[var(--shadow-tinted)]">
							<div className="flex items-start justify-between gap-4">
								<div className="min-w-0 flex-1 grid grid-cols-1 md:grid-cols-12 gap-1.5 md:gap-4 md:items-baseline">
									<div className="md:col-span-3 font-mono-label text-xs text-[var(--muted)] whitespace-nowrap">
										{experience.year}
									</div>
									<div className="md:col-span-9">
										<h3 className="text-base sm:text-lg font-semibold text-[var(--text)] leading-snug">
											{experience.role}{" "}
											<span className="font-medium text-[var(--muted)]">· {experience.company}</span>
										</h3>
									</div>
								</div>
								<button
									type="button"
									onClick={() => setOpenIndex(isOpen ? -1 : index)}
									aria-expanded={isOpen}
									aria-controls={`exp-panel-${index}`}
									aria-label={`${isOpen ? "Collapse" : "Expand"} ${experience.role} details`}
									className="shrink-0 whitespace-nowrap w-8 h-8 rounded-full border border-[var(--border)] bg-[var(--surface-alt)] text-[var(--text)] text-base font-semibold leading-none hover:border-[var(--border-strong)] transition-colors">
									{isOpen ? "×" : "+"}
								</button>
							</div>

							{isOpen && (
								<div id={`exp-panel-${index}`} className="mt-4 pr-0 md:pr-12 md:grid md:grid-cols-12 md:gap-4">
									<div className="md:col-start-4 md:col-span-9 space-y-4">
										<p className="text-sm font-medium leading-relaxed text-[var(--muted)] text-left">
											{experience.description}
										</p>
										<div className="flex flex-wrap gap-2">
											{experience.technologies.map((tech, i) => (
												<span
													key={i}
													className="bg-[var(--surface-alt)] px-2.5 py-1 font-mono-label text-xs text-[var(--muted)]">
													{tech}
												</span>
											))}
										</div>
									</div>
								</div>
							)}
						</div>
					);
				})}
			</div>
		</section>
	);
};

export default Experience;
