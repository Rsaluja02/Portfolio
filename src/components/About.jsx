import { useState } from "react";
import { ABOUT_TEXT } from "../constants";
import aboutPic from "../assets/about-pic.jpg";

const OFF_CLOCK_NOTES = {
	cooking: "Cooking teaches mise en place, parallelizing prep, and tasting before you ship.",
	baking: "Baking is pure systems discipline — 5g off in hydration changes the entire outcome.",
	hospitality: "ITC Maurya 24/7 F&B and front-desk ops trained me to spot unspoken user friction fast.",
};

const About = () => {
	const [activeNote, setActiveNote] = useState("cooking");

	return (
		<section id="about" aria-labelledby="about-heading" className="py-20">
			<h2 id="about-heading" className="mb-10 text-3xl md:text-4xl font-bold tracking-tight">
				About<span className="square-dot" aria-hidden="true" />
			</h2>

			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
				<div className="lg:col-span-4">
					<div className="crop-frame max-w-[300px] shadow-[var(--shadow-tinted)]">
						<img
							src={aboutPic}
							alt="Raushan Saluja casual portrait"
							loading="lazy"
							decoding="async"
							className="w-full aspect-[4/5] object-cover"
						/>
					</div>
				</div>

				<div className="lg:col-span-8 space-y-6">
					<p className="text-base md:text-lg leading-relaxed text-[var(--muted)]">
						{ABOUT_TEXT}
					</p>

					<div className="bg-[var(--surface)] p-6 shadow-[var(--shadow-tinted)]">
						<p className="text-sm md:text-base font-medium leading-relaxed text-[var(--text)]">
							Outside work, I spend time{" "}
							<button
								type="button"
								aria-pressed={activeNote === "cooking"}
								onClick={() => setActiveNote("cooking")}
								className={`whitespace-nowrap font-semibold border-b-2 border-dotted pb-0.5 transition-colors ${
									activeNote === "cooking" ? "border-[var(--accent)]" : "border-[var(--muted)] text-[var(--muted)] hover:text-[var(--text)]"
								}`}>
								cooking
							</button>
							,{" "}
							<button
								type="button"
								aria-pressed={activeNote === "baking"}
								onClick={() => setActiveNote("baking")}
								className={`whitespace-nowrap font-semibold border-b-2 border-dotted pb-0.5 transition-colors ${
									activeNote === "baking" ? "border-[var(--accent)]" : "border-[var(--muted)] text-[var(--muted)] hover:text-[var(--text)]"
								}`}>
								baking
							</button>
							, and applying systems thinking from{" "}
							<button
								type="button"
								aria-pressed={activeNote === "hospitality"}
								onClick={() => setActiveNote("hospitality")}
								className={`whitespace-nowrap font-semibold border-b-2 border-dotted pb-0.5 transition-colors ${
									activeNote === "hospitality" ? "border-[var(--accent)]" : "border-[var(--muted)] text-[var(--muted)] hover:text-[var(--text)]"
								}`}>
								hospitality
							</button>
							.
						</p>
						<p aria-live="polite" className="mt-3 font-mono-label text-xs text-[var(--muted)]">
							&gt; {OFF_CLOCK_NOTES[activeNote]}
						</p>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About;
