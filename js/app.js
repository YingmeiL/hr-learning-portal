/**
 * HR Learning Portal - Main JavaScript
 * Handles: page navigation, animations, FAQ accordion, 
 * learning filters, completion tracking
 */

(function() {
  'use strict';

  // ========== Page Navigation ==========
  const pages = document.querySelectorAll('.page');
  const navLinks = document.querySelectorAll('.navbar__link');
  const quickCards = document.querySelectorAll('.quick-card[data-nav]');
  const navbar = document.getElementById('navbar');
  const navMenu = document.getElementById('navMenu');
  const navToggle = document.getElementById('navToggle');

  /**
   * Switch to a specific page with smooth transition
   * @param {string} pageName - The page identifier (welcome, team, learning, tools, faq)
   */
  function navigateTo(pageName) {
    // Update active page
    pages.forEach(function(page) {
      if (page.id === 'page-' + pageName) {
        page.classList.add('active');
        // Trigger re-animation
        page.style.animation = 'none';
        page.offsetHeight; // force reflow
        page.style.animation = '';
      } else {
        page.classList.remove('active');
      }
    });

    // Update active nav link
    navLinks.forEach(function(link) {
      if (link.dataset.page === pageName) {
        link.classList.add('active');
      } else {
        link.classList.remove('active');
      }
    });

    // Close mobile menu
    navMenu.classList.remove('open');

    // Scroll to top
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  // Nav link click handlers
  navLinks.forEach(function(link) {
    link.addEventListener('click', function(e) {
      e.preventDefault();
      navigateTo(this.dataset.page);
    });
  });

  // Quick card click handlers
  quickCards.forEach(function(card) {
    card.addEventListener('click', function() {
      navigateTo(this.dataset.nav);
    });
  });

  // Mobile menu toggle
  navToggle.addEventListener('click', function() {
    navMenu.classList.toggle('open');
  });

  // Navbar scroll effect
  window.addEventListener('scroll', function() {
    if (window.scrollY > 10) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // ========== FAQ Accordion ==========
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(function(item) {
    var question = item.querySelector('.faq-item__question');
    question.addEventListener('click', function() {
      // Close other items
      faqItems.forEach(function(otherItem) {
        if (otherItem !== item) {
          otherItem.classList.remove('open');
        }
      });
      // Toggle current item
      item.classList.toggle('open');
    });
  });

  // ========== Learning Filter ==========
  const filterTabs = document.querySelectorAll('.filter-tab');
  const learningCards = document.querySelectorAll('.learning-card');

  filterTabs.forEach(function(tab) {
    tab.addEventListener('click', function() {
      var filter = this.dataset.filter;

      // Update active tab
      filterTabs.forEach(function(t) { t.classList.remove('active'); });
      this.classList.add('active');

      // Filter cards
      learningCards.forEach(function(card) {
        if (filter === 'all' || card.dataset.category === filter) {
          card.style.display = '';
          card.style.animation = 'fadeInUp 0.4s ease forwards';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });

  // ========== Learning Completion Tracking ==========
  var completedItems = JSON.parse(localStorage.getItem('hr_learning_completed') || '[]');

  var checkButtons = document.querySelectorAll('.learning-card__check');

  // Initialize checked state from localStorage
  checkButtons.forEach(function(btn, index) {
    if (completedItems.indexOf(index) !== -1) {
      btn.classList.add('checked');
    }

    btn.addEventListener('click', function() {
      this.classList.toggle('checked');

      // Update localStorage
      if (this.classList.contains('checked')) {
        if (completedItems.indexOf(index) === -1) {
          completedItems.push(index);
        }
      } else {
        var idx = completedItems.indexOf(index);
        if (idx > -1) {
          completedItems.splice(idx, 1);
        }
      }
      localStorage.setItem('hr_learning_completed', JSON.stringify(completedItems));
    });
  });

  // ========== Page Transition Animation ==========
  // Add page transition animation to active page on initial load
  var activePage = document.querySelector('.page.active');
  if (activePage) {
    activePage.style.opacity = '1';
    activePage.style.transform = 'translateY(0)';
  }

  // ========== Intersection Observer for Animations ==========
  if ('IntersectionObserver' in window) {
    var observerOptions = {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    };

    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-in');
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe team cards, tool cards, etc.
    document.querySelectorAll('.member-card, .tool-card, .faq-item').forEach(function(el) {
      observer.observe(el);
    });
  }

  // ========== Handle Browser Back/Forward ==========
  window.addEventListener('hashchange', function() {
    var hash = window.location.hash.slice(1);
    if (hash) {
      navigateTo(hash);
    }
  });

  // Check initial hash
  if (window.location.hash) {
    var initialPage = window.location.hash.slice(1);
    navigateTo(initialPage);
  }

})();
