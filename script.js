(function () {
  "use strict";

  var nav = document.getElementById("site-nav");
  var navToggle = document.querySelector(".nav-toggle");

  function setNavOpen(open) {
    if (!nav || !navToggle) {
      return;
    }
    nav.classList.toggle("is-open", open);
    navToggle.setAttribute("aria-expanded", open ? "true" : "false");
    navToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  }

  if (nav && navToggle) {
    navToggle.addEventListener("click", function () {
      var isOpen = navToggle.getAttribute("aria-expanded") === "true";
      setNavOpen(!isOpen);
    });

    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        setNavOpen(false);
      }
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") {
        setNavOpen(false);
      }
    });

    var desktopQuery = window.matchMedia("(min-width: 861px)");
    var closeOnDesktop = function () {
      if (desktopQuery.matches) {
        setNavOpen(false);
      }
    };
    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", closeOnDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(closeOnDesktop);
    }
  }

  var chips = Array.prototype.slice.call(document.querySelectorAll(".chip"));
  var cards = Array.prototype.slice.call(document.querySelectorAll(".cheese-card"));
  var status = document.getElementById("filter-status");
  var empty = document.getElementById("catalogue-empty");

  function applyFilter(filter) {
    var shown = 0;
    cards.forEach(function (card) {
      var match = filter === "all" || card.getAttribute("data-type") === filter;
      card.hidden = !match;
      if (match) {
        shown += 1;
      }
    });

    if (empty) {
      empty.hidden = shown !== 0;
    }

    if (status) {
      var activeChip = document.querySelector('.chip[data-filter="' + filter + '"]');
      var label = activeChip ? activeChip.textContent.replace(/\s+/g, " ").trim() : filter;
      var noun = shown === 1 ? "cheese" : "cheeses";
      status.textContent = "Showing " + shown + " " + noun + " · " + label;
    }
  }

  chips.forEach(function (chip) {
    chip.addEventListener("click", function () {
      var filter = chip.getAttribute("data-filter") || "all";
      chips.forEach(function (other) {
        var active = other === chip;
        other.classList.toggle("is-active", active);
        other.setAttribute("aria-pressed", active ? "true" : "false");
      });
      applyFilter(filter);
    });
  });
})();
