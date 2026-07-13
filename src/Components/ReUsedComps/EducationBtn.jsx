/** @format */

import React, { useEffect, useRef, useState } from "react";

const EducationBtn = React.forwardRef(({ edInfo, handleClick, index }, ref) => {
	return (
		<div ref={ref}>
			<div
				onClick={(e) => handleClick(e, index)}
				className="w-full bg-slate-300  flex justify-between items-center p-4 border-2  text-slate-700 transition-all duration-300 cursor-pointer hover:bg-slate-200 transform"
			>
				<p>{edInfo.title}</p>
				<p className="text-[1.5rem]"></p>
			</div>
			<div
				className={`w-full bg-slate-300 transition-all duration-200 border-slate-500  ease-in-out overflow-hidden`}
			>
				<p className="m-4 text-[clamp(.5rem,3vw,16px)] dark:text-black">
					{edInfo.info}
				</p>
			</div>
		</div>
	);
});

export default EducationBtn;
