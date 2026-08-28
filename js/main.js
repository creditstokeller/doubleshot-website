// Double Shot Media — main.js
// Sticky nav scroll state, mobile menu toggle, video-card play, client carousel, scroll reveal.

document.addEventListener('DOMContentLoaded', function () {
  initNavScroll();
  initNavToggle();
  initVideoCards();
  initClientCarousel();
  initScrollReveal();
  initLightbox();
  initFacebookEmbeds();
});

function initNavScroll() {
  var nav = document.querySelector('.site-nav');
  if (!nav) return;

  function updateNav() {
    if (window.scrollY > 40) {
      nav.classList.add('is-scrolled');
    } else {
      nav.classList.remove('is-scrolled');
    }
  }

  updateNav();
  window.addEventListener('scroll', updateNav, { passive: true });
}

function initNavToggle() {
  var nav = document.querySelector('.site-nav');
  var toggle = document.querySelector('.nav-toggle');
  if (!nav || !toggle) return;

  toggle.addEventListener('click', function () {
    var isOpen = nav.classList.toggle('is-menu-open');
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  });

  var navLinks = document.querySelectorAll('.nav-links a');
  navLinks.forEach(function (link) {
    link.addEventListener('click', function () {
      nav.classList.remove('is-menu-open');
      toggle.setAttribute('aria-expanded', 'false');
    });
  });
}

// Work cards that hold a real <video> start paused with a play button
// overlay (so the file never downloads until the visitor asks for it).
// Clicking swaps in playback controls and starts the clip.
function initVideoCards() {
  var cards = document.querySelectorAll('[data-video-card]');
  cards.forEach(function (card) {
    var playBtn = card.querySelector('.card-play-btn');
    var video = card.querySelector('video.card-media');
    if (!playBtn || !video) return;

    playBtn.addEventListener('click', function (e) {
      e.preventDefault();
      card.classList.add('is-playing');
      video.setAttribute('controls', '');
      video.play();
    });
  });
}

// Manually-clickable client carousel: arrows step through slides, dots jump
// directly to one. Whatever video was playing on the outgoing slide gets
// paused so it doesn't keep running off screen.
function initClientCarousel() {
  var track = document.getElementById('carouselTrack');
  if (!track) return;

  var slides = Array.prototype.slice.call(track.children);
  var prevBtn = document.querySelector('.carousel-prev');
  var nextBtn = document.querySelector('.carousel-next');
  var dots = Array.prototype.slice.call(document.querySelectorAll('.carousel-dot'));
  var currentIndex = 0;

  function goToSlide(index) {
    var previousSlide = slides[currentIndex];
    var previousVideo = previousSlide.querySelector('video');
    if (previousVideo) previousVideo.pause();

    currentIndex = (index + slides.length) % slides.length;
    track.style.transform = 'translateX(-' + (currentIndex * 100) + '%)';

    dots.forEach(function (dot, i) {
      var isActive = i === currentIndex;
      dot.classList.toggle('is-active', isActive);
      dot.setAttribute('aria-selected', isActive ? 'true' : 'false');
    });
  }

  if (prevBtn) prevBtn.addEventListener('click', function () { goToSlide(currentIndex - 1); });
  if (nextBtn) nextBtn.addEventListener('click', function () { goToSlide(currentIndex + 1); });
  dots.forEach(function (dot, i) {
    dot.addEventListener('click', function () { goToSlide(i); });
  });
}

// Fullscreen lightbox for project cards: clicking a card with data-youtube
// (or data-video, for a locally hosted clip) opens a centered overlay with
// the embed, title, category, and description read off the card's data
// attributes. Closing always clears the media src first so playback stops
// immediately instead of continuing behind the fade-out.
function initLightbox() {
  var lightbox = document.getElementById('yt-lightbox');
  if (!lightbox) return;

  var iframe = document.getElementById('yt-lightbox-iframe');
  var video = document.getElementById('yt-lightbox-video');
  var fallback = document.getElementById('yt-lightbox-fallback');
  var fallbackLink = document.getElementById('yt-lightbox-fallback-link');
  var titleEl = document.getElementById('yt-lightbox-title');
  var categoryEl = document.getElementById('yt-lightbox-category');
  var descriptionEl = document.getElementById('yt-lightbox-description');
  var isMobile = window.matchMedia('(max-width: 640px)').matches;
  var lastFocused = null;
  var activeYoutubeId = null;

  // YouTube's embedded player can fail for reasons outside our control
  // (region locks, a channel-side embed restriction, a transient API
  // hiccup). With enablejsapi=1 the player posts its state back to us, so
  // an onError event swaps the broken iframe for a direct "Watch on
  // YouTube" link instead of leaving a dead black box in the lightbox.
  window.addEventListener('message', function (event) {
    if (event.origin !== 'https://www.youtube.com' || !activeYoutubeId) return;
    var data;
    try { data = JSON.parse(event.data); } catch (e) { return; }
    if (data.event === 'onError') showFallback();
  });

  function showFallback() {
    iframe.style.display = 'none';
    fallback.style.display = 'flex';
    fallbackLink.href = 'https://www.youtube.com/watch?v=' + activeYoutubeId;
  }

  function hideFallback() {
    fallback.style.display = 'none';
  }

  function openLightbox(card) {
    var youtubeId = card.getAttribute('data-youtube');
    var videoSrc = card.getAttribute('data-video');

    var title = card.getAttribute('data-title') || '';
    var category = card.getAttribute('data-category') || '';

    titleEl.textContent = title;
    descriptionEl.textContent = card.getAttribute('data-description') || '';

    // Skip the category eyebrow when it's just a repeat of the title
    // (e.g. a placeholder card with no project name yet) so the header
    // doesn't show the same line twice.
    var isDuplicate = category.trim().toLowerCase() === title.trim().toLowerCase();
    categoryEl.textContent = isDuplicate ? '' : category;
    categoryEl.style.display = isDuplicate ? 'none' : '';

    hideFallback();

    if (youtubeId) {
      activeYoutubeId = youtubeId;
      video.style.display = 'none';
      video.pause();
      video.removeAttribute('src');
      iframe.style.display = 'block';
      // A page opened via file:// has no real origin (window.location.origin
      // is literally the string "null" there), and sending that through as
      // &origin=null is a known trigger for YouTube's "Error 153: Video
      // player configuration error" — so only pass origin when it's a real
      // http(s) one; the embed still works fine without it.
      var embedSrc = 'https://www.youtube.com/embed/' + youtubeId +
        '?autoplay=' + (isMobile ? '0' : '1') + '&rel=0&enablejsapi=1';
      if (/^https?:$/.test(window.location.protocol)) {
        embedSrc += '&origin=' + window.location.origin;
      }
      iframe.src = embedSrc;
      // Kick off the postMessage handshake so the player starts reporting
      // its state (including onError) back to the listener above.
      iframe.onload = function () {
        iframe.contentWindow.postMessage(JSON.stringify({ event: 'listening', id: 'ytplayer' }), 'https://www.youtube.com');
      };
    } else if (videoSrc) {
      activeYoutubeId = null;
      iframe.style.display = 'none';
      iframe.src = '';
      video.style.display = 'block';
      video.src = videoSrc;
      if (!isMobile) video.play().catch(function () {});
    }

    lastFocused = document.activeElement;
    lightbox.classList.add('is-open');
    lightbox.setAttribute('aria-hidden', 'false');
    document.body.classList.add('lightbox-open');
    lightbox.querySelector('.yt-lightbox-close').focus();
  }

  function closeLightbox() {
    iframe.src = '';
    video.pause();
    video.removeAttribute('src');
    video.load();
    hideFallback();
    activeYoutubeId = null;

    lightbox.classList.remove('is-open');
    lightbox.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('lightbox-open');
    if (lastFocused) lastFocused.focus();
  }

  var triggerCards = document.querySelectorAll('.project-card[data-youtube], .project-card[data-video]');
  triggerCards.forEach(function (card) {
    card.setAttribute('tabindex', '0');
    card.setAttribute('role', 'button');
    card.setAttribute('aria-label', 'Play video: ' + (card.getAttribute('data-title') || 'project'));

    card.addEventListener('click', function () { openLightbox(card); });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(card);
      }
    });
  });

  lightbox.querySelectorAll('[data-lightbox-close]').forEach(function (el) {
    el.addEventListener('click', closeLightbox);
  });

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && lightbox.classList.contains('is-open')) closeLightbox();
  });
}

// The Facebook Page Plugin (.fb-page) is heavy on its own — each one opens
// a full mini page of posts and photos in an iframe — so rendering both of
// ours the instant the SDK loads was competing with everything else for
// bandwidth on first paint. Instead we wait for each card to actually
// scroll near the viewport before asking the SDK to parse it.
function initFacebookEmbeds() {
  var containers = document.querySelectorAll('.fb-page');
  if (!containers.length) return;

  function parse(container) {
    if (window.FB) {
      FB.XFBML.parse(container.parentElement);
    } else {
      document.addEventListener('fb-sdk-ready', function onReady() {
        document.removeEventListener('fb-sdk-ready', onReady);
        FB.XFBML.parse(container.parentElement);
      });
    }
  }

  if (!('IntersectionObserver' in window)) {
    containers.forEach(parse);
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        parse(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: '300px' });

  containers.forEach(function (el) { observer.observe(el); });
}

// Scroll reveal: [data-reveal] elements fade/slide in the first time they
// enter the viewport. Falls back to showing everything immediately if the
// browser has no IntersectionObserver.
function initScrollReveal() {
  var items = document.querySelectorAll('[data-reveal]');
  if (!items.length) return;

  if (!('IntersectionObserver' in window)) {
    items.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }

  var observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  items.forEach(function (el) { observer.observe(el); });
}
