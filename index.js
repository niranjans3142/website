const navToggle = document.querySelector('.nav-toggle');
const navLinks = document.querySelector('.nav-links');

navToggle.addEventListener('click', () => {
  navToggle.classList.toggle('active');
  navLinks.classList.toggle('active');
  const expanded = navToggle.getAttribute('aria-expanded') === 'true';
  navToggle.setAttribute('aria-expanded', !expanded);
});

// Optional: Add scroll behavior for nav style
window.addEventListener('scroll', () => {
  const nav = document.querySelector('.top-nav');
  if (window.scrollY > 50) {
    nav.classList.add('scrolled');
  } else {
    nav.classList.remove('scrolled');
  }
});

function openModal() {
    document.getElementById('collageModal').classList.remove('hide');
    document.getElementById('collageModal').classList.add('show');
  }
  
  function closeModal() {
    document.getElementById('collageModal').classList.remove('show');
    document.getElementById('collageModal').classList.add('hide');
  }
  
  function collageModalCertificate() {
    document.getElementById('collageModalCertificate').classList.remove('hide');
    document.getElementById('collageModalCertificate').classList.add('show');
  }
  
  function closeModalCertificate() {
    document.getElementById('collageModalCertificate').classList.remove('show');
    document.getElementById('collageModalCertificate').classList.add('hide');
  }
  
  // Optional: Close modal on background click
  window.onclick = function (event) {
    const modal = document.getElementById('collageModal');
    const modal2 = document.getElementById('collageModalCertificate');
  
    if (event.target === modal || event.target === modal2) {
      closeModal();
      closeModalCertificate();
    }
  }
  
  
  function downloadResume() {
  const resumeUrl = "assets/doc/Niranjan_Singh_Resume.pdf"; // change this to your actual path
  
      // Create a hidden link and click it
      const link = document.createElement("a");
      link.href = resumeUrl;
      link.download = "Niranjan_Singh_Resume.pdf"; // file name for download
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
  }



  (() => {
    const track = document.getElementById("track");
    const cards = Array.from(track.children);
    const prev = document.getElementById("prev");
    const next = document.getElementById("next");
    const dotsBox = document.getElementById("dots");
  
    let current = 0;
    const isMobile = () => matchMedia("(max-width:767px)").matches;
  
    // Create dots
    cards.forEach((_, i) => {
      const dot = document.createElement("span");
      dot.className = "dot";
      dot.addEventListener("click", () => activate(i));
      dotsBox.appendChild(dot);
    });
    const dots = Array.from(dotsBox.children);
  
    const updateUI = (i) => {
      cards.forEach((c, k) => c.classList.toggle("active", k === i));
      dots.forEach((d, k) => d.classList.toggle("active", k === i));
      prev.disabled = i === 0;
      next.disabled = i === cards.length - 1;
    };
  
    const scrollToCard = (i) => {
      const card = cards[i];
      if (!card) return;
      const cardLeft = card.offsetLeft;
      const cardWidth = card.offsetWidth;
      const trackCenter = track.offsetWidth / 2;
      const scrollPos = cardLeft - trackCenter + cardWidth / 2;
  
      track.scrollTo({ left: scrollPos, behavior: "smooth" });
    };
  
    const activate = (i) => {
      if (i === current || i < 0 || i >= cards.length) return;
      current = i;
      updateUI(i);
      scrollToCard(i);
    };
  
    const go = (step) => activate(current + step);
  
    prev.addEventListener("click", () => go(-1));
    next.addEventListener("click", () => go(1));
  
    document.addEventListener("keydown", (e) => {
      if (["ArrowRight", "ArrowDown"].includes(e.key)) go(1);
      if (["ArrowLeft", "ArrowUp"].includes(e.key)) go(-1);
    });
  
    cards.forEach((card, i) => {
      card.addEventListener("click", () => activate(i));
    });
  
    // Swipe support
    let startX = 0;
    track.addEventListener("touchstart", (e) => (startX = e.touches[0].clientX), { passive: true });
    track.addEventListener(
      "touchend",
      (e) => {
        const dx = e.changedTouches[0].clientX - startX;
        if (Math.abs(dx) > 60) go(dx > 0 ? -1 : 1);
      },
      { passive: true }
    );
  
    window.addEventListener("resize", () => scrollToCard(current));
    updateUI(0);
    scrollToCard(0);
  })();



  document.addEventListener('DOMContentLoaded', () => {
    const cards = document.querySelectorAll('.skill-card, .skill-list-card');
  
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.2 });
  
    cards.forEach(card => observer.observe(card));
  });
  