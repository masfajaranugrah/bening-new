import fs from "fs";
import path from "path";
import Footer2 from "@/components/layout/footer/Footer2";
import Header from "@/components/layout/header/Header";
import HeroInner from "@/components/sections/hero/HeroInner";
import BackToTop from "@/components/shared/others/BackToTop";
import HeaderSpace from "@/components/shared/others/HeaderSpace";
import ClientWrapper from "@/components/shared/wrappers/ClientWrapper";
import Image from "next/image";

const teamDir = path.join(process.cwd(), "public/images/team");
const galleryImages = fs.existsSync(teamDir)
	? fs.readdirSync(teamDir)
		.filter((f) => /\.(jpg|jpeg|png|webp|gif|svg)$/i.test(f))
		.sort()
		.map((f) => "/images/team/" + f)
	: [];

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
										<div key={idx} className="col-xl-3 col-md-6 col-sm-6">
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
