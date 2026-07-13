/** @format */

import React from "react";

export default function Button({ label, icon, type = "button", onClick }) {
	return (
		<button
			type={type}
			onClick={onClick}
			className="relative overflow-hidden flex items-center gap-2 p-2 mt-3 transition-all border border-black cursor-pointer w-fit duration-250 group whitespace-nowrap dark:border-white hover:text-white active:text-white dark:hover:text-[#141b3f] dark:active:text-black rounded-sm"
		>
			<span>{label}</span>

			{icon && (
				<span className="transition-all duration-250 group-hover:text-white dark:group-hover:text-[#141b3f]">
					{icon}
				</span>
			)}

			<span className="absolute bottom-0 left-0 z-[-10] inline-block w-full h-0 transition-all duration-300 bg-black group-hover:h-full dark:bg-white"></span>
		</button>
	);
}
