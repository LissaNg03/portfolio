/** @format */

import React from "react";
import Nav from "./Nav";
import Footer from "./Footer";
import ThemeSwitch from "./ReUsedComps/ThemeSwitch";
export default function Aside() {
	return (
		<aside className="dark:bg-[#042F4B] dark:text-white">
			<ThemeSwitch />
			<img
				className="rounded-full w-[150px] h-[150px] object-cover align-top"
				src={`${import.meta.env.BASE_URL}images/ChatGPT Image Apr 9, 2025, 11_21_49 PM.png`}
				alt="Profile Photo"
			/>
			<h2 className="font-bold font-heading">Lisakhanya Ngwendu</h2>
			<p className="text-[dodgerblue] text-center">FrontEnd Developer</p>
			<Nav />
			<Footer />
		</aside>
	);
}
