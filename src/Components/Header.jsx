/** @format */

import React, { useState, useRef, useEffect } from "react";
import ThemeSwitch from "./ReUsedComps/ThemeSwitch";
import { Menu, X } from "lucide-react";

export default function Header() {
	const [toggleNav, setToggleNav] = useState(false);
	const nav = useRef(null);

	useEffect(() => {
		if (toggleNav) {
			nav.current.style.height = "calc(53px*6)";
			nav.current.style.opacity = "1";
		} else {
			nav.current.style.height = "0";
			nav.current.style.opacity = "0";
		}
	}, [toggleNav]);

	function removeNav() {
		nav.current.style.height = "0";
		nav.current.style.opacity = "0";
		setToggleNav((prev) => !prev);
	}

	return (
		<header className="absolute md:hidden top-0 left-0 w-full h-10 z-[999999] flex justify-between items-center p-5 py-7 border-b-[1px] border-black dark:border-white dark:bg-[#141b3f] dark:text-white bg-[#dbdcde] shadow-sm shadow-black dark:shadow-white">
			<h1 className="text-2xl font-extrabold">
				Portfolio<span className="text-orange-500">.</span>
			</h1>

			<div className="flex h-[30.4px] justify-between items-center place-content-center">
				<ThemeSwitch />

				<button
					onClick={() => setToggleNav((prev) => !prev)}
					className="ml-3 cursor-pointer"
					aria-label="Toggle navigation"
				>
					{toggleNav ? <X size={28} /> : <Menu size={28} />}
				</button>
			</div>

			<nav
				id="top-nav"
				className="fixed border-b-2 max-w-[500px] border-b-black opacity-0 h-0 top-14 w-full transform right-0 z-[999999] overflow-hidden transition-all duration-500 shadow-sm shadow-black dark:shadow-white dark:border-b-white"
				ref={nav}
			>
				<ul className="flex flex-col list-none">
					<li className="flex flex-col bg-[#dbdcde] w-full border-b-2 border-b-black first:border-t-2 first:border-t-black dark:border-t-white">
						<a
							className="flex hover:bg-black dark:hover:bg-[#dbdcde] dark:hover:text-slate-900 transition-all duration-300 w-full hover:text-white flex-col p-3 text-lg no-underline"
							onClick={removeNav}
							href="#home"
						>
							Home
						</a>
					</li>

					<li>
						<a onClick={removeNav} href="#about">
							About
						</a>
					</li>

					<li>
						<a onClick={removeNav} href="#skills">
							Skills
						</a>
					</li>

					<li>
						<a onClick={removeNav} href="#education">
							Education
						</a>
					</li>

					<li>
						<a onClick={removeNav} href="#work">
							Work
						</a>
					</li>

					<li>
						<a onClick={removeNav} href="#contact">
							Contact
						</a>
					</li>
				</ul>
			</nav>
		</header>
	);
}
