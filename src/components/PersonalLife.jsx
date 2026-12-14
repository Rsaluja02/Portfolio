import { PERSONAL_GALLERY } from "../constants";

const PersonalLife = () => {
	return (
		<section id="personal" aria-labelledby="personal-heading" className="border-b border-[var(--border)] py-16">
			<div className="flex flex-wrap items-baseline justify-between gap-4 mb-10">
				<h2 id="personal-heading" className="text-3xl md:text-4xl font-bold tracking-tight">
					Off the Clock<span className="square-dot" aria-hidden="true" />
				</h2>
				<span className="font-mono-label text-xs text-[var(--muted)]">
					COOKING · BAKING · HOSPITALITY
				</span>
			</div>

			<div className="grid grid-cols-1 md:grid-cols-3 border-t border-l border-[var(--border)]">
				{PERSONAL_GALLERY.map((item, index) => (
					<article
						key={index}
						className="border-r border-b border-[var(--border)] bg-[var(--surface)] p-6 flex flex-col justify-between gap-5">
						<div className="crop-frame">
							{item.image ? (
								<img
									src={item.image}
									alt={item.title}
									loading="lazy"
									decoding="async"
									className="w-full aspect-[4/3] object-cover border border-[var(--border)]"
								/>
							) : (
								<div className="w-full aspect-[4/3] border border-dashed border-[var(--border-strong)] bg-[var(--surface-alt)] flex items-center justify-center p-4 text-center">
									<span className="font-mono-label text-xs text-[var(--muted)]">
										Photo slot 0{index + 1} · Ready for upload
									</span>
								</div>
							)}
						</div>

						<div>
							<span className="inline-block font-mono-label text-[11px] uppercase tracking-wider text-[var(--muted)] border border-[var(--border)] px-2 py-0.5 mb-2.5">
								{item.category}
							</span>
							<h3 className="text-lg font-bold text-[var(--text)] mb-1.5">
								{item.title}
							</h3>
							<p className="text-sm text-[var(--muted)] leading-relaxed">
								{item.note}
							</p>
						</div>
					</article>
				))}
			</div>
		</section>
	);
};

export default PersonalLife;