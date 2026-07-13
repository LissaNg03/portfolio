/** @format */

import React, { useEffect, useRef, useState } from "react";

export default function ThemeSwitch() {
	const [inDarkMode, setInDarkMode] = useState(
		localStorage.getItem("theme") === "dark",
	);
	const inputCheckbox = useRef(null);

	function switchTheme() {
		if (!inDarkMode) {
			setInDarkMode(true);
			localStorage.setItem("theme", "dark");
			document.body.classList.remove("light");
			document.body.classList.add("dark");
		} else {
			setInDarkMode(false);
			localStorage.setItem("theme", "light");
			document.body.classList.remove("dark");
			document.body.classList.add("light");
		}
	}

	useEffect(() => {
		if (inDarkMode) {
			document.body.classList.add("dark");
			document.body.classList.remove("light");
		} else {
			document.body.classList.add("light");
			document.body.classList.remove("dark");
		}
		inputCheckbox.current.checked = inDarkMode;
	}, []); // run only once

	// KEEP existing effect for syncing state changes
	useEffect(() => {
		inputCheckbox.current.checked = inDarkMode;
	}, [inDarkMode]);

	return (
		<div className="max-sm:mb-[-10%]">
			<label className="inline-flex items-center cursor-pointer">
				<input
					ref={inputCheckbox}
					type="checkbox"
					onChange={switchTheme}
					className="sr-only peer"
				/>
				<div className="relative w-11 h-6 bg-gray-200 peer-focus:outline-none ring-2 peer-focus:ring-2 peer-focus:ring-blue-300 dark:peer-focus:ring-blue-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full rtl:peer-checked:after:-translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:start-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-blue-600 dark:peer-checked:bg-blue-600"></div>
				<span className="ms-3 text-sm font-medium text-gray-900 dark:text-gray-300"></span>
			</label>
		</div>
	);
}
