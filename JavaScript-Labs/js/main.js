/* ==========================================================================
   JavaScript Labs Portfolio Interactions (JavaScript-Labs/js/main.js)
   ========================================================================== */

(function () {
   "use strict";

   /* 1. Mobile navigation toggle */
   var navToggle = document.getElementById("nav-toggle");
   var navMenu = document.getElementById("nav-menu");

   if (navToggle && navMenu) {
      navToggle.addEventListener("click", function () {
         var isOpen = navMenu.classList.toggle("is-open");
         navToggle.setAttribute("aria-expanded", String(isOpen));
      });

      var navLinks = navMenu.querySelectorAll("a");
      for (var i = 0; i < navLinks.length; i++) {
         navLinks[i].addEventListener("click", function () {
            navMenu.classList.remove("is-open");
            navToggle.setAttribute("aria-expanded", "false");
         });
      }
   }

   /* 2. Scroll progress bar & Back-to-top button */
   var progressBar = document.getElementById("scroll-progress");
   var backToTopBtn = document.getElementById("back-to-top");

   function updateScrollUI() {
      var scrollTop = window.pageYOffset || document.documentElement.scrollTop;
      var docHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      if (progressBar && docHeight > 0) {
         var percent = Math.min(100, Math.max(0, (scrollTop / docHeight) * 100));
         progressBar.style.width = percent + "%";
      }
      if (backToTopBtn) {
         if (scrollTop > 260) {
            backToTopBtn.classList.add("is-visible");
         } else {
            backToTopBtn.classList.remove("is-visible");
         }
      }
   }

   window.addEventListener("scroll", updateScrollUI, { passive: true });
   updateScrollUI();

   if (backToTopBtn) {
      backToTopBtn.addEventListener("click", function () {
         window.scrollTo({ top: 0, behavior: "smooth" });
      });
   }

   /* 3. Interactive skill filter buttons (All / Lab 08 / Lab 09 / Lab 10) */
   var filterButtons = document.querySelectorAll(".filter-btn");
   var skillCards = document.querySelectorAll(".skill-card");

   for (var j = 0; j < filterButtons.length; j++) {
      filterButtons[j].addEventListener("click", function () {
         var target = this.getAttribute("data-filter");
         for (var k = 0; k < filterButtons.length; k++) {
            filterButtons[k].classList.remove("is-active");
         }
         this.classList.add("is-active");

         for (var m = 0; m < skillCards.length; m++) {
            var cardLab = skillCards[m].getAttribute("data-lab");
            if (target === "all" || cardLab === target) {
               skillCards[m].classList.remove("is-hidden");
            } else {
               skillCards[m].classList.add("is-hidden");
            }
         }
      });
   }
})();
