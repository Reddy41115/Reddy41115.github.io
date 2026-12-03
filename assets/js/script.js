$(function () {
  $('#menu').on('click', function () {
    $(this).toggleClass('fa-times');
    $('.navbar').toggleClass('nav-toggle');
    $(this).attr('aria-expanded', $('.navbar').hasClass('nav-toggle'));
  });
  $(window).on('scroll load', function () {
    $('#menu').removeClass('fa-times').attr('aria-expanded', 'false');
    $('.navbar').removeClass('nav-toggle');
    $('#scroll-top').toggleClass('active', window.scrollY > 60);
    $('section[id]').each(function () {
      const top = $(window).scrollTop(), offset = $(this).offset().top - 160;
      if (top >= offset && top < offset + $(this).outerHeight()) {
        $('.navbar a').removeClass('active');
        $('.navbar a[href="#' + this.id + '"]').addClass('active');
      }
    });
  });
  $('a[href^="#"]').on('click', function (e) {
    const target = $(this.getAttribute('href'));
    if (target.length) { e.preventDefault(); $('html, body').animate({ scrollTop: target.offset().top - 60 }, 500); }
  });
});

if (window.Typed) {
  new Typed('.typing-text', { strings: ['Azure Data Engineer', 'Databricks Engineer', 'PySpark Developer', 'Cloud Data Engineer'], loop: true, typeSpeed: 48, backSpeed: 25, backDelay: 900 });
}
if (window.VanillaTilt) VanillaTilt.init(document.querySelectorAll('.tilt'), { max: 10, speed: 400 });
if (window.ScrollReveal) {
  const sr = ScrollReveal({ origin: 'top', distance: '55px', duration: 850, reset: false });
  ['.home .content h2', '.home .content p', '.home .content .btn', '.home .image', '.about .content', '.skills .stat, .skills .skill-card, .skills .pipeline-wrap', '.awards .award-card', '.education .box', '.experience .timeline .container', '.contact .container'].forEach(s => sr.reveal(s, { interval: 100 }));
}

// ---------------------------------------------------------------------------
// CONTACT FORM
// Delivery options (most reliable first):
//  1. Web3Forms  - paste a free access key below (get it at https://web3forms.com
//                  by entering srym41115@gmail.com; the key arrives by email instantly).
//                  No activation step, works on GitHub Pages.
//  2. FormSubmit - used when no Web3Forms key is set. It needs a ONE-TIME activation:
//                  the first submission sends an "Activate Form" email to the inbox
//                  (check Spam / Promotions) and you must click it.
//  If the service rejects the message, the visitor's email app opens automatically
//  with every detail pre-filled, so a message is never silently lost.
// ---------------------------------------------------------------------------
const WEB3FORMS_ACCESS_KEY = '';           // <-- paste your Web3Forms key here (optional but recommended)
const OWNER_EMAIL = 'srym41115@gmail.com';

const contactForm = document.getElementById('contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = document.getElementById('submit-button');
    const status = document.getElementById('form-status');
    const originalButton = button.innerHTML;
    const f = new FormData(contactForm);
    button.disabled = true;
    button.innerHTML = 'Sending… <i class="fas fa-spinner fa-spin"></i>';
    status.textContent = 'Sending your message…';

    const useWeb3 = WEB3FORMS_ACCESS_KEY.trim() !== '';
    try {
      let response;
      if (useWeb3) {
        response = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_ACCESS_KEY.trim(),
            subject: 'New portfolio message from ' + (f.get('name') || 'a visitor'),
            from_name: f.get('name'), name: f.get('name'), email: f.get('email'),
            phone: f.get('phone'), message: f.get('message'), botcheck: ''
          })
        });
      } else {
        response = await fetch(contactForm.action, { method: 'POST', body: f, headers: { 'Accept': 'application/json' } });
      }
      let result = {};
      try { result = await response.json(); } catch (_) { throw new Error('Unreadable response from the contact service.'); }
      const ok = response.ok && (result.success === true || result.success === 'true');
      if (!ok) throw new Error(result.message || 'The contact service did not accept the message.');

      status.textContent = 'Thank you! Your message has been sent. I will reply to your email soon.';
      contactForm.reset();
    } catch (error) {
      console.error('Portfolio contact form:', error);
      const body = 'Name: ' + (f.get('name') || '') + '\nEmail: ' + (f.get('email') || '') + '\nPhone: ' + (f.get('phone') || '') + '\n\n' + (f.get('message') || '');
      const mailto = 'mailto:' + OWNER_EMAIL + '?subject=' + encodeURIComponent('Portfolio contact – ' + (f.get('name') || '')) + '&body=' + encodeURIComponent(body);
      status.innerHTML = 'Opening your email app so you can send this directly… If nothing opens, <a href="' + mailto + '" style="text-decoration:underline;font-weight:700">click here</a> or write to <b>' + OWNER_EMAIL + '</b>.';
      window.location.href = mailto;
    } finally {
      button.disabled = false;
      button.innerHTML = originalButton;
    }
  });
}

document.addEventListener('visibilitychange', () => {
  document.title = document.visibilityState === 'visible' ? 'Portfolio | Muragam Reddappa Yadav' : 'Reddappa | Portfolio';
});
