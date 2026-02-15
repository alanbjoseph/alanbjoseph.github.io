/*
  Main interaction script:
  - IntersectionObserver for reveal-on-scroll
  - Smooth same-page anchor scrolling with offset
  - Subtle page fade transition for internal links
  - Reduced-motion support guardrails
*/

(function () {
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const prefersLightThemeQuery = window.matchMedia('(prefers-color-scheme: light)');
  const themeKey = 'portfolio-theme';
  const themeColors = {
    dark: '#111315',
    light: '#f4f6f8'
  };
  const themeButtons = document.querySelectorAll('.theme-toggle');
  const root = document.documentElement;
  const themeColorMeta = document.querySelector('meta[name="theme-color"][data-dynamic-theme]');

  const syncThemeColor = (theme) => {
    if (themeColorMeta) {
      themeColorMeta.setAttribute('content', themeColors[theme] || themeColors.dark);
    }
  };

  const applyTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    syncThemeColor(theme);
    themeButtons.forEach((button) => {
      const isLight = theme === 'light';
      button.setAttribute('aria-label', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      button.setAttribute('title', isLight ? 'Switch to dark mode' : 'Switch to light mode');
      button.setAttribute('aria-pressed', String(isLight));
    });
  };

  const resolveTheme = () => {
    try {
      const storedTheme = localStorage.getItem(themeKey);
      if (storedTheme === 'dark' || storedTheme === 'light') {
        return storedTheme;
      }
    } catch (error) {
      // Ignore storage errors and use preference fallback.
    }
    return prefersLightThemeQuery.matches ? 'light' : 'dark';
  };

  applyTheme(resolveTheme());

  const syncThemeFromStorage = () => {
    applyTheme(resolveTheme());
  };

  themeButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const nextTheme = root.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
      applyTheme(nextTheme);
      try {
        localStorage.setItem(themeKey, nextTheme);
      } catch (error) {
        // Ignore storage errors and keep runtime toggle behavior.
      }
    });
  });

  // Keep theme synchronized when restoring pages from bfcache or tab visibility changes.
  window.addEventListener('pageshow', syncThemeFromStorage);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      syncThemeFromStorage();
    }
  });
  window.addEventListener('storage', (event) => {
    if (!event.key || event.key === themeKey) {
      syncThemeFromStorage();
    }
  });

  if (typeof prefersLightThemeQuery.addEventListener === 'function') {
    prefersLightThemeQuery.addEventListener('change', () => {
      try {
        const storedTheme = localStorage.getItem(themeKey);
        if (storedTheme === 'dark' || storedTheme === 'light') {
          return;
        }
      } catch (error) {
        // Ignore storage access errors and continue with runtime update.
      }
      syncThemeFromStorage();
    });
  }

  // Share current blog post from the title area.
  const postShareButton = document.querySelector('.post-share-btn');
  if (postShareButton) {
    const postShareStatus = postShareButton
      .closest('.post-title-row')
      ?.querySelector('.post-share-status');
    const postShareFeedback = postShareButton
      .closest('.post-title-row')
      ?.querySelector('.post-share-feedback');
    let feedbackTimeout;

    const announceShareStatus = (message) => {
      if (!postShareStatus) {
        return;
      }
      postShareStatus.textContent = '';
      window.setTimeout(() => {
        postShareStatus.textContent = message;
      }, 30);
    };

    const showShareFeedback = (message) => {
      if (!postShareFeedback) {
        return;
      }
      if (feedbackTimeout) {
        window.clearTimeout(feedbackTimeout);
      }
      postShareFeedback.textContent = message;
      postShareFeedback.classList.add('is-visible');
      feedbackTimeout = window.setTimeout(() => {
        postShareFeedback.classList.remove('is-visible');
      }, 1500);
    };

    postShareButton.addEventListener('click', async () => {
      const shareUrl = window.location.href;

      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(shareUrl);
        } else {
          const tempInput = document.createElement('input');
          tempInput.value = shareUrl;
          document.body.appendChild(tempInput);
          tempInput.select();
          document.execCommand('copy');
          tempInput.remove();
        }
        postShareButton.classList.add('is-copied');
        postShareButton.setAttribute('aria-label', 'Post link copied');
        postShareButton.setAttribute('title', 'Post link copied');
        announceShareStatus('Post link copied to clipboard.');
        showShareFeedback('Link copied');
        window.setTimeout(() => {
          postShareButton.classList.remove('is-copied');
          postShareButton.setAttribute('aria-label', 'Share this post');
          postShareButton.setAttribute('title', 'Share this post');
        }, 1200);
      } catch (error) {
        // Keep UI stable if clipboard is blocked.
        announceShareStatus('Unable to share this post right now.');
        showShareFeedback('Copy failed');
      }
    });
  }

  // Page fade in after initial paint.
  window.addEventListener('load', () => {
    document.body.classList.add('page-ready');
  });

  // Reveal elements when they enter viewport.
  const revealItems = document.querySelectorAll('.reveal');

  if (!prefersReducedMotion && 'IntersectionObserver' in window && revealItems.length) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.18,
        rootMargin: '0px 0px -6% 0px'
      }
    );

    revealItems.forEach((item) => revealObserver.observe(item));
  } else {
    revealItems.forEach((item) => item.classList.add('is-visible'));
  }

  // Smooth same-page anchor scrolling with navbar offset.
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (event) => {
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;

      const target = document.querySelector(href);
      if (!target) return;

      event.preventDefault();
      const nav = document.querySelector('.site-header');
      const navOffset = nav ? nav.offsetHeight : 0;
      const targetTop = target.getBoundingClientRect().top + window.pageYOffset - navOffset;

      window.scrollTo({
        top: targetTop,
        behavior: prefersReducedMotion ? 'auto' : 'smooth'
      });
    });
  });

  // Fade out before internal navigation.
  if (!prefersReducedMotion) {
    document.querySelectorAll('a[href]').forEach((link) => {
      link.addEventListener('click', (event) => {
        if (event.defaultPrevented) return;

        const url = new URL(link.href, window.location.href);
        const isSameOrigin = url.origin === window.location.origin;
        const isHashOnly = url.pathname === window.location.pathname && url.hash;
        const isExternal = link.target === '_blank' || !isSameOrigin;

        if (isExternal || isHashOnly) return;

        event.preventDefault();
        document.body.classList.add('page-leaving');

        window.setTimeout(() => {
          window.location.href = url.href;
        }, 170);
      });
    });
  }
})();