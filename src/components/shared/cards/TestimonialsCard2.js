const TestimonialsCard2 = ({ testimonial }) => {
	const { authorName, desc2 } = testimonial ? testimonial : {};
	return (
		<div className="testimonial-item">
			<span className="quote-icon">
				<i className="tji-quote"></i>
			</span>
			<div className="desc">
				<p>{desc2}</p>
			</div>
			<div className="testimonial-author">
				<div className="author-inner">
					<div className="author-header">
						<h4 className="title">{authorName}</h4>
					</div>
				</div>
			</div>
		</div>
	);
};

export default TestimonialsCard2;
