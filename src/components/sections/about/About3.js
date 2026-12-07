import ButtonPrimary from "@/components/shared/buttons/ButtonPrimary";
import FunfactSingle from "@/components/shared/funfact/FunfactSingle";
import PopupVideo from "@/components/shared/popup-video/PopupVideo";
import Link from "next/link";

const About3 = () => {
	return (
		<section className="h9-about-section section-bottom-gap">
			<div className="container">
				<div className="row">
					<div className="col-12">
						<div className="sec-heading style-8 h9-sec-heading">
							<span className="sub-title wow fadeInUp" data-wow-delay=".3s">
								Tentang kami
							</span>
							<h2
								className="sec-title title-highlight wow fadeInUp"
								data-wow-delay=".3s"
							>
							<span>PT. Bening Media Nusantara</span>
							</h2>
						</div>
						<div className="h9-about-area">
							<div
								className="about-img-area h9-about-img wow fadeInLeft"
								data-wow-delay=".3s"
							>
								<div className="about-img overflow-hidden">
									<img
										src="/images/about/logo.png"
										alt="PT. Bening Media Nusantara"
									/>
								</div>
								<div className="box-area">
									<div
										className="author-info wow fadeInUp"
										data-wow-delay=".3s"
									>
										<h4 className="title">PT. BENING MEDIA NUSANTARA</h4>
  									</div>
								</div>
							</div>
							<div className="h9-about-content">
								<p className="desc wow fadeInUp" data-wow-delay=".4s">
									berdiri pada tanggal 17 Mei 2022 dan bergerak dibidang Konstruksi Jaringan Telekomunikasi (Nomor Induk Usaha 1705220008856). Selaras dengan perkembangan teknologi yang semakin pesat dan terus berkembang, maka PT. Bening Media Nusantara membangun infrastruktur yang memfokuskan pada Teknologi Jaringan Fiber Optic sebagai jawaban akan kebutuhan akses data jaringan di dalam area Industri di Nusantara Indonesia. Jaringan dibangun menggunakan media transmisi berupa infrastruktur serat optik di sepanjang jalan. Untuk mempercepat pengembangan bisnis, PT. Bening Media Nusantara melebarkan sayapnya ke berbagai jenis project dan pengadaan aksesoris pole (tiang) dan FTTH (Fiber To The Home).

Selain fokus pada bidang konstruksi jaringan, PT. Bening Media Nusantara juga bergerak di bidang penyedia jasa instalasi Jaringan dan Pengadaan Barang/Jasa.
								</p>
								<div
									className="h9-about-funfact wow fadeInUp"
									data-wow-delay=".6s"
								>
									 
								</div>
								<div
									className="about-btn-area-2 wow fadeInUp"
									data-wow-delay=".7s"
								>
									<ButtonPrimary text={"Learn More"} url={"/about"} />
									<PopupVideo>
										<Link
											className="video-btn video-popup glightbox"
											data-autoplay="true"
											data-vbtype="video"
											data-maxwidth="1200px"
											href="https://www.youtube.com/watch?v=MLpWrANjFbI"
										>
											<span className="play-btn">
												<i className="tji-play"></i>
											</span>
											<span className="video-text">Play our reels</span>
										</Link>
									</PopupVideo>
								</div>
							</div>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
};

export default About3;
