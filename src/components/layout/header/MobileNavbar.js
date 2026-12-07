import Link from "next/link";

const MobileNavbar = () => {
	const navItems = [
		{ name: "Home", path: "/" },
		{ name: "About", path: "/about" },
		{ name: "Service", path: "/services" },
		{ name: "Contact", path: "/contact" },
		{ name: "Careers", path: "/careers" },
		{ name: "Gallery", path: "/gallery" },
	];

	return (
		<div className="hamburger_menu">
			<div className="mobile_menu mean-container">
				<div className="mean-bar">
					<Link
						href="#nav"
						className="meanmenu-reveal"
						style={{ right: 0, left: "auto" }}
					>
						<span>
							<span>
								<span></span>
							</span>
						</span>
					</Link>
					<nav className="mean-nav">
						<ul>
							{navItems.map((item, idx) => (
								<li
									key={item.path}
									className={idx === navItems.length - 1 ? "mean-last" : ""}
								>
									<Link href={item.path}>{item.name}</Link>
								</li>
							))}
						</ul>
					</nav>
				</div>
			</div>
		</div>
	);
};

export default MobileNavbar;
