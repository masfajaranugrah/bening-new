import useActiveLink from "@/hooks/useActiveLink";
import Link from "next/link";

const Navbar = () => {
	const makeActiveLink = useActiveLink();
	const navItems = [
		{ name: "Home", path: "/" },
		{ name: "About", path: "/about" },
		{ name: "Service", path: "/services" },
		{ name: "Contact", path: "/contact" },
		{ name: "Careers", path: "/careers" },
		{ name: "Gallery", path: "/gallery" },
	].map(item => makeActiveLink(item));

	return (
		<div className="menu-area d-none d-lg-inline-flex align-items-center">
			<nav id="mobile-menu" className="mainmenu">
				<ul>
					{navItems.map(item => (
						<li
							key={item.path}
							className={item?.isActive ? "current-menu-ancestor" : ""}
						>
							<Link href={item.path}>{item.name}</Link>
						</li>
					))}
				</ul>
			</nav>
		</div>
	);
};

export default Navbar;
