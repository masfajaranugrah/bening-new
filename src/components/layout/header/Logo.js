"use client";

import Image from "next/image";
import Link from "next/link";
const Logo = () => {
	return (
		<div className="site_logo">
			<Link className="logo" href="/" style={{ maxWidth: "200px" }}>
				<Image
					src="/images/header/image.png"
					alt="Logo"
					width={544}
					height={152}
					style={{ height: "auto", width: "100%" }}
				/>
			</Link>
		</div>
	);
};

export default Logo;
