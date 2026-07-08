document.addEventListener('DOMContentLoaded', () => {
  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const navMenu = document.getElementById('navMenu');
  const navLinks = document.querySelectorAll('.nav-link');

  if (menuToggle && navMenu) {
    menuToggle.addEventListener('click', () => {
      navMenu.classList.toggle('active');
      const isOpen = navMenu.classList.contains('active');
      menuToggle.innerHTML = isOpen 
        ? `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12"/></svg>`
        : `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16m-7 6h7"/></svg>`;
    });

    // Close menu when clicking links
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        menuToggle.innerHTML = `<svg width="24" height="24" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M4 6h16M4 12h16m-7 6h7"/></svg>`;
      });
    });
  }

  // --- Sticky Header on Scroll ---
  const mainHeader = document.getElementById('mainHeader');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      mainHeader.classList.add('scrolled');
    } else {
      mainHeader.classList.remove('scrolled');
    }
  });

  // --- Smooth Scroll & Active Link Tracking ---
  const sections = document.querySelectorAll('section');
  const scrollSpyOptions = {
    threshold: 0.3,
    rootMargin: '0px 0px -20% 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  }, scrollSpyOptions);

  sections.forEach(section => observer.observe(section));

  // --- Phone Number Input Auto-formatting (+998 (XX) XXX-XX-XX) ---
  const phoneInput = document.getElementById('regPhone');
  if (phoneInput) {
    phoneInput.addEventListener('input', (e) => {
      let inputVal = e.target.value.replace(/\D/g, ''); // Extract digits only
      
      // Auto-start with 998 if empty or partially typed without it
      if (!inputVal.startsWith('998') && inputVal.length > 0) {
        // If they start typing a 2-digit provider code, prefix it
        if (inputVal.length <= 9) {
          inputVal = '998' + inputVal;
        }
      }

      let formatted = '+998';
      
      if (inputVal.length > 3) {
        const providerCode = inputVal.substring(3, 5);
        formatted += ` (${providerCode}`;
      }
      if (inputVal.length > 5) {
        const part1 = inputVal.substring(5, 8);
        formatted += `) ${part1}`;
      }
      if (inputVal.length > 8) {
        const part2 = inputVal.substring(8, 10);
        formatted += `-${part2}`;
      }
      if (inputVal.length > 10) {
        const part3 = inputVal.substring(10, 12);
        formatted += `-${part3}`;
      }
      
      e.target.value = inputVal.length === 0 ? '' : formatted;
    });

    phoneInput.addEventListener('keydown', (e) => {
      // Prevent deleting the prefix +998 easily
      if (e.key === 'Backspace' && e.target.value === '+998 ') {
        e.preventDefault();
        e.target.value = '';
      }
    });
  }

  // --- Registration Form Submission (Mock backend-less) ---
  const regForm = document.getElementById('regForm');
  const successModal = document.getElementById('successModal');
  const modalCloseBtn = document.getElementById('modalCloseBtn');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalTitle = document.getElementById('modalTitle');
  const modalText = document.getElementById('modalText');

  if (regForm) {
    regForm.addEventListener('submit', (e) => {
      e.preventDefault();
      
      const nameInput = document.getElementById('regName');
      const levelSelect = document.getElementById('regLevel');
      
      // Clear previous custom error styling if any
      nameInput.style.borderColor = '';
      phoneInput.style.borderColor = '';
      levelSelect.style.borderColor = '';

      let isValid = true;

      // Validate Name
      if (nameInput.value.trim().length < 3) {
        nameInput.style.borderColor = '#EF4444';
        isValid = false;
      }

      // Validate Phone: must match format completely
      const phoneDigits = phoneInput.value.replace(/\D/g, '');
      if (phoneDigits.length < 12) {
        phoneInput.style.borderColor = '#EF4444';
        isValid = false;
      }

      // Validate level choice
      if (!levelSelect.value) {
        levelSelect.style.borderColor = '#EF4444';
        isValid = false;
      }

      if (isValid) {
        const studentName = nameInput.value.trim();
        // Personalize modal text
        modalTitle.textContent = `Tabriklaymiz, ${studentName}!`;
        modalText.innerHTML = `Siz muvaffaqiyatli ro'yxatdan o'tdingiz. <br><br>Yaqin 15 daqiqa ichida operatorlarimiz <strong>${phoneInput.value}</strong> raqamingizga bog'lanib, bepul sinov darsi vaqti hamda guruhingizni kelishib olishadi.`;
        
        // Show Modal
        successModal.classList.add('active');
        
        // Reset form
        regForm.reset();
      }
    });
  }

  // Modal Closes
  const closeSuccessModal = () => {
    successModal.classList.remove('active');
  };

  if (modalCloseBtn && modalOverlay) {
    modalCloseBtn.addEventListener('click', closeSuccessModal);
    modalOverlay.addEventListener('click', closeSuccessModal);
  }

  // --- Testimonial Certificate Lightbox ---
  const certButtons = document.querySelectorAll('.review-certificate-btn');
  const lightboxModal = document.getElementById('lightboxModal');
  const lightboxImage = document.getElementById('lightboxImage');
  const lightboxCloseBtn = document.getElementById('lightboxCloseBtn');
  const lightboxOverlay = document.getElementById('lightboxOverlay');

  certButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const certUrl = e.currentTarget.getAttribute('data-cert');
      if (certUrl && lightboxImage && lightboxModal) {
        lightboxImage.src = certUrl;
        lightboxModal.classList.add('active');
      }
    });
  });

  const closeLightbox = () => {
    if (lightboxModal) {
      lightboxModal.classList.remove('active');
      // Clear src to save bandwidth and prevent flashes when opened next time
      setTimeout(() => {
        lightboxImage.src = '';
      }, 300);
    }
  };

  if (lightboxCloseBtn && lightboxOverlay) {
    lightboxCloseBtn.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', closeLightbox);
  }

  // --- Scroll Reveal Animation ---
  const revealElements = document.querySelectorAll('.reveal');
  const revealObserverOptions = {
    threshold: 0.15,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
        observer.unobserve(entry.target); // Animate once
      }
    });
  }, revealObserverOptions);

  revealElements.forEach(el => revealObserver.observe(el));

  // --- Newsletter Form Mock Handle ---
  const newsletterForm = document.getElementById('newsletterForm');
  if (newsletterForm) {
    newsletterForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const emailInput = document.getElementById('newsletterEmail');
      
      if (emailInput.value.includes('@')) {
        modalTitle.textContent = "Obuna bo'ldingiz!";
        modalText.textContent = "Siz dars jadvallari va maxsus chegirmalar haqidagi yangiliklarga obuna bo'ldingiz. Rahmat!";
        successModal.classList.add('active');
        newsletterForm.reset();
      }
    });
  }

  // --- Leaflet Map Initialization ---
  try {
    // School Coordinates: Toshkent, Chilonzor 9-kvartal (approx: 41.2828, 69.1855)
    const schoolCoords = [41.2828, 69.1855];
    
    const map = L.map('map', {
      center: schoolCoords,
      zoom: 15,
      scrollWheelZoom: false // Prevent zoom when scrolling page
    });

    // Clean, modern map tiles from CartoDB (lighter and fits the warm/trustworthy aesthetic better than default OSM)
    L.tileLayer('https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 20
    }).addTo(map);

    // Custom Blue & Yellow Pin
    const customIcon = L.divIcon({
      className: 'custom-map-pin',
      html: `
        <div style="
          width: 24px;
          height: 24px;
          background-color: #2563EB;
          border: 4px solid #FFC83B;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(0,0,0,0.3);
        "></div>
      `,
      iconSize: [24, 24],
      iconAnchor: [12, 12]
    });

    L.marker(schoolCoords, { icon: customIcon }).addTo(map)
      .bindPopup(`
        <div style="font-family: 'Outfit', sans-serif; text-align: center;">
          <h4 style="margin: 0 0 4px; color: #2563EB;">Apex Academy</h4>
          <p style="margin: 0; font-size: 12px; color: #475569;">Ingliz tili darslari markazi</p>
        </div>
      `)
      .openPopup();
      
  } catch (error) {
    console.warn("Leaflet Map loading failed or offline:", error);
    // Simple placeholder in map container if offline / fails
    const mapContainer = document.getElementById('map');
    if (mapContainer) {
      mapContainer.innerHTML = `
        <div style="
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          height: 100%;
          background: linear-gradient(135deg, #EFF6FF 0%, #DBEAFE 100%);
          padding: 24px;
          text-align: center;
        ">
          <span style="font-size: 40px; margin-bottom: 12px;">📍</span>
          <h4 style="font-family: 'Outfit', sans-serif; margin-bottom: 8px;">Apex Academy Joylashuvi</h4>
          <p style="color: #475569; font-size: 14px; max-width: 320px; margin-bottom: 16px;">Toshkent sh., Chilonzor tumani, 9-kvartal, Katta Qa'ni ko'chasi, 24-uy</p>
          <a href="https://yandex.com/maps/?text=41.2828,69.1855" target="_blank" class="btn btn-primary" style="padding: 8px 20px; font-size: 13px;">Xaritada ko'rish</a>
        </div>
      `;
    }
  }
});
