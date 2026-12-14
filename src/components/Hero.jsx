import { HERO_CONTENT } from "../constants";
import profilePic from "../assets/hero-pic.jpg";
import CV from "../assets/Raushan_Saluja_PM_Resume_Edited.pdf";

const Hero = () => {
	return (
		<section
			id="hero"
			aria-labelledby="hero-heading"
			className="pb-20 pt-6 lg:pt-10">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
				<div className="lg:col-span-8">
					<h1
						id="hero-heading"
						className="text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight leading-[1.06] mb-5">
						Hi, I&apos;m <strong className="font-extrabold text-highlight">Raushan</strong>
						<span className="square-dot" aria-hidden="true" />
					</h1>

					<p className="font-mono-label text-xs sm:text-sm uppercase tracking-wider text-[var(--muted)] mb-5">
						Growth &amp; Business Analyst · B2B AI &amp; GTM · CSPO
					</p>

					<p className="max-w-xl text-base sm:text-lg leading-relaxed text-[var(--muted)] mb-8">
						{HERO_CONTENT}
					</p>

					<div className="flex flex-wrap items-center gap-4">
						<a
							href={CV}
							target="_blank"
							rel="noopener noreferrer"
							className="whitespace-nowrap inline-flex items-center border border-[var(--border-strong)] bg-[var(--keycap-bg)] text-[var(--keycap-text)] font-mono-label text-xs uppercase tracking-wider font-semibold px-6 py-3.5 hover:opacity-90 transition-opacity">
							View CV Now →
						</a>
						<a
							href="#contact"
							className="whitespace-nowrap inline-flex items-center border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] font-mono-label text-xs uppercase tracking-wider font-semibold px-6 py-3.5 hover:border-[var(--border-strong)] transition-colors">
							Hire or Contact
						</a>
					</div>
				</div>

				<div className="lg:col-span-4 flex justify-start lg:justify-end">
					<div className="crop-frame w-full max-w-[280px] shadow-[var(--shadow-tinted)]">
						<img
							src={profilePic}
							alt="Raushan Saluja portrait"
							className="w-full aspect-[4/5] object-cover"
						/>
					</div>
				</div>
			</div>

			<div className="mt-12 pt-4 flex flex-wrap justify-between items-center gap-4 font-mono-label text-xs text-[var(--muted)]">
				<span>NEW DELHI, INDIA · AVAILABLE FOR PM &amp; GROWTH ROLES</span>
				<a href="#about" className="whitespace-nowrap hover:text-[var(--text)] transition-colors">
					A little more about me ↓
				</a>
			</div>
		</section>
	);
};

export default Hero;
