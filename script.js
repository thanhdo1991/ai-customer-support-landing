// ========== Chat Preview Animation ==========
document.addEventListener('DOMContentLoaded', () => {
  // Respect reduced motion — show final state immediately
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    document.getElementById('typing-msg').style.display = 'none';
    document.getElementById('ai-response').style.display = 'block';
    return;
  }

  const chatBody = document.getElementById('chat-body');
  const typingMsg = document.getElementById('typing-msg');
  const aiResponse = document.getElementById('ai-response');

  if (!chatBody || !typingMsg || !aiResponse) return;

  function startChatAnimation() {
    typingMsg.style.display = 'flex';
    aiResponse.style.display = 'none';

    // After 2s of typing, show response
    setTimeout(() => {
      typingMsg.style.display = 'none';
      aiResponse.style.display = 'block';
      aiResponse.style.animation = 'none';
      aiResponse.offsetHeight; // trigger reflow
      aiResponse.style.animation = 'msg-enter 0.3s ease-out';
    }, 2000);

    // Loop after 7s
    setTimeout(startChatAnimation, 7000);
  }

  // Initial delay then loop
  setTimeout(startChatAnimation, 1500);
});

// ========== Scroll Reveal ==========
(function initScrollReveal() {
  const revealEls = document.querySelectorAll('.bento-card, .step-card, .testimonial-card, .pricing-card, .faq-item');

  // Add .reveal class to each
  revealEls.forEach(el => el.classList.add('reveal'));

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px',
  });

  revealEls.forEach(el => observer.observe(el));
})();

// ========== FAQ Accordion ==========
document.querySelectorAll('.faq-question').forEach(btn => {
  btn.addEventListener('click', () => {
    const item = btn.closest('.faq-item');
    const isActive = item.classList.contains('active');

    // Close all
    document.querySelectorAll('.faq-item.active').forEach(el => {
      el.classList.remove('active');
    });

    // Open clicked (if it wasn't already)
    if (!isActive) item.classList.add('active');
  });
});

// ========== Mobile Menu ==========
const menuBtn = document.getElementById('mobile-menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

if (menuBtn && mobileMenu) {
  menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
  });

  // Close on link click
  mobileMenu.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      mobileMenu.classList.add('hidden');
    });
  });
}
