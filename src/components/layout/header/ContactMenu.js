"use client";
import Link from "next/link";

const ContactMenu = ({ isContactOpen, setIsContactOpen }) => {
	const handleClick = () => {
		setIsContactOpen(false);
	};

	return (
		<>
			<div
				className={`body-overlay  ${isContactOpen ? "opened" : ""}`}
				onClick={handleClick}
			></div>
			<div
				className={`tj-offcanvas-area d-none d-lg-block  ${
					isContactOpen ? "opened" : ""
				}`}
			>
				<div className="hamburger_bg"></div>
				<div className="hamburger_wrapper">
					<div className="hamburger_inner">
						<div className="hamburger_top d-flex align-items-center justify-content-between">
							<div className="hamburger_logo">
								<Link href="/" className="mobile_logo">
									<img src="/images/header/image.png" alt="Logo" />
								</Link>
							</div>
							<div className="hamburger_close">
								<button className="hamburger_close_btn" onClick={handleClick}>
									<i className="fa-thin fa-times"></i>
								</button>
							</div>
						</div>
						<div className="offcanvas-text">
							<p>
								Berdiri pada tanggal 17 Mei 2022 dan bergerak di bidang
								Konstruksi Jaringan Telekomunikasi (Nomor Induk Usaha
								1705220008856). Selaras dengan perkembangan teknologi yang
								semakin pesat dan terus berkembang, maka PT. Bening Media
								Nusantara membangun infrastruktur yang memfokuskan pada
								Teknologi Jaringan Fiber Optic sebagai jawaban akan kebutuhan
								akses data jaringan di dalam area Industri di Nusantara
								Indonesia. Jaringan dibangun menggunakan media transmisi berupa
								infrastruktur serat optik di sepanjang jalan. Untuk mempercepat
								pengembangan bisnis, PT. Bening Media Nusantara melebarkan
								sayapnya ke berbagai jenis project dan pengadaan aksesoris pole
								(tiang) dan FTTH (Fiber To The Home). Selain fokus pada bidang
								konstruksi jaringan, PT. Bening Media Nusantara juga bergerak di
								bidang penyedia jasa instalasi Jaringan dan Pengadaan
								Barang/Jasa.
							</p>
						</div>
						<div className="hamburger-infos">
							<h5 className="hamburger-title">Contact Info</h5>
							<div className="contact-info">
								<div className="contact-item">
									<span className="subtitle">Phone</span>
									<Link className="contact-link" href="tel:+6285879461353">
										+62 858-7946-1353
									</Link>
								</div>
								<div className="contact-item">
									<span className="subtitle">Email</span>
									<Link
										className="contact-link"
										href="mailto:admin@bening.net.id"
									>
										admin@bening.net.id
									</Link>
									<br />
									<Link
										className="contact-link"
										href="mailto:support@bening.net.id"
									>
										support@bening.net.id
									</Link>
								</div>
								<div className="contact-item">
									<span className="subtitle">Location</span>
									<span className="contact-link">
										Kab.Klaten, Jawa Tengah, Indonesia
									</span>
								</div>
							</div>
						</div>
					</div>
					<div className="hamburger-socials">
						<h5 className="hamburger-title">Follow Us</h5>
						<div className="social-links style-3">
							<ul>
								<li>
									<a href="https://www.facebook.com/" target="_blank">
										<i className="fa-brands fa-facebook-f"></i>
									</a>
								</li>
								<li>
									<a href="https://www.instagram.com/" target="_blank">
										<i className="fa-brands fa-instagram"></i>
									</a>
								</li>
								<li>
									<a href="https://x.com/" target="_blank">
										<i className="fa-brands fa-x-twitter"></i>
									</a>
								</li>
								<li>
									<a href="https://www.linkedin.com/" target="_blank">
										<i className="fa-brands fa-linkedin-in"></i>
									</a>
								</li>
							</ul>
						</div>
					</div>
				</div>
			</div>
		</>
	);
};

export default ContactMenu;
