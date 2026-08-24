(function () {
  // NAVBAR scroll state
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });



  // MOBILE MENU
  const hamburger = document.getElementById('hamburger');
  const navLinks = document.getElementById('navLinks');
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    navLinks.classList.toggle('open');
  });
  navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    hamburger.classList.remove('active'); navLinks.classList.remove('open');
  }));

  // HERO SPOTLIGHT
  const hero = document.getElementById('hero');
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduceMotion && window.matchMedia('(pointer:fine)').matches) {
    hero.addEventListener('mousemove', (e) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty('--mx', ((e.clientX - r.left) / r.width * 100) + '%');
      hero.style.setProperty('--my', ((e.clientY - r.top) / r.height * 100) + '%');
    });
  }

  /* ============================================================
     HERO SLIDESHOW
  ============================================================ */

  const heroSlides = document.querySelectorAll('.hero-bg img');
  const heroDotsContainer = document.getElementById('heroDots');
  const heroCaption = document.getElementById('heroCaption');

  const heroCaptions = [
    'Concert & Festival',
    'Wedding & Celebration',
    'Seminar & Conference',
    'Gathering & Team Building'
  ];

  let currentHeroSlide = 0;
  let heroInterval = null;

  if (heroSlides.length && heroDotsContainer) {

    /* -----------------------------------------
       BUAT DOT NAVIGATION
    ----------------------------------------- */

    heroSlides.forEach((slide, index) => {

      const dot = document.createElement('button');

      dot.className = 'hero-dot';

      dot.type = 'button';

      dot.setAttribute(
        'aria-label',
        `Tampilkan slide ${index + 1}`
      );

      if (index === 0) {
        dot.classList.add('active');
      }

      dot.addEventListener('click', () => {

        showHeroSlide(index);

        restartHeroSlideshow();

      });

      heroDotsContainer.appendChild(dot);
    });


    const heroDots =
      heroDotsContainer.querySelectorAll('.hero-dot');


    /* -----------------------------------------
       TAMPILKAN SLIDE
    ----------------------------------------- */

    function showHeroSlide(index) {

      if (index === currentHeroSlide) {
        return;
      }

      heroSlides.forEach(slide => {
        slide.classList.remove('active');
      });

      heroDots.forEach(dot => {
        dot.classList.remove('active');
      });


      heroSlides[index].classList.add('active');
      heroDots[index].classList.add('active');


      /* Update caption */

      if (heroCaption) {

        heroCaption.classList.remove('active');

        setTimeout(() => {

          heroCaption.textContent =
            heroCaptions[index] || '';

          heroCaption.classList.add('active');

        }, 200);
      }


      currentHeroSlide = index;
    }


    /* -----------------------------------------
       SLIDE BERIKUTNYA
    ----------------------------------------- */

    function nextHeroSlide() {

      const next =
        (currentHeroSlide + 1) % heroSlides.length;

      showHeroSlide(next);
    }


    /* -----------------------------------------
       MULAI SLIDESHOW
    ----------------------------------------- */

    function startHeroSlideshow() {

      clearInterval(heroInterval);

      heroInterval = setInterval(
        nextHeroSlide,
        5000
      );
    }


    /* -----------------------------------------
       RESTART
    ----------------------------------------- */

    function restartHeroSlideshow() {

      clearInterval(heroInterval);

      startHeroSlideshow();
    }


    /* -----------------------------------------
       START
    ----------------------------------------- */

    startHeroSlideshow();
  }


  // REVEAL ON SCROLL
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('visible'); io.unobserve(en.target); } });
  }, { threshold: 0.15 });
  revealEls.forEach(el => io.observe(el));

  // PORTFOLIO DATA (dummy — ganti dengan portfolio asli)
  const portfolioData = [
    { cat: 'wedding', title: 'Pernikahan Adit & Nadia', loc: 'Bandung', year: '2025', img: 'wedding1' },
    { cat: 'corporate', title: 'Anniversary PT Cipta Karya', loc: 'Jakarta', year: '2025', img: 'corp1' },
    { cat: 'seminar', title: 'Seminar Nasional Digitalisasi', loc: 'Surabaya', year: '2024', img: 'seminar1' },
    { cat: 'gathering', title: 'Gathering Tahunan Divisi Sales', loc: 'Bogor', year: '2024', img: 'gathering1' },
    { cat: 'festival', title: 'Festival Kuliner Kota', loc: 'Yogyakarta', year: '2025', img: 'festival1' },
    { cat: 'wedding', title: 'Pernikahan Bimo & Sasa', loc: 'Bali', year: '2024', img: 'wedding2' },
    { cat: 'corporate', title: 'Product Launching Tech Startup', loc: 'Jakarta', year: '2025', img: 'corp2' },
    { cat: 'gathering', title: 'Team Building Outbound', loc: 'Puncak', year: '2024', img: 'gathering2' },
    { cat: 'festival', title: 'Exhibition Produk Kreatif', loc: 'Semarang', year: '2025', img: 'festival2' },
  ];
  const grid = document.getElementById('portfolioGrid');
  portfolioData.forEach((p, i) => {
    const card = document.createElement('div');
    card.className = 'port-card';
    card.dataset.cat = p.cat;
    card.innerHTML = `
      <img src="https://picsum.photos/seed/${p.img}/700/900" alt="${p.title} — foto placeholder, ganti dengan dokumentasi event asli">
      <div class="port-overlay">
        <div class="tag">${p.cat}</div>
        <h3>${p.title}</h3>
        <div class="meta">${p.loc} · ${p.year}</div>
      </div>`;
    card.addEventListener('click', () => openModal(p));
    grid.appendChild(card);
  });

  // FILTERS
  document.getElementById('filters').addEventListener('click', (e) => {
    const btn = e.target.closest('.filter-btn');
    if (!btn) return;
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const f = btn.dataset.filter;
    document.querySelectorAll('.port-card').forEach(c => {
      c.classList.toggle('hidden', f !== 'all' && c.dataset.cat !== f);
    });
  });

  // MODAL
  const overlay = document.getElementById('modal-overlay');
  function openModal(p) {
    document.getElementById('modalImg').src = `https://picsum.photos/seed/${p.img}/900/1100`;
    document.getElementById('modalImg').alt = p.title;
    document.getElementById('modalTag').textContent = p.cat;
    document.getElementById('modalTitle').textContent = p.title;
    document.getElementById('modalLoc').textContent = '📍 ' + p.loc;
    document.getElementById('modalYear').textContent = '🗓 ' + p.year;
    overlay.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeModal() {
    overlay.classList.remove('open');
    document.body.style.overflow = '';
  }
  document.getElementById('modalClose').addEventListener('click', closeModal);
  overlay.addEventListener('click', (e) => { if (e.target === overlay) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  // TESTIMONIAL SLIDER
  const slides = document.querySelectorAll('.testi-slide');
  const navWrap = document.getElementById('testiNav');
  let current = 0;
  slides.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.className = 'testi-dot' + (i === 0 ? ' active' : '');
    dot.addEventListener('click', () => goTo(i));
    navWrap.appendChild(dot);
  });
  const dots = navWrap.querySelectorAll('.testi-dot');
  function goTo(i) {
    slides[current].classList.remove('active');
    dots[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    dots[current].classList.add('active');
  }
  let testiTimer = setInterval(() => goTo((current + 1) % slides.length), 6000);
  navWrap.addEventListener('click', () => { clearInterval(testiTimer); testiTimer = setInterval(() => goTo((current + 1) % slides.length), 6000); });

  /* ============================================================
     FAQ ACCORDION
  ============================================================ */

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach((item) => {

    const question = item.querySelector(".faq-q");

    question.addEventListener("click", () => {

      const isActive = item.classList.contains("active");


      /* Tutup semua FAQ lainnya */

      faqItems.forEach((faq) => {
        faq.classList.remove("active");

        const icon = faq.querySelector(".faq-icon");

        if (icon) {
          icon.textContent = "+";
        }
      });


      /* Jika sebelumnya belum aktif → buka */

      if (!isActive) {

        item.classList.add("active");

        const icon = item.querySelector(".faq-icon");

        if (icon) {
          icon.textContent = "−";
        }

      }

    });

  });


  // WhatsApp admin number — SAMA seperti yang sudah dipakai di website (jangan diganti)
  const WA_NUMBER = '628XXXXXXXXXX'; // TODO: ganti dengan nomor WhatsApp admin asli

  // CONTACT FORM -> WHATSAPP
  document.getElementById('consultForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = id => document.getElementById(id).value.trim() || '-';
    const msg =
      `Halo Solusi Event Mu,

Saya ingin berkonsultasi mengenai event.

Nama: ${val('f-name')}
No. WhatsApp: ${val('f-phone')}
Jenis Event: ${val('f-type')}
Tanggal: ${val('f-date')}
Lokasi: ${val('f-loc')}
Jumlah Peserta: ${val('f-guests')}
Estimasi Budget: ${val('f-budget')}
Kebutuhan: ${val('f-msg')}`;
    window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
  });


  /* ============================================================
     SERVICES — EVENT PRODUCTS DATA
     Diambil dari file SADONYO-ADO.pdf (nama, kategori, harga,
     dan foto produk asli — path gambar di assets/).
     Tambah/ubah produk cukup edit array ini.
  ============================================================ */
  const eventProductsData = [
    {
      tag: 'LED Screen',
      name: 'LED Screen P2',
      price: 'Rp 500.000/m² · Min. Order Rp 4.000.000',
      img: 'assets/product_led_p2.png'
    },
    {
      tag: 'LED Screen',
      name: 'LED Screen P3',
      price: 'Rp 400.000/m² · Min. Order Rp 3.000.000',
      img: 'assets/product_led_p3.png'
    },
    {
      tag: 'Tenda',
      name: 'Tenda Sarnafil 3x3',
      price: 'Rp 500.000/unit · Min. Order 2 unit',
      img: 'assets/product_tenda.png'
    },
    {
      tag: 'Audio',
      name: 'Sound System',
      price: 'Rp 3.500.000/hari/lokasi',
      img: 'assets/product_soundsystem.png'
    },
    {
      tag: 'Power & Utilitas',
      name: 'Silent Genset 30KVA',
      price: 'Rp 1.500.000/8 jam',
      img: 'assets/product_genset.png'
    },
    {
      tag: 'Pendingin',
      name: 'Misty Fan',
      price: 'Rp 250.000/unit · Min. Order 2 unit',
      img: 'assets/product_mistyfan.png'
    }
  ];

  const productGrid = document.getElementById('productGrid');
  if (productGrid) {
    eventProductsData.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <div class="product-card-image">
          <img src="${p.img}" alt="${p.name} — Event Products Solusi Event Mu" loading="lazy">
        </div>
        <div class="product-card-body">
          <span class="product-card-tag">${p.tag}</span>
          <h4>${p.name}</h4>
          <div class="product-card-price">${p.price}</div>
        </div>`;
      productGrid.appendChild(card);
    });
  }

  /* ============================================================
     SERVICES — SMOOTH SCROLL KE DETAIL LAYANAN
     Tombol "Lihat Detail / Lihat Produk / Lihat Konsep" pada
     service card akan smooth-scroll ke section detail terkait,
     dengan offset agar tidak tertutup navbar sticky.
  ============================================================ */
  document.querySelectorAll('[data-scroll-target]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetSel = link.getAttribute('data-scroll-target');
      const target = document.querySelector(targetSel);
      if (!target) return;
      e.preventDefault();
      const navH = nav ? nav.offsetHeight : 0;
      const top = target.getBoundingClientRect().top + window.pageYOffset - (navH + 20);
      window.scrollTo({ top, behavior: 'smooth' });
    });
  });

  /* ============================================================
     SERVICES — CTA WHATSAPP DINAMIS PER LAYANAN
     Setiap tombol .svc-cta pada area Service Details mengirim
     pesan WhatsApp yang berbeda sesuai layanan yang dipilih,
     menggunakan nomor WA_NUMBER yang sama dengan form konsultasi.
  ============================================================ */
  document.querySelectorAll('.svc-cta').forEach(btn => {
    btn.addEventListener('click', () => {
      const serviceName = btn.getAttribute('data-service-name') || 'layanan Solusi Event Mu';
      const msg = `Halo Solusi Event Mu, saya ingin berkonsultasi mengenai layanan ${serviceName}.`;
      window.open(`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`, '_blank');
    });
  });


})();


