import "./about.css";
import heroabout from "../../imgs/hero_about.png"
import aboutvid from "../../imgs/about_video.png"
import multiicon from "../../imgs/multi_icon.png"
import easyicon from "../../imgs/easyorder_icon.png"
import fastdelivery from "../../imgs/fastdeliveryicon.png"
import about from "../../imgs/about-pic.png"
import p1 from "../../imgs/p1.png"
import p2 from "../../imgs/p2.png"
import p3 from "../../imgs/p3.png"
function About() {


const testimonials = [
  {
    id: 1,
    title: "The best restaurant",
    text: "Last night, we dined at place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles.",
    name: "Sophire Robson",
    city: "Los Angeles, CA",
    img: p1,
  },
  {
    id: 2,
    title: "Simply delicious",
    text: "Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented.",
    name: "Matt Cannon",
    city: "San Diego, CA",
    img: p2,
  },
  {
    id: 3,
    title: "One of a kind restaurant",
    text: "The culinary experience at place is first to none. The atmosphere is vibrant, the food - nothing short of extraordinary. The food was the highlight of our evening. Highly recommended.",
    name: "Andy Smith",
    city: "San Francisco, CA",
    img: p3,
  },
];
  return (
    <>
      {/* Section 1 */}
      <section className="about-hero">
        <div className="about-container">

          <div className="about-image">
            <img
              src={heroabout}
              alt="food"
            />

            <div className="visit-card">
              <h4>Come and visit us</h4>
              <p>📞 (414) 857 - 0107</p>
              <p>✉ happytummy@restaurant.com</p>
              <p>📍 837 W. Marshall Lane Marshalltown</p>
            </div>
          </div>

          <div className="about-text">
            <h1>We provide healthy food for your family.</h1>
            <p style={{ fontWeight: "bold" }}>
              Our story began with a vision to create a unique dining experience that merges fine dining, exceptional service, and a vibrant ambiance.
              Rooted in city's rich culinary culture, we aim to honor our local roots while infusing a global palate.
            </p>
            <p>
              At place, we believe that dining is not just about food, but also about the overall experience. Our staff,
              renowned for their warmth and dedication, strives to make every visit an unforgettable event.
            </p>
          </div>

        </div>
      </section>


      {/* Section 2 */}

      <section className="about-video" style={{ backgroundImage: `url(${aboutvid})` }}>
        <div className="video-overlay">
          <div className="play-btn">▶</div>
          <h1>Feel the authentic & original taste from us</h1>
        </div>
      </section>



      {/* Section 3 */}

      <section className="about-features">
        <div className="feature">

          <img src={multiicon} />
          
          <div className="feat">
            <h4>Multi Cuisine</h4>
            <p>In the new era of technology we look in the future with certainty life.</p>
          </div>

        </div>
        <div className="feature">

          <img src={easyicon} />

          <div className="feat">
            <h4>Easy To Order</h4>
            <p>In the new era of technology we look in the future with certainty life.</p>
          </div>
        </div>
        <div className="feature">

          <img src={fastdelivery} />

          <div className="feat">
            <h4>Fast Delivery</h4>
            <p>In the new era of technology we look in the future with certainty life.</p>
          </div>

        </div>
      </section>



{/* About Information Section */}

<section className="about-info">
  <div className="about-info-container">

    <div className="about-info-content">

      <h2>
        A little information
        <br />
        for our valuable guest
      </h2>

      <p className="about-info-description">
        At place, we believe that dining is not just about food,
        but also about the overall experience. Our staff, renowned
        for their warmth and dedication, strives to make every
        visit an unforgettable event.
      </p>

      <div className="about-stats">

        <div className="about-stat-card">
          <h3>3</h3>
          <p>Locations</p>
        </div>

        <div className="about-stat-card">
          <h3>1995</h3>
          <p>Founded</p>
        </div>

        <div className="about-stat-card">
          <h3>65+</h3>
          <p>Staff Members</p>
        </div>

        <div className="about-stat-card">
          <h3>100%</h3>
          <p>Satisfied Customers</p>
        </div>

      </div>
    </div>

    <div className="about-info-image">
      <img
        src={about}
        alt="Restaurant food preparation"
      />
    </div>

  </div>
</section>


{/* Section 4 - Testimonials */}
<section className="testimonials">
  <h2 className="testimonials-title">What Our Customers Say</h2>

  <div className="testimonials-grid">
    {testimonials.map((t) => (
      <article className="testimonial-card" key={t.id}>
        <h3>“{t.title}”</h3>
        <p className="testimonial-text">{t.text}</p>

        <div className="testimonial-author">
          <img src={t.img} alt={t.name} />
          <div>
            <h4>{t.name}</h4>
            <span>{t.city}</span>
          </div>
        </div>
      </article>
    ))}
  </div>
</section>


      {/* Section 4 */}
      {/*  <section className="about-info">
        <div className="info-container">

          <div className="info-text">
            <h2>A little information for our valuable guest</h2>
            <p>
              At place, we believe that dining is not just about food but
              about the experience.
            </p>

            <div className="info-boxes">
              <div className="box">
                <h3>3</h3>
                <span>Locations</span>
              </div>

              <div className="box">
                <h3>1995</h3>
                <span>Founded</span>
              </div>

              <div className="box">
                <h3>65+</h3>
                <span>Staff Members</span>
              </div>

              <div className="box">
                <h3>100%</h3>
                <span>Satisfied Customers</span>
              </div>
            </div>
          </div>

          <div className="info-image">
            <img
              src="https://images.unsplash.com/photo-1551218808-94e220e084d2"
              alt=""
            />
          </div>

        </div>
      </section> */}
    </>
  );
}

export default About;