(function () {
  "use strict";

  var prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // 1. Scroll progress bar, sticky header shrink, and back-to-top visibility
  var progressBar = document.getElementById("fms-scroll-progress");
  var headerEl = document.getElementById("fms-header");
  var backToTopBtn = document.getElementById("fms-back-to-top");

  function onScroll() {
    var scrollY = window.scrollY || window.pageYOffset || 0;

    if (headerEl) {
      headerEl.classList.toggle("is-scrolled", scrollY > 40);
    }

    if (backToTopBtn) {
      backToTopBtn.classList.toggle("is-visible", scrollY > 600);
    }

    if (progressBar && !prefersReduced) {
      var docHeight = document.documentElement.scrollHeight - window.innerHeight;
      var pct = docHeight > 0 ? Math.min(1, Math.max(0, scrollY / docHeight)) : 0;
      progressBar.style.transform = "scaleX(" + pct.toFixed(4) + ")";
    }
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", function () {
      window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
    });
  }

  // 2. Scroll Reveal & Accent Bar Observer
  var revealNodes = document.querySelectorAll("[data-reveal], [data-accent-bar]");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    revealNodes.forEach(function (el) {
      el.classList.add("is-visible");
    });
  } else {
    var io = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var delay = entry.target.getAttribute("data-delay");
            if (delay) {
              entry.target.style.transitionDelay = delay + "ms";
            }
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );
    revealNodes.forEach(function (el) {
      if (el.hasAttribute("data-immediate")) {
        el.classList.add("is-visible");
      } else {
        io.observe(el);
      }
    });
  }

  // 3. Desktop-only subtle 3D Tilt Cards
  if (!prefersReduced && isFinePointer) {
    document.querySelectorAll("[data-tilt-card]").forEach(function (card) {
      card.addEventListener("mousemove", function (e) {
        var rect = card.getBoundingClientRect();
        var xPct = (e.clientX - rect.left) / rect.width - 0.5;
        var yPct = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform =
          "perspective(900px) translateY(-6px) rotateX(" +
          (-yPct * 5).toFixed(2) +
          "deg) rotateY(" +
          (xPct * 5).toFixed(2) +
          "deg)";
      });
      card.addEventListener("mouseleave", function () {
        card.style.transform = "";
      });
    });
  }

  // 4. Desktop Dropdown Menus (Resources & Company)
  var dropdownWrappers = document.querySelectorAll("[data-dropdown]");
  function closeAllDropdowns(focusTrigger) {
    dropdownWrappers.forEach(function (wrap) {
      var btn = wrap.querySelector("[data-dropdown-btn]");
      var menu = wrap.querySelector("[data-dropdown-menu]");
      if (btn && menu) {
        var wasOpen = btn.getAttribute("aria-expanded") === "true";
        btn.setAttribute("aria-expanded", "false");
        menu.classList.add("hidden");
        if (focusTrigger && wasOpen) {
          btn.focus();
        }
      }
    });
  }

  dropdownWrappers.forEach(function (wrap) {
    var btn = wrap.querySelector("[data-dropdown-btn]");
    var menu = wrap.querySelector("[data-dropdown-menu]");
    if (!btn || !menu) return;

    btn.addEventListener("click", function (e) {
      e.stopPropagation();
      var isOpen = btn.getAttribute("aria-expanded") === "true";
      closeAllDropdowns(false);
      if (!isOpen) {
        btn.setAttribute("aria-expanded", "true");
        menu.classList.remove("hidden");
      }
    });

    btn.addEventListener("keydown", function (e) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        closeAllDropdowns(false);
        btn.setAttribute("aria-expanded", "true");
        menu.classList.remove("hidden");
        var firstLink = menu.querySelector("a");
        if (firstLink) firstLink.focus();
      }
    });

    wrap.addEventListener("mouseleave", function () {
      btn.setAttribute("aria-expanded", "false");
      menu.classList.add("hidden");
    });
  });

  document.addEventListener("click", function (e) {
    if (!e.target.closest("[data-dropdown]")) {
      closeAllDropdowns(false);
    }
  });

  // 5. Mobile Navigation Drawer
  var mobileToggle = document.getElementById("fms-mobile-toggle");
  var mobileDrawer = document.getElementById("fms-mobile-drawer");
  var mobileBackdrop = document.getElementById("fms-mobile-backdrop");

  function setMobileDrawer(open) {
    if (!mobileToggle || !mobileDrawer || !mobileBackdrop) return;
    mobileToggle.setAttribute("aria-expanded", open ? "true" : "false");
    mobileToggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    mobileDrawer.classList.toggle("is-open", open);
    mobileBackdrop.classList.toggle("is-open", open);
    mobileDrawer.setAttribute("aria-hidden", open ? "false" : "true");
  }

  if (mobileToggle) {
    mobileToggle.addEventListener("click", function () {
      var isOpen = mobileToggle.getAttribute("aria-expanded") === "true";
      setMobileDrawer(!isOpen);
    });
  }
  if (mobileBackdrop) {
    mobileBackdrop.addEventListener("click", function () {
      setMobileDrawer(false);
    });
  }
  if (mobileDrawer) {
    mobileDrawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMobileDrawer(false);
      });
    });
  }

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeAllDropdowns(true);
      setMobileDrawer(false);
    }
  });

  // 6. Generic Tab Groups (Home How-It-Works, Services, How-It-Works Detail, Pricing, Contact, FAQ)
  document.querySelectorAll("[data-tab-group]").forEach(function (group) {
    var tabs = group.querySelectorAll("[data-tab-target]");
    var panels = group.querySelectorAll("[data-tab-panel]");

    tabs.forEach(function (tab) {
      tab.addEventListener("click", function () {
        var target = tab.getAttribute("data-tab-target");
        tabs.forEach(function (t) {
          var active = t === tab;
          t.setAttribute("aria-selected", active ? "true" : "false");
          t.classList.toggle("bg-navy", active);
          t.classList.toggle("text-white", active);
          t.classList.toggle("shadow-sm", active);
          t.classList.toggle("text-slate-text", !active);
        });
        panels.forEach(function (p) {
          var match = p.getAttribute("data-tab-panel") === target || (target === "all" && p.hasAttribute("data-tab-show-on-all"));
          p.classList.toggle("hidden", !match);
        });
      });
    });
  });

  // 7. FAQ Accordions & Shareable Anchors
  document.querySelectorAll("[data-accordion]").forEach(function (acc) {
    var items = acc.querySelectorAll("[data-accordion-item]");
    items.forEach(function (item) {
      var btn = item.querySelector("[data-accordion-trigger]");
      var panel = item.querySelector("[data-accordion-panel]");
      if (!btn || !panel) return;

      btn.addEventListener("click", function () {
        var isOpen = btn.getAttribute("aria-expanded") === "true";
        items.forEach(function (other) {
          var oBtn = other.querySelector("[data-accordion-trigger]");
          var oPanel = other.querySelector("[data-accordion-panel]");
          if (oBtn && oPanel) {
            oBtn.setAttribute("aria-expanded", "false");
            oPanel.classList.add("hidden");
          }
        });
        if (!isOpen) {
          btn.setAttribute("aria-expanded", "true");
          panel.classList.remove("hidden");
        }
      });
    });
  });

  document.querySelectorAll("[data-copy-anchor]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var id = btn.getAttribute("data-copy-anchor");
      if (!id) return;
      var url = window.location.origin + window.location.pathname + "#" + id;
      window.history.replaceState(null, "", "#" + id);
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(url).catch(function () {});
      }
      var badge = btn.querySelector("[data-copied-label]");
      if (badge) {
        badge.classList.remove("hidden");
        setTimeout(function () {
          badge.classList.add("hidden");
        }, 1800);
      }
    });
  });

  // 8. FAQ Live Search (/faq)
  var faqSearchInput = document.getElementById("faq-live-search");
  var faqSearchClear = document.getElementById("faq-search-clear");
  var faqTabsBar = document.getElementById("faq-sticky-tabs");
  var faqTabsContainer = document.getElementById("faq-tabbed-container");
  var faqSearchResults = document.getElementById("faq-search-results");
  var faqSearchEmpty = document.getElementById("faq-search-empty");
  var faqSearchReset = document.getElementById("faq-search-reset");
  var faqSearchLabel = document.getElementById("faq-search-query-label");

  function runFaqSearch() {
    if (!faqSearchInput || !faqTabsContainer || !faqSearchResults) return;
    var q = faqSearchInput.value.trim().toLowerCase();

    if (faqSearchClear) {
      faqSearchClear.classList.toggle("hidden", q.length === 0);
    }

    if (!q) {
      if (faqTabsBar) faqTabsBar.classList.remove("hidden");
      faqTabsContainer.classList.remove("hidden");
      faqSearchResults.classList.add("hidden");
      return;
    }

    if (faqTabsBar) faqTabsBar.classList.add("hidden");
    faqTabsContainer.classList.add("hidden");
    faqSearchResults.classList.remove("hidden");
    if (faqSearchLabel) faqSearchLabel.textContent = faqSearchInput.value.trim();

    var totalMatches = 0;
    faqSearchResults.querySelectorAll("[data-search-cat]").forEach(function (catEl) {
      var catMatches = 0;
      catEl.querySelectorAll("[data-search-item]").forEach(function (itemEl) {
        var text = (itemEl.getAttribute("data-search-text") || "").toLowerCase();
        var match = text.indexOf(q) !== -1;
        itemEl.classList.toggle("hidden", !match);
        if (match) {
          catMatches++;
          totalMatches++;
        }
      });
      catEl.classList.toggle("hidden", catMatches === 0);
    });

    if (faqSearchEmpty) {
      faqSearchEmpty.classList.toggle("hidden", totalMatches > 0);
    }
  }

  if (faqSearchInput) {
    faqSearchInput.addEventListener("input", runFaqSearch);
  }
  if (faqSearchClear) {
    faqSearchClear.addEventListener("click", function () {
      faqSearchInput.value = "";
      runFaqSearch();
      faqSearchInput.focus();
    });
  }
  if (faqSearchReset) {
    faqSearchReset.addEventListener("click", function () {
      faqSearchInput.value = "";
      runFaqSearch();
    });
  }

  // Deep-link #hash on FAQ page
  if (window.location.hash && document.getElementById("faq-tabbed-container")) {
    var targetId = window.location.hash.replace(/^#/, "");
    var targetItem = document.getElementById(targetId);
    if (targetItem) {
      var parentPanel = targetItem.closest("[data-tab-panel]");
      if (parentPanel) {
        var catId = parentPanel.getAttribute("data-tab-panel");
        var tabBtn = document.querySelector('[data-tab-target="' + catId + '"]');
        if (tabBtn) tabBtn.click();
      }
      var trigger = targetItem.querySelector("[data-accordion-trigger]");
      var body = targetItem.querySelector("[data-accordion-panel]");
      if (trigger && body) {
        trigger.setAttribute("aria-expanded", "true");
        body.classList.remove("hidden");
      }
      setTimeout(function () {
        targetItem.scrollIntoView({ behavior: prefersReduced ? "auto" : "smooth", block: "center" });
      }, 160);
    }
  }

  // 9. AJAX Form Handling (Consultation, Partner, Contact)
  document.querySelectorAll("form[data-fms-form]").forEach(function (form) {
    form.addEventListener("submit", function (e) {
      e.preventDefault();

      var actionName = form.getAttribute("data-fms-form");
      var errorBanner = form.querySelector("[data-form-error]");
      var submitBtn = form.querySelector('button[type="submit"]');
      var originalBtnHtml = submitBtn ? submitBtn.innerHTML : "";

      // Clear previous errors
      form.querySelectorAll("[data-field-error]").forEach(function (el) {
        el.textContent = "";
        el.classList.add("hidden");
      });
      if (errorBanner) {
        errorBanner.classList.add("hidden");
        errorBanner.querySelector("[data-form-error-text]").textContent = "";
      }

      var formData = new FormData(form);
      formData.append("action", actionName);
      if (window.FixMyScoreConfig && window.FixMyScoreConfig.nonce) {
        formData.append("nonce", window.FixMyScoreConfig.nonce);
      }

      var consentInput = form.querySelector('input[name="consent"]');
      formData.set("consent", consentInput && consentInput.checked ? "true" : "false");

      if (submitBtn) {
        submitBtn.disabled = true;
        submitBtn.textContent = "Submitting...";
      }

      var ajaxUrl =
        (window.FixMyScoreConfig && window.FixMyScoreConfig.ajaxUrl) || "/wp-admin/admin-ajax.php";

      fetch(ajaxUrl, {
        method: "POST",
        body: formData,
        credentials: "same-origin",
      })
        .then(function (res) {
          return res.json();
        })
        .then(function (json) {
          if (!json || !json.success) {
            var data = (json && json.data) || {};
            if (data.errors) {
              Object.keys(data.errors).forEach(function (key) {
                var fieldErr = form.querySelector('[data-field-error="' + key + '"]');
                if (fieldErr) {
                  fieldErr.textContent = data.errors[key];
                  fieldErr.classList.remove("hidden");
                  fieldErr.classList.add("fms-error-shake");
                }
              });
            }
            if (errorBanner) {
              errorBanner.querySelector("[data-form-error-text]").textContent =
                data.message || "Please review the highlighted fields and try again.";
              errorBanner.classList.remove("hidden");
              errorBanner.classList.add("fms-error-shake");
            }
            if (submitBtn) {
              submitBtn.disabled = false;
              submitBtn.innerHTML = originalBtnHtml;
            }
            return;
          }

          // Success state + redirect
          var redirectUrl =
            (json.data && json.data.redirect) ||
            (window.FixMyScoreConfig && window.FixMyScoreConfig.thankYouUrl) ||
            "/thank-you/";
          window.location.href = redirectUrl;
        })
        .catch(function () {
          if (errorBanner) {
            errorBanner.querySelector("[data-form-error-text]").textContent =
              "A network error occurred. Please try again.";
            errorBanner.classList.remove("hidden");
          }
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnHtml;
          }
        });
    });
  });
})();
