/** @format */

import React, { useRef } from "react";
import { StaticLinks } from "./ReUsedComps/SlideLinks";
import { useForm, ValidationError } from "@formspree/react";
import PopUpMsg from "./ReUsedComps/PopUpMsg";
export default function Contact() {
	const submitBtn = useRef(null);
	const [state, handleSubmit] = useForm("mrbkpgep");
	if (state.succeeded) {
		submitBtn.current.textContent = "Submitted ✓";
	}
	return (
		<section
			id="contact"
			className="relative flex flex-col items-start justify-between p-10 tracking-wide h-fit max-mobL:min-h-screen max-mobL:h-fit max-mobL:p-5 min-h-fit "
		>
			<div className="mt-5 ">
				<p className="text-orange-500">GET IN CONTACT</p>
				<h2 className="xl:text-[2rem] mt-5 text-2xl font-heading">
					CONTACT ME THROUGH THESE:
				</h2>
			</div>

			<form
				className="text-black scroll-fade-up gap-3 w-[75%] max-mobL:w-full flex flex-col items-center input-form mx-auto max-w-[450px]"
				onSubmit={handleSubmit}
			>
				<h3 className="mx-auto dark:text-white">Email me:</h3>
				<input
					id="name"
					type="text"
					name="name"
					placeholder="Name"
					className="w-full"
					required
				/>
				<ValidationError prefix="name" field="name" errors={state.errors} />
				<input
					className="w-full"
					id="email"
					type="email"
					name="email"
					placeholder="Your email"
					required
				/>
				<ValidationError prefix="Email" field="email" errors={state.errors} />
				<textarea
					className="w-full h-40"
					id="message"
					name="message"
					placeholder="Message"
					required
				/>
				<ValidationError
					prefix="Message"
					field="message"
					errors={state.errors}
				/>
				<button
					ref={submitBtn}
					style={{
						backgroundColor: state.succeeded && "green",
						color: state.succeeded && "white",
						borderColor: state.succeeded && "green",
					}}
					type="submit"
					className="rounded-sm hover:text-white dark:text-white  group relative flex items-center gap-2 py-2 px-4 mt-3 border border-black dark:border-white dark:hover:text-[#141b3f] cursor-pointer w-fit whitespace-nowrap bg-transparent text-inherit overflow-hidden z-0"
					disabled={state.succeeded}
				>
					Submit
					<i className=" fas fa-arrow-right"></i>
					<span className="  dark:bg-[#dbdcde] bg-black h-0 absolute bottom-0 left-0 w-full transform transition-all duration-300 inline-block group-hover:h-full z-[-10]"></span>
				</button>
			</form>

			<StaticLinks />
		</section>
	);
}
