// ============================================================
//  BLOOM & CO. — Single Page App (Vanilla JS)
// ============================================================

// ── DATA ────────────────────────────────────────────────────

const GALLERY = [
  { id:1, cat:'wedding',   title:'Garden Wedding Ceremony',     img:'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80' },
  { id:2, cat:'floral',    title:'Bridal Floral Arch',          img:'https://images.unsplash.com/photo-1487530811015-780d672d1dd2?w=700&q=80' },
  { id:3, cat:'decor',     title:'Elegant Table Setting',       img:'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80' },
  { id:4, cat:'garden',    title:'Outdoor Garden Reception',    img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=80' },
  { id:5, cat:'birthday',  title:'Luxury Birthday Gala',        img:'https://images.unsplash.com/photo-1530103862676-de8c9debad1d?w=700&q=80' },
  { id:6, cat:'corporate', title:'Annual Corporate Gala',       img:'https://images.unsplash.com/photo-1544078751-58fee2d8a03b?w=700&q=80' },
  { id:7, cat:'wedding',   title:'Romantic Candlelit Reception',img:'https://images.unsplash.com/photo-1478146059778-26b5b5f96c19?w=700&q=80' },
  { id:8, cat:'floral',    title:'Centrepiece Collection',      img:'https://images.unsplash.com/photo-1490750967868-88df5691cc5e?w=700&q=80' },
  { id:9, cat:'garden',    title:'Sunlit Garden Ceremony',      img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80' },
  { id:10,cat:'decor',     title:'Draped Ceiling Installation', img:'https://images.unsplash.com/photo-1583939003579-730e3918a45a?w=700&q=80' },
  { id:11,cat:'birthday',  title:'Golden 50th Anniversary',     img:'https://images.unsplash.com/photo-1464347744102-11db6282f854?w=700&q=80' },
  { id:12,cat:'corporate', title:'Product Launch Evening',      img:'https://images.unsplash.com/photo-1511578314322-379afb476865?w=700&q=80' },
  { id:13,cat:'wedding',   title:'Outdoor Aisle Decoration',    img:'https://images.unsplash.com/photo-1606800052052-a08af7148866?w=700&q=80' },
  { id:14,cat:'floral',    title:'Rose and Peony Arrangement',  img:'https://images.unsplash.com/photo-1444021465936-c6ca81d39b84?w=700&q=80' },
  { id:15,cat:'garden',    title:'Evening Garden Dinner',       img:'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=700&q=80' },
  { id:16,cat:'decor',     title:'Fairy Light Canopy',          img:'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?w=700&q=80' },
];

const SLIDES = [
  { img:'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1400&q=80', tag:'Wedding', title:'We craft moments', sub:'you\'ll treasure forever' },
  { img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=80', tag:'Garden Events', title:'Nature as your', sub:'perfect backdrop' },
  { img:'https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1400&q=80', tag:'Décor', title:'Every detail', sub:'tells your story' },
];

const STATS = [
  { target:500, label:'Events Completed', suffix:'+' },
  { target:98,  label:'Client Satisfaction', suffix:'%' },
  { target:12,  label:'Venue Partners', suffix:'' },
  { target:10,  label:'Years Experience', suffix:'' },
];

const SERVICES = [
  { icon:'💍', num:'010', name:'Wedding Planning',      desc:'Full-service wedding coordination from venue selection to the final dance. We handle every detail so you can enjoy your special day.' },
  { icon:'🌸', num:'02', name:'Floral Design',          desc:'Stunning floral arrangements, centerpieces, arches, and installations crafted by our expert florists using the finest blooms.' },
  { icon:'🏛️', num:'03', name:'Venue Decoration',      desc:'Complete venue transformation with lighting, draping, furniture, and custom design elements tailored to your theme.' },
  { icon:'🎉', num:'04', name:'Birthday & Parties',     desc:'From themed children\'s parties to milestone birthday galas — we create celebrations that reflect your personality.' },
  { icon:'🌿', num:'05', name:'Garden Events',          desc:'Breathtaking outdoor events in our curated garden venues. Perfect for ceremonies, receptions, and intimate gatherings.' },
  { icon:'🏢', num:'06', name:'Corporate Events',       desc:'Professional event management for conferences, product launches, team dinners, and company celebrations.' },
];

const VENUES = [
  { name:'The Rose Garden',  cap:'Up to 150 Guests', type:'Outdoor',          img:'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=700&q=80' },
  { name:'Ivory Terrace',    cap:'Up to 80 Guests',  type:'Semi-outdoor',     img:'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=700&q=80' },
  { name:'Grand Pavilion',   cap:'Up to 300 Guests', type:'Indoor / Outdoor', img:'https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=700&q=80' },
];

const TESTIMONIALS = [
  { quote:'They turned our garden into an absolute fairytale. Every detail was perfect — from the floral arch to the table settings. We couldn\'t have asked for more.', name:'Amara & James K.', event:'Wedding, June 2024' },
  { quote:'Our corporate gala was a massive success. The team was professional, creative, and completely stress-free to work with. Highly recommend the Grand package.', name:'Linda M., HR Director', event:'Corporate Event, 2024' },
  { quote:'My daughter\'s quinceañera was beyond magical. The decorations, the flowers, the venue — everything was exactly what she dreamed of. Thank you so much!', name:'Rosa V.', event:'Quinceañera, 2023' },
];

const PRICING = [
  { plan:'Essentials', price:'1,200', note:'Ideal for small events', featured:false, features:['Up to 50 Guests','Basic Floral Décor','Table Settings','Event Coordination (4hrs)','1 Venue Setup'] },
  { plan:'Signature',  price:'3,500', note:'Our most loved package', featured:true,  features:['Up to 150 Guests','Premium Floral Arrangements','Full Venue Transformation','Full-Day Coordination','Lighting & Draping','Garden Venue Access'] },
  { plan:'Grand',      price:'8,000', note:'All-inclusive luxury',   featured:false, features:['Up to 300+ Guests','Luxury Floral & Installations','Multi-Venue Setup','2-Day Full Coordination','Custom Design Concept','Catering Liaison','Photography Partner'] },
];

// ── ROUTER ──────────────────────────────────────────────────

const routes = { home, gallery, venues, pricing, booking };

function navigate(page) {
  window.location.hash = page;
}

function router() {
  const hash = window.location.hash.replace('#', '') || 'home';
  const render = routes[hash] || home;
  const app = document.getElementById('app');
  app.style.opacity = '0';
  setTimeout(() => {
    app.innerHTML = render();
    app.style.opacity = '1';
    window.scrollTo(0, 0);
    afterRender(hash);
  }, 200);
  // update nav active state
  document.querySelectorAll('.nav-links a').forEach(a => {
    a.classList.toggle('active', a.dataset.page === hash);
  });
}

function afterRender(page) {
  initScrollReveal();
  if (page === 'home') {
    initCarousel();
    initCounters();
  }
  if (page === 'gallery') {
    initGallery();
    initLightbox();
  }
  if (page === 'booking') {
    initForm();
  }
}

window.addEventListener('hashchange', router);

// ── NAV ─────────────────────────────────────────────────────

function renderNav() {
  return `
  <nav id="navbar">
    <a href="#home" class="nav-logo">Bloom <span>&</span> Co.</a>
    <ul class="nav-links">
      <li><a href="#home"    data-page="home">Home</a></li>
      <li><a href="#gallery" data-page="gallery">Gallery</a></li>
      <li><a href="#venues"  data-page="venues">Venues</a></li>
      <li><a href="#pricing" data-page="pricing">Pricing</a></li>
      <li><a href="#booking" data-page="booking">Contact</a></li>
    </ul>
    <a href="#booking" class="nav-cta">Book Now</a>
    <button class="hamburger" id="hamburger" aria-label="Menu">
      <span></span><span></span><span></span>
    </button>
    <div class="mobile-menu" id="mobileMenu">
      <a href="#home"    data-page="home">Home</a>
      <a href="#gallery" data-page="gallery">Gallery</a>
      <a href="#venues"  data-page="venues">Venues</a>
      <a href="#pricing" data-page="pricing">Pricing</a>
      <a href="#booking" data-page="booking">Contact</a>
    </div>
  </nav>`;
}

function initNav() {
  const navbar = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    navbar.classList.toggle('scrolled', window.scrollY > 60);
  });
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.toggle('open');
  });
  // close mobile menu on link click
  document.querySelectorAll('.mobile-menu a').forEach(a => {
    a.addEventListener('click', () => document.getElementById('mobileMenu').classList.remove('open'));
  });
}

// ── FOOTER ──────────────────────────────────────────────────

function renderFooter() {
  return `
  <footer>
    <div class="footer-grid">
      <div class="footer-brand">
        <a href="#home" class="nav-logo">Bloom <span>&</span> Co.</a>
        <p>Creating extraordinary events and beautiful spaces that tell your unique story.</p>
      </div>
      <div class="footer-col">
        <h4>Navigate</h4>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#gallery">Gallery</a></li>
          <li><a href="#venues">Venues</a></li>
          <li><a href="#pricing">Pricing</a></li>
          <li><a href="#booking">Book Now</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Services</h4>
        <ul>
          ${SERVICES.map(s => `<li><a href="#booking">${s.name}</a></li>`).join('')}
        </ul>
      </div>
      <div class="footer-col">
        <h4>Contact</h4>
        <ul>
          <li><a href="mailto:hello@bloomandco.com">hello@bloomandco.com</a></li>
          <li><a href="tel:+15550001234">+1 (555) 000-1234</a></li>
          <li>Mon–Sat, 9am–6pm</li>
        </ul>
      </div>
    </div>
    <div class="footer-bottom">
      <p>&copy; ${new Date().getFullYear()} Bloom & Co. Events. All rights reserved.</p>
      <div class="social-links">
        <a href="#" aria-label="Facebook">f</a>
        <a href="#" aria-label="LinkedIn">in</a>
        <a href="#" aria-label="Instagram">ig</a>
        <a href="#" aria-label="Pinterest">p</a>
      </div>
    </div>
  </footer>`;
}

// ── HOME PAGE ────────────────────────────────────────────────

function home() {
  return `
  <!-- HERO CAROUSEL -->
  <section class="hero" id="hero-carousel">
    ${SLIDES.map((s, i) => `
    <div class="slide ${i===0?'active':''}" data-index="${i}">
      <div class="slide-bg"><img src="${s.img}" alt="${s.tag}"/></div>
      <div class="slide-content">
        <p class="hero-tag">${s.tag}</p>
        <h1 class="hero-title">${s.title}<br><em>${s.sub}</em></h1>
        <div class="hero-actions">
          <a href="#booking" class="btn-primary">Plan Your Event</a>
          <a href="#gallery" class="btn-link">View Our Work <span>→</span></a>
        </div>
      </div>
    </div>`).join('')}
    <div class="carousel-dots">
      ${SLIDES.map((_,i) => `<button class="dot ${i===0?'active':''}" data-slide="${i}"></button>`).join('')}
    </div>
    <button class="carousel-nav prev" id="carouselPrev">&#8592;</button>
    <button class="carousel-nav next" id="carouselNext">&#8594;</button>
  </section>

  <!-- MARQUEE -->
  <div class="marquee-wrap">
    <div class="marquee">
      ${['Weddings','Corporate Events','Garden Parties','Birthday Celebrations','Floral Arrangements','Baby Showers','Anniversaries',
         'Weddings','Corporate Events','Garden Parties','Birthday Celebrations','Floral Arrangements','Baby Showers','Anniversaries']
        .map(t => `<span>${t}</span><span class="dot">✦</span>`).join('')}
    </div>
  </div>

  <!-- ABOUT -->
  <section class="about reveal-section" id="about">
    <div class="about-images">
      <img class="about-img-main" src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=700&q=80" alt="Event setup"/>
      <img class="about-img-accent" src="https://images.unsplash.com/photo-1487530811015-780d672d1dd2?w=500&q=80" alt="Floral decoration"/>
      <div class="about-badge"><strong>10</strong><small>Years of Excellence</small></div>
    </div>
    <div class="about-text">
      <p class="section-tag">Our Story</p>
      <h2 class="section-title">Passion meets <em>perfection</em></h2>
      <p>We are a dedicated team of event designers, decorators, and coordinators who believe every celebration deserves to be extraordinary.</p>
      <p>Whether it's an intimate garden dinner or a grand wedding reception, we bring creativity, precision, and heart to every project.</p>
      <div class="about-stats">
        ${STATS.map(s => `
        <div class="stat">
          <div class="stat-num counter" data-target="${s.target}" data-suffix="${s.suffix}">0</div>
          <div class="stat-label">${s.label}</div>
        </div>`).join('')}
      </div>
    </div>
  </section>

  <!-- SERVICES -->
  <section class="services reveal-section">
    <div class="services-header">
      <div>
        <p class="section-tag">What We Offer</p>
        <h2 class="section-title">Our <em>Services</em></h2>
      </div>
      <a href="#booking" class="btn-primary">Get a Quote</a>
    </div>
    <div class="services-grid">
      ${SERVICES.map(s => `
      <div class="service-card reveal-item">
        <div class="service-num">${s.num}</div>
        <div class="service-icon">${s.icon}</div>
        <h3 class="service-name">${s.name}</h3>
        <p class="service-desc">${s.desc}</p>
      </div>`).join('')}
    </div>
  </section>

  <!-- GALLERY PREVIEW -->
  <section class="gallery-preview reveal-section">
    <div class="services-header">
      <div>
        <p class="section-tag">Our Work</p>
        <h2 class="section-title">A glimpse of <em>magic</em></h2>
      </div>
      <a href="#gallery" class="btn-link">View Full Gallery <span>→</span></a>
    </div>
    <div class="preview-grid">
      ${GALLERY.slice(0,5).map((g,i) => `
      <div class="preview-item ${i===0?'large':''} reveal-item">
        <img src="${g.img}" alt="${g.title}"/>
        <div class="preview-overlay">
          <span class="preview-cat">${g.cat}</span>
          <span class="preview-title">${g.title}</span>
        </div>
      </div>`).join('')}
    </div>
  </section>

  <!-- TESTIMONIALS -->
  <section class="testimonials reveal-section">
    <p class="section-tag center">Kind Words</p>
    <h2 class="section-title center">What our clients <em>say</em></h2>
    <div class="testimonials-grid">
      ${TESTIMONIALS.map(t => `
      <div class="testimonial-card reveal-item">
        <div class="testimonial-quote">"</div>
        <div class="stars">★★★★★</div>
        <p class="testimonial-text">${t.quote}</p>
        <div class="testimonial-author">
          <strong>${t.name}</strong>
          <span>${t.event}</span>
        </div>
      </div>`).join('')}
    </div>
  </section>

  <!-- CTA -->
  <section class="cta-section">
    <p class="section-tag center">Let's Begin</p>
    <h2 class="section-title center">Ready to plan your <em>perfect</em> event?</h2>
    <p class="cta-desc">Share your email and we'll reach out to discuss your vision, date, and how we can make it unforgettable.</p>
    <form class="cta-form" id="ctaForm">
      <input type="email" placeholder="Your email address" required/>
      <button type="submit">Send Inquiry</button>
    </form>
    <p id="cta-msg"></p>
  </section>

  ${renderFooter()}`;
}

// ── GALLERY PAGE ─────────────────────────────────────────────

function gallery() {
  const cats = ['all', 'wedding', 'birthday', 'corporate', 'garden', 'floral', 'decor'];
  return `
  <div class="page-hero">
    <div class="page-hero-bg"><img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1400&q=80" alt="Gallery"/></div>
    <div class="page-hero-content">
      <p class="page-hero-tag">Our Portfolio</p>
      <h1 class="page-hero-title">A gallery of <em>beautiful</em> moments</h1>
    </div>
  </div>

  <div class="filter-section">
    <p class="filter-label">Browse by Category</p>
    <div class="filter-tabs" id="filterTabs">
      ${cats.map(c => `<button class="filter-btn ${c==='all'?'active':''}" data-filter="${c}">${c === 'all' ? 'All Events' : c.charAt(0).toUpperCase()+c.slice(1)}</button>`).join('')}
    </div>
  </div>

  <div class="gallery-section">
    <p class="gallery-count">Showing <span id="count">${GALLERY.length}</span> events</p>
    <div class="masonry" id="masonryGrid">
      ${GALLERY.map((g, i) => `
      <div class="masonry-item" data-cat="${g.cat}" data-index="${i}">
        <img src="${g.img}" alt="${g.title}" loading="lazy"/>
        <div class="masonry-overlay">
          <div class="masonry-cat">${g.cat}</div>
          <div class="masonry-title">${g.title}</div>
        </div>
        <div class="masonry-zoom">+</div>
      </div>`).join('')}
    </div>
  </div>

  <!-- LIGHTBOX -->
  <div class="lightbox" id="lightbox">
    <button class="lightbox-nav prev" id="lbPrev">&#8592;</button>
    <div class="lightbox-inner">
      <button class="lightbox-close" id="lbClose">&#10005;</button>
      <img class="lightbox-img" id="lbImg" src="" alt=""/>
      <div class="lightbox-caption">
        <div class="lightbox-caption-cat" id="lbCat"></div>
        <div class="lightbox-caption-title" id="lbTitle"></div>
      </div>
    </div>
    <button class="lightbox-nav next" id="lbNext">&#8594;</button>
    <div class="lightbox-counter" id="lbCounter"></div>
  </div>

  <div class="cta-strip">
    <div class="cta-strip-text">
      <h2>Love what you see?<br>Let's create something <em>for you.</em></h2>
      <p>Every event in our gallery started with a single conversation.</p>
    </div>
    <a href="#booking" class="btn-primary">Book a Consultation</a>
  </div>
  ${renderFooter()}`;
}

// ── VENUES PAGE ──────────────────────────────────────────────

function venues() {
  return `
  <div class="page-hero">
    <div class="page-hero-bg"><img src="https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=1400&q=80" alt="Venues"/></div>
    <div class="page-hero-content">
      <p class="page-hero-tag">Our Spaces</p>
      <h1 class="page-hero-title">Gardens available <em>for your event</em></h1>
    </div>
  </div>

  <section class="venues-section reveal-section">
    <div class="venues-intro">
      <p class="section-tag">Curated Spaces</p>
      <h2 class="section-title">Three stunning <em>venues</em></h2>
      <p class="venues-desc">Each of our venues has been carefully selected and maintained to provide the perfect setting for any occasion. From intimate garden parties to grand celebrations.</p>
    </div>
    <div class="venues-list">
      ${VENUES.map((v, i) => `
      <div class="venue-full reveal-item ${i%2===1?'reverse':''}">
        <div class="venue-full-img"><img src="${v.img}" alt="${v.name}"/></div>
        <div class="venue-full-info">
          <span class="venue-type">${v.type}</span>
          <h3 class="venue-full-name">${v.name}</h3>
          <p class="venue-full-cap">${v.cap}</p>
          <p class="venue-full-desc">This beautifully maintained space offers a breathtaking setting for any event. With its natural charm and elegant atmosphere, it creates the perfect backdrop for unforgettable memories.</p>
          <ul class="venue-features">
            <li>✦ Dedicated event coordinator</li>
            <li>✦ On-site parking available</li>
            <li>✦ Accessible facilities</li>
            <li>✦ Flexible layout options</li>
          </ul>
          <a href="#booking" class="btn-primary">Enquire About This Venue</a>
        </div>
      </div>`).join('')}
    </div>
  </section>
  ${renderFooter()}`;
}

// ── PRICING PAGE ─────────────────────────────────────────────

function pricing() {
  return `
  <div class="page-hero">
    <div class="page-hero-bg"><img src="https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?w=1400&q=80" alt="Pricing"/></div>
    <div class="page-hero-content">
      <p class="page-hero-tag">Packages</p>
      <h1 class="page-hero-title">Simple, <em>transparent</em> pricing</h1>
    </div>
  </div>

  <section class="pricing-section reveal-section">
    <div class="pricing-intro">
      <p class="section-tag center">Choose Your Package</p>
      <h2 class="section-title center">Tailored to your <em>vision</em></h2>
      <p class="pricing-desc">All packages can be fully customized. Prices shown are starting points — final pricing depends on guest count, venue, and specific requirements.</p>
    </div>
    <div class="pricing-grid">
      ${PRICING.map(p => `
      <div class="price-card reveal-item ${p.featured?'featured':''}">
        ${p.featured ? '<div class="featured-badge">Most Popular</div>' : ''}
        <div class="price-plan">${p.plan}</div>
        <div class="price-amount"><sup>$</sup>${p.price}</div>
        <div class="price-note">${p.note}</div>
        <ul class="price-features">
          ${p.features.map(f => `<li>${f}</li>`).join('')}
        </ul>
        <a href="#booking" class="btn-outline">Get Started</a>
      </div>`).join('')}
    </div>
    <div class="pricing-note reveal-item">
      <p>Need something custom? <a href="#booking">Contact us</a> for a personalized quote.</p>
    </div>
  </section>
  ${renderFooter()}`;
}

// ── BOOKING PAGE ─────────────────────────────────────────────

function booking() {
  return `
  <div class="page-hero short">
    <div class="page-hero-bg"><img src="https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=1400&q=80" alt="Booking"/></div>
    <div class="page-hero-content">
      <p class="page-hero-tag">Get In Touch</p>
      <h1 class="page-hero-title">Let's plan your <em>perfect day</em></h1>
    </div>
  </div>

  <section class="booking-section reveal-section">
    <div class="booking-info">
      <p class="section-tag">Contact Us</p>
      <h2 class="section-title">We'd love to <em>hear from you</em></h2>
      <p class="booking-desc">Fill out the form and one of our event specialists will be in touch within 24 hours to discuss your vision.</p>
      <div class="contact-details">
        <div class="contact-item"><span class="contact-icon">📧</span><div><strong>Email</strong><p>hello@bloomandco.com</p></div></div>
        <div class="contact-item"><span class="contact-icon">📞</span><div><strong>Phone</strong><p>+1 (555) 000-1234</p></div></div>
        <div class="contact-item"><span class="contact-icon">🕐</span><div><strong>Hours</strong><p>Mon–Sat, 9am–6pm</p></div></div>
      </div>
    </div>

    <form class="booking-form" id="bookingForm" novalidate>
      <div class="form-row">
        <div class="form-group">
          <label for="fname">First Name *</label>
          <input type="text" id="fname" name="fname" placeholder="Jane"/>
          <span class="form-error" id="fname-err"></span>
        </div>
        <div class="form-group">
          <label for="lname">Last Name *</label>
          <input type="text" id="lname" name="lname" placeholder="Smith"/>
          <span class="form-error" id="lname-err"></span>
        </div>
      </div>
      <div class="form-group">
        <label for="email">Email Address *</label>
        <input type="email" id="email" name="email" placeholder="jane@example.com"/>
        <span class="form-error" id="email-err"></span>
      </div>
      <div class="form-group">
        <label for="phone">Phone Number</label>
        <input type="tel" id="phone" name="phone" placeholder="+1 (555) 000-0000"/>
      </div>
      <div class="form-row">
        <div class="form-group">
          <label for="eventType">Event Type *</label>
          <select id="eventType" name="eventType">
            <option value="">Select an event type</option>
            <option>Wedding</option>
            <option>Birthday Party</option>
            <option>Corporate Event</option>
            <option>Garden Party</option>
            <option>Anniversary</option>
            <option>Baby Shower</option>
            <option>Other</option>
          </select>
          <span class="form-error" id="eventType-err"></span>
        </div>
        <div class="form-group">
          <label for="date">Event Date *</label>
          <input type="date" id="date" name="date"/>
          <span class="form-error" id="date-err"></span>
        </div>
      </div>
      <div class="form-group">
        <label for="guests">Estimated Guest Count</label>
        <select id="guests" name="guests">
          <option>Under 50</option>
          <option>50 – 100</option>
          <option>100 – 200</option>
          <option>200+</option>
        </select>
      </div>
      <div class="form-group">
        <label for="message">Tell Us About Your Event *</label>
        <textarea id="message" name="message" rows="5" placeholder="Share your vision, theme, special requirements..."></textarea>
        <span class="form-error" id="message-err"></span>
      </div>
      <div class="form-group checkbox-group">
        <label class="checkbox-label">
          <input type="checkbox" id="agree" name="agree"/>
          <span>I agree to be contacted by Bloom & Co. regarding my enquiry</span>
        </label>
        <span class="form-error" id="agree-err"></span>
      </div>
      <button type="submit" class="btn-submit" id="submitBtn">
        <span id="btnText">Send My Enquiry</span>
        <span id="btnLoader" style="display:none">Sending...</span>
      </button>
      <div id="form-success" class="form-success" style="display:none">
        <span>✦</span>
        <h3>Thank you! We'll be in touch within 24 hours.</h3>
        <p>Check your inbox for a confirmation email.</p>
      </div>
    </form>
  </section>
  ${renderFooter()}`;
}

// ── CAROUSEL ─────────────────────────────────────────────────

function initCarousel() {
  const slides = document.querySelectorAll('.slide');
  const dots = document.querySelectorAll('.dot');
  if (!slides.length) return;
  let current = 0;
  let interval;

  function goTo(n) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = (n + slides.length) % slides.length;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }

  function startAuto() {
    interval = setInterval(() => goTo(current + 1), 5000);
  }

  function resetAuto() {
    clearInterval(interval);
    startAuto();
  }

  document.getElementById('carouselPrev').addEventListener('click', () => { goTo(current - 1); resetAuto(); });
  document.getElementById('carouselNext').addEventListener('click', () => { goTo(current + 1); resetAuto(); });
  dots.forEach(d => d.addEventListener('click', () => { goTo(+d.dataset.slide); resetAuto(); }));
  startAuto();
}

// ── COUNTERS ─────────────────────────────────────────────────

function initCounters() {
  const counters = document.querySelectorAll('.counter');
  if (!counters.length) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      const el = entry.target;
      const target = +el.dataset.target;
      const suffix = el.dataset.suffix || '';
      let start = 0;
      const duration = 1800;
      const step = Math.ceil(target / (duration / 16));

      const timer = setInterval(() => {
        start = Math.min(start + step, target);
        el.textContent = start + suffix;
        if (start >= target) clearInterval(timer);
      }, 16);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

// ── GALLERY FILTERS & LIGHTBOX ───────────────────────────────

function initGallery() {
  const grid = document.getElementById('masonryGrid');
  const tabs = document.getElementById('filterTabs');
  const countEl = document.getElementById('count');
  if (!grid || !tabs) return;

  let visibleData = [...GALLERY];

  tabs.addEventListener('click', e => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    tabs.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const filter = btn.dataset.filter;
    visibleData = filter === 'all' ? GALLERY : GALLERY.filter(g => g.cat === filter);
    countEl.textContent = visibleData.length;

    // Re-render with animation
    grid.style.opacity = '0';
    setTimeout(() => {
      grid.innerHTML = visibleData.map((g, i) => `
        <div class="masonry-item" data-cat="${g.cat}" data-index="${i}" style="opacity:0;transform:translateY(16px);transition:opacity 0.4s ease ${i*0.04}s, transform 0.4s ease ${i*0.04}s">
          <img src="${g.img}" alt="${g.title}" loading="lazy"/>
          <div class="masonry-overlay">
            <div class="masonry-cat">${g.cat}</div>
            <div class="masonry-title">${g.title}</div>
          </div>
          <div class="masonry-zoom">+</div>
        </div>`).join('');
      grid.style.opacity = '1';
      requestAnimationFrame(() => {
        grid.querySelectorAll('.masonry-item').forEach(item => {
          item.style.opacity = '1';
          item.style.transform = 'translateY(0)';
        });
      });
      bindGalleryClicks();
    }, 250);
  });

  bindGalleryClicks();
}

function bindGalleryClicks() {
  document.querySelectorAll('.masonry-item').forEach(item => {
    item.addEventListener('click', () => {
      const idx = +item.dataset.index;
      openLightbox(idx);
    });
  });
}

function initLightbox() {
  let current = 0;
  let data = GALLERY;

  window._openLightbox = function(idx) {
    // get current visible data from filter
    const activeFilter = document.querySelector('.filter-btn.active');
    const filter = activeFilter ? activeFilter.dataset.filter : 'all';
    data = filter === 'all' ? GALLERY : GALLERY.filter(g => g.cat === filter);
    current = idx;
    showLb();
    document.getElementById('lightbox').classList.add('open');
    document.body.style.overflow = 'hidden';
  };

  function showLb() {
    const item = data[current];
    if (!item) return;
    document.getElementById('lbImg').src = item.img;
    document.getElementById('lbCat').textContent = item.cat;
    document.getElementById('lbTitle').textContent = item.title;
    document.getElementById('lbCounter').textContent = `${current+1} / ${data.length}`;
  }

  function close() {
    document.getElementById('lightbox').classList.remove('open');
    document.body.style.overflow = '';
  }

  function nav(dir) {
    current = (current + dir + data.length) % data.length;
    const img = document.getElementById('lbImg');
    img.style.opacity = '0';
    setTimeout(() => { showLb(); img.style.opacity = '1'; }, 200);
    img.style.transition = 'opacity 0.2s';
  }

  document.getElementById('lbClose').addEventListener('click', close);
  document.getElementById('lbPrev').addEventListener('click', () => nav(-1));
  document.getElementById('lbNext').addEventListener('click', () => nav(1));
  document.getElementById('lightbox').addEventListener('click', e => {
    if (e.target === document.getElementById('lightbox')) close();
  });
  document.addEventListener('keydown', e => {
    if (!document.getElementById('lightbox').classList.contains('open')) return;
    if (e.key === 'ArrowRight') nav(1);
    if (e.key === 'ArrowLeft') nav(-1);
    if (e.key === 'Escape') close();
  });
}

// patch openLightbox calls
function openLightbox(idx) {
  if (window._openLightbox) window._openLightbox(idx);
}

// ── SCROLL REVEAL ────────────────────────────────────────────

function initScrollReveal() {
  const items = document.querySelectorAll('.reveal-item');
  const observer = new IntersectionObserver(entries => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.style.opacity = '1';
          entry.target.style.transform = 'translateY(0)';
        }, i * 80);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  items.forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(24px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// ── FORM VALIDATION ──────────────────────────────────────────

function initForm() {
  // CTA mini form on home
  const ctaForm = document.getElementById('ctaForm');
  if (ctaForm) {
    ctaForm.addEventListener('submit', e => {
      e.preventDefault();
      document.getElementById('cta-msg').textContent = '✦ Thank you! We\'ll be in touch within 24 hours.';
      ctaForm.reset();
    });
  }

  const form = document.getElementById('bookingForm');
  if (!form) return;

  const rules = {
    fname:     { required: true, minLen: 2,  msg: 'Please enter your first name (min 2 characters).' },
    lname:     { required: true, minLen: 2,  msg: 'Please enter your last name.' },
    email:     { required: true, pattern: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, msg: 'Please enter a valid email address.' },
    eventType: { required: true, msg: 'Please select an event type.' },
    date:      { required: true, future: true, msg: 'Please select a future date for your event.' },
    message:   { required: true, minLen: 20, msg: 'Please tell us a bit more about your event (min 20 characters).' },
    agree:     { checkbox: true, msg: 'Please agree to be contacted.' },
  };

  function validate(field, value) {
    const rule = rules[field];
    if (!rule) return '';
    if (rule.checkbox) return document.getElementById(field).checked ? '' : rule.msg;
    if (rule.required && !value.trim()) return rule.msg;
    if (rule.minLen && value.trim().length < rule.minLen) return rule.msg;
    if (rule.pattern && !rule.pattern.test(value)) return rule.msg;
    if (rule.future) {
      const chosen = new Date(value);
      const today = new Date(); today.setHours(0,0,0,0);
      if (isNaN(chosen) || chosen < today) return rule.msg;
    }
    return '';
  }

  function showError(field, msg) {
    const errEl = document.getElementById(`${field}-err`);
    const input = document.getElementById(field);
    if (errEl) errEl.textContent = msg;
    if (input) input.classList.toggle('invalid', !!msg);
  }

  // Live validation on blur
  Object.keys(rules).forEach(field => {
    const input = document.getElementById(field);
    if (!input) return;
    const evt = input.type === 'checkbox' ? 'change' : 'blur';
    input.addEventListener(evt, () => {
      showError(field, validate(field, input.value));
    });
    input.addEventListener('input', () => {
      if (input.classList.contains('invalid')) {
        showError(field, validate(field, input.value));
      }
    });
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;
    Object.keys(rules).forEach(field => {
      const input = document.getElementById(field);
      const val = input ? input.value : '';
      const err = validate(field, val);
      showError(field, err);
      if (err) valid = false;
    });

    if (!valid) {
      // Scroll to first error
      const first = form.querySelector('.invalid');
      if (first) first.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }

    // Simulate sending
    const btn = document.getElementById('submitBtn');
    document.getElementById('btnText').style.display = 'none';
    document.getElementById('btnLoader').style.display = 'inline';
    btn.disabled = true;

    setTimeout(() => {
      form.style.display = 'none';
      document.getElementById('form-success').style.display = 'flex';
    }, 1500);
  });
}

// ── BOOT ─────────────────────────────────────────────────────

document.addEventListener('DOMContentLoaded', () => {
  document.getElementById('nav-placeholder').innerHTML = renderNav();
  initNav();
  router();

  // Also init CTA form if on home
  window.addEventListener('hashchange', () => {
    setTimeout(() => {
      const ctaForm = document.getElementById('ctaForm');
      if (ctaForm) {
        ctaForm.addEventListener('submit', e => {
          e.preventDefault();
          document.getElementById('cta-msg').textContent = '✦ Thank you! We\'ll be in touch within 24 hours.';
          ctaForm.reset();
        });
      }
    }, 300);
  });
});
