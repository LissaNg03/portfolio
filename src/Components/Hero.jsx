/** @format */

import React from "react";
import { SlideLinks } from "./ReUsedComps/SlideLinks";
import Button from "./ReUsedComps/Button";
import { TypeAnimation } from "react-type-animation";
import { Download, ChevronDown } from "lucide-react";

export default function Hero() {
	return (
		<section
			id="home"
			className="relative flex flex-col items-start justify-center h-screen gap-4 p-10 overflow-hidden tracking-widest max-h-[900px] max-mobL:p-5 min-h-fit"
		>
			<article className="absolute left-0 top-1/2 transform translate-y-[-50%] max-sm:translate-y-[-40%] translate-x-[10%] z-50 w-fll">
				<TypeAnimation
					className="type-animation max-mobS:min-w-[266px] max-mobS:text-4xl max-mobS:h-[150px]"
					sequence={[
						`Hi, I'm\nLisakhanya \nNgwendu`,
						5000,
						"Hi, I'm\n a Software \nDeveloper",
						5000,
					]}
					wrapper="h1"
					repeat={Infinity}
				/>

				<div className="slideLinks-slide-right">
					<SlideLinks />
				</div>

				<p className="xl:text-[1.3rem] slide-left">
					An aspiring fullstack <br className="mobS:hidden" /> developer <br />{" "}
					but currently best at <br />
					<span className="text-orange-500">Front-End</span> Development
				</p>

				<div className="hero-slide-left">
					<Button
						label={"Download CV"}
						icon={<Download size={18} />}
						type="button"
					/>
				</div>
			</article>

			<img
				src={`${import.meta.env.BASE_URL}images/ChatGPT Image Apr 9, 2025, 11_21_49 PM.png`}
				alt="hero_picture"
				className="w-1/2 mobL:hidden aspect-square absolute object-cover right-[20px] top-[10%] rounded-full rounded-tr-none select-none"
			/>

			<div className="bg-transparent select-none p-2 h-full w-full max-mobL:hidden absolute object-cover left-[10%] bottom-[-10%] flex justify-end items-start">
				<div className="relative select-none max-h-[970px] bg-transparent p-2 w-full h-full">
					<img
						src={`${import.meta.env.BASE_URL}images/InShot_20250630_183019527.png`}
						className="translate-x-[10%] object-cover max-lg:translate-y-[10%] max-sm:translate-y-[20%]"
						alt="hero_background"
					/>

					<div className="img-fade dark:dark-img-fade w-1/3 mx-auto h-[40px] absolute left-1/2 translate-x-[-10%] bottom-[-5px] select-none"></div>
				</div>
			</div>

			<div className="absolute bottom-[10vh] left-1/2 translate-x-[-50%] text-orange-500">
				<a href="#about flex  items-center">
					<ChevronDown className="inline" />
					<span className="reset-style">scroll</span>
					<ChevronDown className="inline" />
				</a>
			</div>
		</section>
	);
}
