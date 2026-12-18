/* ==========================================================================
   S.M. Treasury Advisory Services — site interactions
   1. Mobile navigation
   2. Sticky header state
   3. Scroll reveal
   4. FAQ accordion
   5. Contact enquiry form -> tables/enquiries
   ========================================================================== */
(function () {
  'use strict';

  /* ---------- 1. Mobile navigation ---------- */
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('primaryNav');

  function closeNav() {
    if (!nav || !toggle) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open navigation menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var open = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    });

    // Close after choosing a destination on small screens
    nav.addEventListener('click', function (e) {
      if (e.target.closest('a') && window.matchMedia('(max-width: 900px)').matches) {
        closeNav();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeNav();
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 900) closeNav();
    });
  }

  /* ---------- 2. Sticky header state ---------- */
  var header = document.getElementById('siteHeader');
  if (header) {
    var onScroll = function () {
      header.classList.toggle('is-scrolled', window.scrollY > 8);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ---------- 3. Scroll reveal ---------- */
  var revealItems = document.querySelectorAll('.reveal');
  if (revealItems.length) {
    if ('IntersectionObserver' in window &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-in');
            observer.unobserve(entry.target);
          }
        });
      }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
      revealItems.forEach(function (el, i) {
        el.style.transitionDelay = Math.min(i % 4, 3) * 70 + 'ms';
        observer.observe(el);
      });
    } else {
      revealItems.forEach(function (el) { el.classList.add('is-in'); });
    }
  }

  /* ---------- 4. FAQ accordion ---------- */
  var faqButtons = document.querySelectorAll('.faq__btn');
  faqButtons.forEach(function (btn) {
    var panel = btn.nextElementSibling;
    if (!panel) return;
    btn.setAttribute('aria-expanded', 'false');
    panel.style.height = '0px';
    panel.setAttribute('hidden', '');

    btn.addEventListener('click', function () {
      var isOpen = btn.getAttribute('aria-expanded') === 'true';

      // Single-open behaviour within one FAQ group
      var group = btn.closest('.faq');
      if (group && !isOpen) {
        group.querySelectorAll('.faq__btn[aria-expanded="true"]').forEach(function (other) {
          var otherPanel = other.nextElementSibling;
          other.setAttribute('aria-expanded', 'false');
          if (otherPanel) {
            otherPanel.style.height = otherPanel.scrollHeight + 'px';
            requestAnimationFrame(function () { otherPanel.style.height = '0px'; });
          }
        });
      }

      btn.setAttribute('aria-expanded', isOpen ? 'false' : 'true');
      if (isOpen) {
        panel.style.height = panel.scrollHeight + 'px';
        requestAnimationFrame(function () { panel.style.height = '0px'; });
        panel.addEventListener('transitionend', function onEnd(e) {
          if (e.propertyName !== 'height') return;
          if (btn.getAttribute('aria-expanded') === 'false') panel.setAttribute('hidden', '');
          panel.removeEventListener('transitionend', onEnd);
        });
      } else {
        panel.removeAttribute('hidden');
        panel.style.height = panel.scrollHeight + 'px';
        panel.addEventListener('transitionend', function onEnd(e) {
          if (e.propertyName !== 'height') return;
          if (btn.getAttribute('aria-expanded') === 'true') panel.style.height = 'auto';
          panel.removeEventListener('transitionend', onEnd);
        });
      }
    });
  });

  /* ---------- 5. Contact enquiry form ---------- */
  var form = document.getElementById('enquiryForm');
  if (form) {
    var status = document.getElementById('formStatus');
    var submitBtn = form.querySelector('button[type="submit"]');
    var originalLabel = submitBtn ? submitBtn.innerHTML : '';

    function showStatus(kind, message) {
      if (!status) return;
      status.className = 'form-status is-visible ' + (kind === 'success' ? 'is-success' : 'is-error');
      status.textContent = message;
    }

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      var payload = {
        full_name: form.fullName.value.trim(),
        organisation: form.organisation.value.trim(),
        email: form.email.value.trim(),
        phone: form.phone.value.trim(),
        role: form.role.value,
        service_interest: form.serviceInterest.value,
        message: form.message.value.trim(),
        status: 'new'
      };
      var honey = form.website ? form.website.value : '';
      if (honey) {
        showStatus('success', 'Thank you — your enquiry has been received.');
        form.reset();
        return;
      }

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = 'Sending…';
      }
      showStatus('success', 'Sending your enquiry…');
      status.className = 'form-status is-visible';

      fetch('tables/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (!res.ok) throw new Error('Request failed with status ' + res.status);
          return res.json();
        })
        .then(function () {
          form.reset();
          showStatus('success',
            'Thank you, ' + payload.full_name.split(' ')[0] +
            '. Your enquiry has been received and we will respond within two business days.');
          form.scrollIntoView({ behavior: 'smooth', block: 'center' });
        })
        .catch(function () {
          showStatus('error',
            'We could not submit your enquiry just now. Please email Office@smtreasuryadvisory.com and we will respond directly.');
        })
        .then(function () {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalLabel;
          }
        });
    });
  }

  /* ---------- Footer year ---------- */
  var yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
})();
