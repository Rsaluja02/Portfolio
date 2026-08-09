import { RiReactjsLine } from "react-icons/ri";
import { RiJavascriptFill } from "react-icons/ri";
import { BiLogoPython } from "react-icons/bi";
import { FaDatabase } from "react-icons/fa"; // For SQL
import { motion } from "motion/react";
import { PRODUCT_SKILLS } from "../constants";

const Technologies = () => {
	return (
		<div className="border-b border-neutral-800 pb-24">
			{/* ── Product Skills ── */}
			<motion.h2
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 1.5 }}
				className="my-20 text-center text-4xl">
				Product Skills
			</motion.h2>
			<motion.div
				whileInView={{ opacity: 1, x: 0 }}
				initial={{ opacity: 0, x: -200 }}
				transition={{ duration: 1.5 }}
				className="flex flex-wrap items-center justify-center gap-3 mb-16 max-w-4xl mx-auto">
				{PRODUCT_SKILLS.map((skill, index) => (
					<motion.span
						key={index}
						initial={{ opacity: 0, scale: 0.8 }}
						whileInView={{ opacity: 1, scale: 1 }}
						transition={{ duration: 0.4, delay: index * 0.1 }}
						whileHover={{ scale: 1.1 }}
						className="rounded-full border-2 border-purple-700/50 bg-purple-900/20 px-5 py-2.5 text-sm font-semibold text-purple-300 backdrop-blur-sm hover:border-purple-500 hover:bg-purple-800/30 transition-colors duration-300">
						{skill}
					</motion.span>
				))}
			</motion.div>

			{/* ── Technical Skills ── */}
			<motion.h2
				whileInView={{ opacity: 1, y: 0 }}
				initial={{ opacity: 0, y: -100 }}
				transition={{ duration: 2 }}
				className="my-12 text-center text-2xl text-neutral-400">
				Technical Skills
			</motion.h2>
			<motion.div
				whileInView={{ opacity: 1, x: 0 }}
				initial={{ opacity: 0, x: -200 }}
				transition={{ duration: 2 }}
				className="flex flex-wrap items-center justify-center gap-4">
				<motion.div
					initial={{ y: -10 }}
					animate={{ y: [10, -10] }}
					transition={{
						duration: 3,
						ease: "linear",
						repeat: Infinity,
						repeatType: "reverse",
					}}
					className="rounded-2xl border-4 border-neutral-800 p-4">
					<RiReactjsLine className="text-7xl text-cyan-400" />
				</motion.div>
				<motion.div
					initial={{ y: -10 }}
					animate={{ y: [10, -10] }}
					transition={{
						duration: 1.5,
						ease: "linear",
						repeat: Infinity,
						repeatType: "reverse",
					}}
					className="rounded-2xl border-4 border-neutral-800 p-4">
					<RiJavascriptFill className="text-7xl text-yellow-400" />
				</motion.div>
				<motion.div
					initial={{ y: -10 }}
					animate={{ y: [10, -10] }}
					transition={{
						duration: 1,
						ease: "linear",
						repeat: Infinity,
						repeatType: "reverse",
					}}
					className="rounded-2xl border-4 border-neutral-800 p-4">
					<BiLogoPython className="text-7xl text-green-400" />
				</motion.div>
				<motion.div
					initial={{ y: -10 }}
					animate={{ y: [10, -10] }}
					transition={{
						duration: 4,
						ease: "linear",
						repeat: Infinity,
						repeatType: "reverse",
					}}
					className="rounded-2xl border-4 border-neutral-800 p-4">
					<FaDatabase className="text-7xl text-blue-400" />
				</motion.div>
			</motion.div>
		</div >
	);
};

export default Technologies;
