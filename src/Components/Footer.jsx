/** @format */

import React from "react";

export default function Footer() {
	return (
		<footer className="px-5 text-center max-md:mb-16 ">
			<p>
				Copyright &copy; {new Date().getFullYear()} All rights reserved | This
				portfolio design is inspired
				<a className="text-blue-500" href="https://colorlib.com/wp/templates/">
					<span> Colorlib</span>
				</a>
			</p>
		</footer>
	);
}
