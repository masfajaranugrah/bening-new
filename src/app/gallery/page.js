import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import Image from "next/image";

const galleryImages = [
	"/images/team/WhatsApp Image 2022-11-10 at 14.18.14.jpeg",
	"/images/team/WhatsApp Image 2022-11-10 at 14.16.38 (1).jpeg",
	"/images/team/WhatsApp Image 2022-11-08 at 19.02.45.jpeg",
	"/images/team/WhatsApp Image 2022-11-03 at 14.27.33.jpeg",
	"/images/team/WhatsApp Image 2022-10-03 at 20.03.19.jpeg",
	"/images/team/WhatsApp Image 2022-10-31 at 08.19.55.jpeg",
	"/images/team/WhatsApp Image 2022-10-02 at 20.43.43.jpeg",
	"/images/team/WhatsApp Image 2022-09-17 at 22.13.01.jpeg",
];

export default function Gallery() {
	return (
		<div>
			<BackToTop />
			<Header />
			<Header isStickyHeader={true} />
			<div id="smooth-wrapper">
				<div id="smooth-content">
					<main>
						<HeaderSpace />
						<HeroInner title={"Gallery"} text={"Gallery"} />
						<section className="tj-project-section section-gap">
							<div className="container">
								<div className="row">
									{galleryImages.map((src, idx) => (
										<div
											key={idx}
											className="col-xl-3 col-md-6 col-sm-6"
										>
											<div className="gallery-item">
												<Image
													src={src}
													alt={`Gallery ${idx + 1}`}
													fill
													sizes="(max-width: 768px) 50vw, 25vw"
													className="object-fit-cover"
												/>
											</div>
										</div>
									))}
								</div>
							</div>
						</section>
					</main>
					<Footer2 />
				</div>
			</div>

			<ClientWrapper />
		</div>
	);
}
