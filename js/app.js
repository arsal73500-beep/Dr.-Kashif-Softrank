/**
 * Hearing Health Guide - Core Extension Script
 * Manifest V3 Compliant - Pure vanilla JS, no eval, local data
 */

document.addEventListener('DOMContentLoaded', () => {
  initNavigation();
  initSearch();
  initAnatomyInteractivity();
  initEmergencyModal();
  initExternalLinks();
  initFaqAccordion();
});

// Tab Navigation
function initNavigation() {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      const targetTab = btn.getAttribute('data-tab');
      activateTab(targetTab);
    });
  });

  // Emergency banner action shortcut
  const bannerBtn = document.getElementById('urgent-banner-btn');
  if (bannerBtn) {
    bannerBtn.addEventListener('click', () => {
      activateTab('urgent-tab');
    });
  }

  // Quick link to urgent tab from disclaimer or protection
  const urgentLinks = document.querySelectorAll('.js-goto-urgent');
  urgentLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      activateTab('urgent-tab');
    });
  });
}

function activateTab(tabId) {
  const tabButtons = document.querySelectorAll('.tab-btn');
  const tabPanels = document.querySelectorAll('.tab-panel');

  tabButtons.forEach(b => {
    const isTarget = b.getAttribute('data-tab') === tabId;
    b.classList.toggle('active', isTarget);
    b.setAttribute('aria-selected', isTarget ? 'true' : 'false');
  });

  tabPanels.forEach(p => {
    const isTarget = p.id === tabId;
    p.classList.toggle('active', isTarget);
    if (isTarget) {
      p.scrollTop = 0;
    }
  });

  // Scroll viewport to top on tab change
  const viewport = document.querySelector('.main-viewport');
  if (viewport) {
    viewport.scrollTop = 0;
  }
}

// Search functionality for educational concerns
function initSearch() {
  const searchInput = document.getElementById('concern-search-input');
  const clearBtn = document.getElementById('search-clear-btn');
  const cards = document.querySelectorAll('#concerns-list .info-card');
  const noResults = document.getElementById('search-no-results');

  if (!searchInput) return;

  function performSearch() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleCount = 0;

    if (query.length > 0) {
      clearBtn.style.display = 'block';
    } else {
      clearBtn.style.display = 'none';
    }

    cards.forEach(card => {
      const text = card.textContent.toLowerCase();
      const matches = text.includes(query);
      card.style.display = matches ? 'block' : 'none';
      if (matches) visibleCount++;
    });

    if (noResults) {
      noResults.style.display = (visibleCount === 0) ? 'block' : 'none';
    }
  }

  searchInput.addEventListener('input', performSearch);

  clearBtn.addEventListener('click', () => {
    searchInput.value = '';
    performSearch();
    searchInput.focus();
  });

  // Expand / collapse card details
  document.querySelectorAll('.expand-toggle').forEach(btn => {
    btn.addEventListener('click', () => {
      const details = btn.nextElementSibling;
      if (!details) return;

      const isOpen = details.classList.contains('open');
      details.classList.toggle('open', !isOpen);
      btn.textContent = isOpen ? 'Show Details & Symptoms ▾' : 'Hide Details ▴';
      btn.setAttribute('aria-expanded', !isOpen);
    });
  });
}

// Anatomy visual interactions & highlighting
function initAnatomyInteractivity() {
  const svgParts = document.querySelectorAll('.anatomy-interactive-part');
  const infoCards = document.querySelectorAll('.anatomy-part-card');

  function highlightSection(sectionClass) {
    infoCards.forEach(card => {
      if (card.classList.contains(sectionClass)) {
        card.style.transform = 'scale(1.02)';
        card.style.boxShadow = '0 6px 14px rgba(32, 163, 158, 0.25)';
        card.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      } else {
        card.style.transform = 'none';
        card.style.boxShadow = '';
      }
    });
  }

  function resetHighlight() {
    infoCards.forEach(card => {
      card.style.transform = 'none';
      card.style.boxShadow = '';
    });
  }

  svgParts.forEach(part => {
    part.addEventListener('mouseenter', () => {
      const section = part.getAttribute('data-target');
      if (section) highlightSection(section);
    });
    part.addEventListener('mouseleave', resetHighlight);
    part.addEventListener('click', () => {
      const section = part.getAttribute('data-target');
      if (section) highlightSection(section);
    });
  });
}

// FAQ Accordion
function initFaqAccordion() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const btn = item.querySelector('.faq-question-btn');
    if (btn) {
      btn.addEventListener('click', () => {
        const isOpen = item.classList.contains('open');
        // Close others for clean accordion
        faqItems.forEach(other => other.classList.remove('open'));
        if (!isOpen) {
          item.classList.add('open');
        }
      });
    }
  });
}

// Modals: Privacy & Disclaimer
function initEmergencyModal() {
  const modal = document.getElementById('privacy-modal');
  const openBtn = document.getElementById('open-privacy-btn');
  const closeBtn = document.getElementById('close-privacy-btn');

  if (openBtn && modal) {
    openBtn.addEventListener('click', (e) => {
      e.preventDefault();
      modal.classList.add('open');
    });
  }

  if (closeBtn && modal) {
    closeBtn.addEventListener('click', () => {
      modal.classList.remove('open');
    });
  }

  if (modal) {
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.classList.remove('open');
      }
    });
  }
}

// External Links Compliance in Chrome / Edge popup
function initExternalLinks() {
  const links = document.querySelectorAll('a[href^="http"]');
  links.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const url = link.getAttribute('href');
      if (window.chrome && chrome.tabs && chrome.tabs.create) {
        chrome.tabs.create({ url });
      } else {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    });
  });
}
