/* ============================================================
   script.js — Solvixa Website
   ============================================================ */

/* ─── CONFIG ─── */
const WA_NUMBER = '8801830244478'; // whatsapp number (country code included, no +)
const WA_BASE   = `https://wa.me/${WA_NUMBER}`;

/* ─── CATEGORY DATA ─── */
/*
  demoLinks: per-plan demo links
    - '' or null  → "Coming Soon" button (disabled)
    - URL string  → active "Live Demo" button

  Restaurant & Food Court er Simple/Standard/Premium er link tumi pore add korbe.
  Baki sob category te Coming Soon.
*/
const categories = [
  {
    id: 'restaurant',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&q=80',
    title: 'Restaurant Website',
    desc: 'Elegant dining experiences online',
    plans: [
      {
        name: 'Simple',
        price: '৳3,999',
        popular: false,
        features: ['5 Pages', 'Mobile Responsive', 'Menu Section', 'WhatsApp Button', '7-Day Delivery'],
        demoLink: '' // ← এখানে link add করো
      },
      {
        name: 'Standard',
        price: '৳6,999',
        popular: true,
        features: ['10 Pages', 'Premium Animations', 'Online Reservation', 'Gallery Section', '5-Day Delivery'],
        demoLink: '' // ← এখানে link add করো
      },
      {
        name: 'Premium',
        price: '৳9,999',
        popular: false,
        features: ['Unlimited Pages', 'WhatsApp Ordering', '1 Month Support', '1-Day Delivery'],
        demoLink: 'https://respre.netlify.app/'
      }
    ]
  },
  {
    id: 'foodcourt',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80',
    title: 'Food Court Website',
    desc: 'Multi-vendor food platforms',
    plans: [
      {
        name: 'Simple',
        price: '৳4,999',
        popular: false,
        features: ['5 Pages', 'Mobile Responsive', 'Menu Categories', 'WhatsApp Button', '7-Day Delivery'],
        demoLink: 'https://fcbasic.netlify.app/' // ← এখানে link add করো
      },
      {
        name: 'Standard',
        price: '৳5,999',
        popular: true,
        features: ['10 Pages', 'Cart System', 'Premium Animations', 'Gallery Section', '5-Day Delivery'],
        demoLink: 'https://fcstand.netlify.app/' // ← এখানে link add করো
      },
      {
        name: 'Premium',
        price: '৳7,999',
        popular: false,
        features: ['Unlimited Pages', 'Full Cart & Ordering', 'Admin Panel', '1 Month Support', '3-Day Delivery'],
        demoLink: 'https://foodcpre.netlify.app/' // ← এখানে link add করো
      }
    ]
  },
  {
    id: 'clothing',
    image: 'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=800&q=80',
    title: 'Clothing Brand',
    desc: 'Fashion-forward brand websites',
    plans: [
      { name: 'Simple',   price: '৳3,999',  popular: false, features: ['5 Pages', 'Mobile Responsive', 'Lookbook Section', 'WhatsApp Button', '7-Day Delivery'],  demoLink: '' },
      { name: 'Standard', price: '৳6,999',  popular: true,  features: ['10 Pages', 'Product Catalog', 'Premium Animations', 'Gallery Section', '5-Day Delivery'],   demoLink: '' },
      { name: 'Premium',  price: '৳9,999',  popular: false, features: ['Unlimited Pages', 'Full Ecommerce', 'Admin Panel', '1 Month Support', '3-Day Delivery'],    demoLink: '' }
    ]
  },
  {
    id: 'ecommerce',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&q=80',
    title: 'Ecommerce Store',
    desc: 'Full online shopping experiences',
    plans: [
      { name: 'Simple',   price: '৳5,999',  popular: false, features: ['Product Catalog', 'Mobile Responsive', 'WhatsApp Order', 'Basic Filters', '7-Day Delivery'],           demoLink: '' },
      { name: 'Standard', price: '৳8,999',  popular: true,  features: ['Full Store', 'Cart System', 'Payment Integration', 'Promo Codes', '5-Day Delivery'],                  demoLink: '' },
      { name: 'Premium',  price: '৳13,999', popular: false, features: ['Unlimited Products', 'Admin Panel', 'Analytics', '1 Month Support', '3-Day Delivery'],                demoLink: '' }
    ]
  },
  {
    id: 'corporate',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&q=80',
    title: 'Corporate Business',
    desc: 'Professional business websites',
    plans: [
      { name: 'Simple',   price: '৳3,999', popular: false, features: ['5 Pages', 'Mobile Responsive', 'Contact Form', 'Google Map', '7-Day Delivery'],                        demoLink: '' },
      { name: 'Standard', price: '৳6,999', popular: true,  features: ['10 Pages', 'Team Section', 'Premium Animations', 'Blog Section', '5-Day Delivery'],                    demoLink: '' },
      { name: 'Premium',  price: '৳9,999', popular: false, features: ['Unlimited Pages', 'Admin Panel', 'CRM Integration', '1 Month Support', '3-Day Delivery'],              demoLink: '' }
    ]
  },
  {
    id: 'portfolio',
    image: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&q=80',
    title: 'Portfolio / Personal Brand',
    desc: 'Showcase your talent and work',
    plans: [
      { name: 'Simple',   price: '৳2,999', popular: false, features: ['5 Pages', 'Mobile Responsive', 'Project Gallery', 'Contact Form', '5-Day Delivery'],                   demoLink: '' },
      { name: 'Standard', price: '৳4,999', popular: true,  features: ['10 Pages', 'Premium Animations', 'Blog Section', 'Skills Section', '4-Day Delivery'],                  demoLink: '' },
      { name: 'Premium',  price: '৳7,999', popular: false, features: ['Unlimited Pages', 'CMS Panel', 'SEO Setup', '1 Month Support', '3-Day Delivery'],                      demoLink: '' }
    ]
  }
];

/* ─── LOADER ─── */
window.addEventListener('load', () => {
  setTimeout(() => document.getElementById('loader').classList.add('hide'), 1900);
});

/* ─── PARTICLES ─── */
(function initParticles() {
  const pc = document.getElementById('particles');
  if (!pc) return;
  for (let i = 0; i < 25; i++) {
    const p = document.createElement('div');
    p.className = 'particle';
    p.style.left = Math.random() * 100 + '%';
    p.style.animationDuration = (8 + Math.random() * 12) + 's';
    p.style.animationDelay = (Math.random() * 10) + 's';
    p.style.opacity = Math.random() * 0.7;
    pc.appendChild(p);
  }
})();

/* ─── NAVBAR ─── */
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 50);
});
document.getElementById('navToggle').addEventListener('click', () => {
  document.getElementById('navLinks').classList.toggle('open');
});

/* ─── SCROLL REVEAL ─── */
const obs = new IntersectionObserver(entries => {
  entries.forEach((e, i) => {
    if (e.isIntersecting) {
      setTimeout(() => e.target.classList.add('visible'), i * 80);
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.reveal').forEach(r => obs.observe(r));

/* ─── COUNTER ANIMATION ─── */
const cObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const el = e.target;
      const target = +el.dataset.target;
      let cur = 0;
      const inc = target / 60;
      const t = setInterval(() => {
        cur = Math.min(cur + inc, target);
        el.textContent = Math.floor(cur) + '+';
        if (cur >= target) clearInterval(t);
      }, 20);
      cObs.unobserve(e.target);
    }
  });
}, { threshold: 0.5 });
document.querySelectorAll('[data-target]').forEach(c => cObs.observe(c));

/* ─── BUILD CATEGORY CARDS ─── */
const catGrid = document.getElementById('catGrid');
categories.forEach(cat => {
  const card = document.createElement('div');
  card.className = 'cat-card reveal';
  card.innerHTML = `
    <img src="${cat.image}" alt="${cat.title}" class="cat-image" loading="lazy">
    <div class="cat-body">
      <h3 class="cat-title">${cat.title}</h3>
      <p class="cat-desc">${cat.desc}</p>
      <span class="cat-link">View Packages <i class="fas fa-arrow-right"></i></span>
    </div>
  `;
  card.addEventListener('click', () => openCatModal(cat));
  catGrid.appendChild(card);
  obs.observe(card);
});

/* ─── OPEN CATEGORY MODAL ─── */
function openCatModal(cat) {
  const mc = document.getElementById('modalContent');

  const plansHTML = cat.plans.map(p => {
    const demoBtn = p.demoLink
      ? `<a href="${p.demoLink}" target="_blank" class="btn-demo"><i class="fas fa-eye"></i> Live Demo</a>`
      : `<span class="btn-demo coming-soon"><i class="fas fa-clock"></i> Coming Soon</span>`;

    const orderBtn = p.popular
      ? `<button class="btn-order-filled" onclick="orderNow('${p.name}','${cat.title}')">Order Now</button>`
      : `<button class="btn-order-outline" onclick="orderNow('${p.name}','${cat.title}')">Order Now</button>`;

    return `
      <div class="modal-plan ${p.popular ? 'popular' : ''}">
        ${p.popular ? '<div class="popular-badge">Popular</div>' : ''}
        <div class="modal-plan-name">${p.name}</div>
        <div class="modal-plan-price">${p.price}</div>
        <ul class="modal-plan-features">
          ${p.features.map(f => `<li><i class="fas fa-check-circle"></i>${f}</li>`).join('')}
        </ul>
        <div class="modal-plan-btns">
          ${demoBtn}
          ${orderBtn}
        </div>
      </div>
    `;
  }).join('');

  mc.innerHTML = `
    <h2 class="modal-title">${cat.title} — <span style="background:var(--grad2);-webkit-background-clip:text;-webkit-text-fill-color:transparent;">Choose Package</span></h2>
    <p class="modal-sub">Select the plan that fits your business needs and budget.</p>
    <div class="modal-plans-grid">${plansHTML}</div>
  `;

  document.getElementById('catModal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

/* ─── ORDER NOW (WhatsApp) ─── */
function orderNow(plan, catTitle) {
  const msg = encodeURIComponent(`Hi Solvixa! I'm interested in the ${plan} package for a ${catTitle}. Please share more details.`);
  window.open(`${WA_BASE}?text=${msg}`, '_blank');
}

/* ─── MODAL CLOSE ─── */
document.getElementById('modalClose').addEventListener('click', closeModal);
document.getElementById('catModal').addEventListener('click', e => {
  if (e.target === e.currentTarget) closeModal();
});
function closeModal() {
  document.getElementById('catModal').classList.remove('open');
  document.body.style.overflow = '';
}

/* ─── TESTIMONIAL SLIDER ─── */
let testiIdx = 0;
const track = document.getElementById('testiTrack');
const testiCards = track.querySelectorAll('.testi-card');

function slideTesti(dir) {
  const perView = window.innerWidth <= 768 ? 1 : 3;
  const max = Math.max(0, testiCards.length - perView);
  testiIdx = Math.max(0, Math.min(testiIdx + dir, max));
  const w = testiCards[0].offsetWidth + 24;
  track.style.transform = `translateX(-${testiIdx * w}px)`;
}
document.getElementById('testiPrev').addEventListener('click', () => slideTesti(-1));
document.getElementById('testiNext').addEventListener('click', () => slideTesti(1));
setInterval(() => {
  const perView = window.innerWidth <= 768 ? 1 : 3;
  testiIdx >= testiCards.length - perView ? testiIdx = 0 : testiIdx++;
  slideTesti(0);
}, 5000);

/* ─── FAQ ─── */
document.querySelectorAll('.faq-q').forEach(q => {
  q.addEventListener('click', () => {
    const item = q.parentElement;
    const wasOpen = item.classList.contains('open');
    document.querySelectorAll('.faq-item').forEach(i => i.classList.remove('open'));
    if (!wasOpen) item.classList.add('open');
  });
});

/* ─── PARALLAX ORBS ─── */
document.addEventListener('mousemove', e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  const o1 = document.querySelector('.orb1');
  const o2 = document.querySelector('.orb2');
  if (o1) o1.style.transform = `translate(${x * 0.5}px,${y * 0.5}px)`;
  if (o2) o2.style.transform = `translate(${-x * 0.3}px,${-y * 0.3}px)`;
});
