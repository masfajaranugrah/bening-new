import ButtonPrimary from "../buttons/ButtonPrimary";

const PricingPlanItems = () => {
	return (
		<>
			<div className="col-xl-4 col-md-6">
				<div className="pricing-box wow fadeInUp" data-wow-delay=".5s">
					<div className="pricing-header">
						<h4 className="package-name">20 Mbps</h4>
						<div className="package-desc">
							<p>Internet Stabil untuk Kebutuhan Harian</p>
						</div>
						<div className="package-price">
							<span className="package-currency">Rp</span>
							<span className="price-number">130.000</span>
							<span className="package-period">/ bulan</span>
						</div>
						<div className="pricing-btn">
							<ButtonPrimary
								text={"Pilih Paket"}
								url={"/contact"}
								isTextBtn={true}
							/>
						</div>
					</div>
					<div className="list-items">
						<ul>
							<li>
								<i className="tji-list"></i>Kecepatan hingga 20 Mbps
							</li>
							<li>
								<i className="tji-list"></i>Unlimited tanpa FUP
							</li>
							<li>
								<i className="tji-list"></i>Cocok untuk 1–3 perangkat
							</li>
							<li>
								<i className="tji-list"></i>Streaming & browsing lancar
							</li>
							<li>
								<i className="tji-list"></i>Support teknis responsif
							</li>
							<li>
								<i className="tji-list"></i>Koneksi stabil 24/7
							</li>
						</ul>
					</div>
				</div>
			</div>
			<div className="col-xl-4 col-md-6">
				<div className="pricing-box active wow fadeInUp" data-wow-delay=".7s">
					<div className="pricing-header">
						<h4 className="package-name">30 Mbps</h4>
						<div className="package-desc">
							<p>Lebih Cepat untuk Keluarga & Produktivitas</p>
						</div>
						<div className="package-price">
							<span className="package-currency">Rp</span>
							<span className="price-number">150.000</span>
							<span className="package-period">/ bulan</span>
						</div>
						<div className="pricing-btn">
							<ButtonPrimary
								text={"Pilih Paket"}
								url={"/contact"}
								isTextBtn={true}
							/>
						</div>
					</div>
					<div className="list-items">
						<ul>
							<li>
								<i className="tji-list"></i>Kecepatan hingga 30 Mbps
							</li>
							<li>
								<i className="tji-list"></i>Unlimited tanpa FUP
							</li>
							<li>
								<i className="tji-list"></i>Cocok untuk 3–5 perangkat
							</li>
							<li>
								<i className="tji-list"></i>Streaming HD & meeting online lancar
							</li>
							<li>
								<i className="tji-list"></i>Support teknis prioritas
							</li>
							<li>
								<i className="tji-list"></i>Koneksi stabil 24/7
							</li>
						</ul>
					</div>
				</div>
			</div>
			<div className="col-xl-4 col-md-6">
				<div className="pricing-box wow fadeInUp" data-wow-delay=".9s">
					<div className="pricing-header">
						<h4 className="package-name">50 Mbps</h4>
						<div className="package-desc">
							<p>Performa Maksimal untuk Rumah & Bisnis</p>
						</div>
						<div className="package-price">
							<span className="package-currency">Rp</span>
							<span className="price-number">200.000</span>
							<span className="package-period">/ bulan</span>
						</div>
						<div className="pricing-btn">
							<ButtonPrimary
								text={"Pilih Paket"}
								url={"/contact"}
								isTextBtn={true}
							/>
						</div>
					</div>
					<div className="list-items">
						<ul>
							<li>
								<i className="tji-list"></i>Kecepatan hingga 50 Mbps
							</li>
							<li>
								<i className="tji-list"></i>Unlimited tanpa FUP
							</li>
							<li>
								<i className="tji-list"></i>Cocok untuk banyak perangkat
							</li>
							<li>
								<i className="tji-list"></i>Streaming FHD/4K & gaming lancar
							</li>
							<li>
								<i className="tji-list"></i>Support teknis prioritas
							</li>
							<li>
								<i className="tji-list"></i>Koneksi stabil 24/7
							</li>
						</ul>
					</div>
				</div>
			</div>
		</>
	);
};

export default PricingPlanItems;
