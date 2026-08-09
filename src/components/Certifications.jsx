import { CERTIFICATIONS } from "../constants";
import { motion } from "motion/react";

const Certifications = () => {
	return (
		<div className="border-b border-neutral-900 pb-24">
			<motion.h2
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 1.5 }}
				className="my-20 text-center text-4xl">
				Certifications
			</motion.h2>
			<div className="flex flex-col lg:flex-row items-stretch justify-center gap-4 w-full px-4 mx-auto">
				{CERTIFICATIONS.map((cert, index) => (
					<motion.div
						key={index}
						initial={{ opacity: 0, scale: 0.9 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.5, delay: index * 0.1 }}
						whileHover={{ scale: 1.05 }}
						className="w-full lg:w-1/4 lg:min-w-[220px]">
						<div className="rounded-2xl border border-neutral-800 bg-neutral-900/50 p-6 flex flex-col h-full hover:border-purple-600/50 transition-colors duration-300">
							<h3 className="mb-2 text-xl font-semibold text-white">{cert.title}</h3>
							<p className="text-neutral-400 mb-4">{cert.issuer}</p>
							<p className="text-sm font-medium text-purple-400 mt-auto">{cert.date}</p>
						</div>
					</motion.div>
				))}
			</div>
		</div>
	);
};

export default Certifications;
