"use client";
import getFooterMarqueeItems from "@/libs/getFooterMarqueeItems";
import { Autoplay, FreeMode } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

const MarqueeSlider1 = () => {
	const items = getFooterMarqueeItems();
	return (
		<Swiper
			slidesPerView="auto"
			spaceBetween={0}
			loop={true}
			speed={8000}
			allowTouchMove={false}
			freeMode={true}
			autoplay={{
				delay: 1,
				disableOnInteraction: false,
				pauseOnMouseEnter: false,
			}}
			className="marquee-slider"
			modules={[Autoplay, FreeMode]}
		>
			{items?.length
				? items?.map(({ title }, idx) => (
						<SwiperSlide key={idx} className="marquee-item">
							<h4 className="marquee-text">{title}</h4>
							<div className="marquee-img">
								<span
									className="marquee-img-wrapper"
									style={{
										color: "var(--tj-color-common-white)",
										display: "inline-flex",
										alignItems: "center",
										height: "100%",
									}}
								>
									<svg
										viewBox="0 0 24 24"
										fill="currentColor"
										style={{ height: "60%", width: "auto", display: "block" }}
										aria-hidden="true"
									>
										<path d="M12 0l2.5 9.5L24 12l-9.5 2.5L12 24l-2.5-9.5L0 12l9.5-2.5L12 0z" />
									</svg>
								</span>
							</div>
						</SwiperSlide>
				  ))
				: ""}
		</Swiper>
	);
};

export default MarqueeSlider1;
