import { TESTIMONIALS } from "../constants";
import { FaLinkedin } from "react-icons/fa6";

const Testimonials = () => {
	return (
		<section id="recommendations" aria-labelledby="recommendations-heading" className="py-20">
			<h2 id="recommendations-heading" className="mb-10 text-3xl md:text-4xl font-bold tracking-tight">
				Recommendations<span className="square-dot" aria-hidden="true" />
			</h2>
			<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
				{TESTIMONIALS.map((item, index) => (
					<figure
						key={index}
						className="bg-[var(--surface)] shadow-[var(--shadow-tinted)] p-6 md:p-8 pl-8 md:pl-10 flex flex-col justify-between">
						<blockquote className="hanging-quote text-[var(--text)] text-sm md:text-base font-medium leading-relaxed mb-6">
							{item.quote}&rdquo;
						</blockquote>
						<figcaption className="pt-4 flex items-start justify-between gap-4">
							<div className="min-w-0 flex-1">
								<div className="font-semibold text-[var(--text)] text-base">{item.name}</div>
								<div className="text-xs font-medium text-[var(--muted)] mt-0.5 break-words">{item.role}</div>
								<div className="font-mono-label text-xs text-[var(--muted)] mt-1">
									{item.relationship} · {item.date}
								</div>
							</div>
							{item.linkedin && (
								<a
									href={item.linkedin}
									target="_blank"
									rel="noopener noreferrer"
									aria-label={`${item.name} on LinkedIn`}
									className="shrink-0 whitespace-nowrap p-2 border border-[var(--border)] text-[var(--muted)] hover:text-[var(--text)] hover:border-[var(--border-strong)] transition-colors">
									<FaLinkedin aria-hidden="true" className="text-base" />
								</a>
							)}
						</figcaption>
					</figure>
				))}
			</div>
		</section>
	);
};

export default Testimonials;