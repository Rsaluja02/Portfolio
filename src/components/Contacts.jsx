import { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import validator from "validator";

const ContactUs = () => {
	const form = useRef();
	const [isSubmitting, setIsSubmitting] = useState(false);
	const [emailError, setEmailError] = useState("");
	const [status, setStatus] = useState(null);

	const validateEmailValue = (value) => {
		const trimmed = value.trim();
		if (!trimmed) {
			return "Email address is required.";
		}
		if (!validator.isEmail(trimmed)) {
			return "Please enter a valid email address.";
		}
		return "";
	};

	const sendEmail = (e) => {
		e.preventDefault();
		if (isSubmitting) return;

		const emailInput = form.current?.user_email?.value ?? "";
		const err = validateEmailValue(emailInput);
		if (err) {
			setEmailError(err);
			setStatus({ type: "error", message: "Please fix the email field before sending." });
			return;
		}

		setEmailError("");
		setStatus(null);
		setIsSubmitting(true);

		emailjs
			.sendForm("service_891pg19", "template_97mp94g", form.current, {
				publicKey: "kOPWyDtyqbJbJvXyY",
			})
			.then(
				() => {
					setStatus({ type: "success", message: "Message sent! I'll get back to you soon." });
					form.current.reset();
				},
				(error) => {
					const detail = error?.text ? ` (${error.text})` : "";
					setStatus({
						type: "error",
						message: `Failed to send message${detail}. Please try again or reach out on LinkedIn.`,
					});
				}
			)
			.finally(() => {
				setIsSubmitting(false);
			});
	};

	return (
		<section id="contact" aria-labelledby="contact-heading" className="py-20">
			<div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
				<div className="lg:col-span-5">
					<h2 id="contact-heading" className="mb-4 text-3xl md:text-4xl font-bold tracking-tight">
						Contact<span className="square-dot" aria-hidden="true" />
					</h2>
					<p className="text-sm sm:text-base font-medium text-[var(--muted)] leading-relaxed max-w-sm">
						Available immediately for Product Manager, Associate PM, and B2B AI Growth roles. Send a message now — I respond within 24 hours.
					</p>
				</div>

				<form
					ref={form}
					onSubmit={sendEmail}
					noValidate
					className="lg:col-span-7 flex flex-col gap-4 bg-[var(--surface)] shadow-[var(--shadow-tinted)] p-6 md:p-8">
					<div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
						<div>
							<label htmlFor="user_name" className="block mb-2 font-mono-label text-xs uppercase tracking-wider text-[var(--muted)]">
								Name
							</label>
							<input
								required
								type="text"
								placeholder="Full Name"
								name="user_name"
								id="user_name"
								className="w-full h-11 px-3.5 bg-[var(--bg)] border border-[var(--border)] text-sm font-medium placeholder-[var(--muted)] text-[var(--text)] focus:border-[var(--accent)]"
							/>
						</div>

						<div>
							<label htmlFor="user_email" className="block mb-2 font-mono-label text-xs uppercase tracking-wider text-[var(--muted)]">
								Email
							</label>
							<input
								required
								type="email"
								placeholder="Email Address"
								name="user_email"
								id="user_email"
								aria-invalid={emailError ? "true" : "false"}
								aria-describedby={emailError ? "user_email_error" : undefined}
								onBlur={(e) => setEmailError(validateEmailValue(e.target.value))}
								onChange={(e) => {
									if (emailError) setEmailError(validateEmailValue(e.target.value));
								}}
								className="w-full h-11 px-3.5 bg-[var(--bg)] border border-[var(--border)] text-sm font-medium placeholder-[var(--muted)] text-[var(--text)] focus:border-[var(--accent)]"
							/>
							{emailError && (
								<p id="user_email_error" className="mt-1.5 text-xs font-semibold text-[var(--accent)]">
									Error: {emailError}
								</p>
							)}
						</div>
					</div>

					<div>
						<label htmlFor="subject" className="block mb-2 font-mono-label text-xs uppercase tracking-wider text-[var(--muted)]">
							Subject
						</label>
						<input
							required
							type="text"
							name="subject"
							id="subject"
							placeholder="Subject"
							className="w-full h-11 px-3.5 bg-[var(--bg)] border border-[var(--border)] text-sm font-medium placeholder-[var(--muted)] text-[var(--text)] focus:border-[var(--accent)]"
						/>
					</div>

					<div>
						<label htmlFor="message" className="block mb-2 font-mono-label text-xs uppercase tracking-wider text-[var(--muted)]">
							Message
						</label>
						<textarea
							required
							name="message"
							id="message"
							placeholder="Your message..."
							rows={4}
							className="w-full p-3.5 bg-[var(--bg)] border border-[var(--border)] text-sm font-medium placeholder-[var(--muted)] text-[var(--text)] focus:border-[var(--accent)]"
						/>
					</div>

					{status && (
						<div
							role="status"
							aria-live="polite"
							className="border border-[var(--accent)] bg-[var(--accent-soft)] px-4 py-3 text-sm font-semibold text-[var(--text)]">
							{status.type === "error" ? `Action needed: ${status.message}` : status.message}
						</div>
					)}

					<div className="pt-1">
						<button
							type="submit"
							disabled={isSubmitting}
							className="whitespace-nowrap bg-[var(--keycap-bg)] text-[var(--keycap-text)] font-mono-label text-xs uppercase tracking-wider font-semibold px-7 py-3.5 border border-[var(--border-strong)] hover:opacity-90 disabled:opacity-60 disabled:cursor-not-allowed transition-opacity">
							{isSubmitting ? "Sending Now..." : "Send Message Now →"}
						</button>
					</div>
				</form>
			</div>
		</section>
	);
};

export default ContactUs;
