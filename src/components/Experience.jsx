import { EXPERIENCES } from "../constants";
import { motion } from "motion/react";

const Experience = () => {
	return (
		<div className="border-b border-neutral-900 pb-16">
			<motion.h2
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 1 }}
				className="my-20 text-center text-4xl">
				Work Experience
			</motion.h2>
			<div>
				{EXPERIENCES.map((experience, index) => (
					<div
						key={index}
						className="mb-10 flex flex-wrap lg:justify-center gap-4">
						<motion.div
							whileInView={{ opacity: 1, x: 0 }}
							initial={{ opacity: 0, x: -100 }}
							transition={{ duration: 1 }}
							className="w-full lg:w-1/4">
							<p className="mb-2 text-sm text-neutral-400 font-semibold">{experience.year}</p>
						</motion.div>
						<motion.div
							whileInView={{ opacity: 1, x: 0 }}
							initial={{ opacity: 0, x: 100 }}
							transition={{ duration: 1 }}
							className="w-full max-w-xl lg:w-3/4">
							<h3 className="mb-2 font-semibold text-lg text-white">
								{experience.role} &nbsp;·&nbsp;
								<span className="text-purple-300 font-medium text-base">
									{experience.company}
								</span>
							</h3>
							<p className="mb-4 text-neutral-300 text-sm leading-relaxed text-justify">
								{experience.description}
							</p>
							<div className="flex flex-wrap gap-2">
								{experience.technologies.map((tech, i) => (
									<span
										key={i}
										className="rounded bg-neutral-900 px-2.5 py-1 text-xs font-medium text-purple-400 border border-neutral-800">
										{tech}
									</span>
								))}
							</div>
						</motion.div>
					</div>
				))}
			</div>
		</div>
	);
};

export default Experience;
