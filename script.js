(function () {
  "use strict";

  document.documentElement.classList.add("js-ready");

  const ROUTES = {
    coast: {
      title: "Southern Coastline",
      desc: "Palm-lined headlands, Galle Fort ramparts, and quiet Indian Ocean bays linked along the A2 coastal road with scheduled stops in Weligama and Tangalle.",
      distance: "210 km",
      coach: "Grand Touring 44",
      season: "Nov - Apr",
      image: "assets/coastal-aerial.jpg",
      alt: "Aerial view of coastal highway dividing lush forest from clear turquoise Indian Ocean shoreline",
    },
    timber: {
      title: "Hill Country Mist",
      desc: "A misty climb past tea estates, eucalyptus ridges, and Ramboda Falls from Kandy through Nuwara Eliya to the Nine Arch valley in Ella.",
      distance: "245 km",
      coach: "Grand Touring 44",
      season: "Jan - May",
      image: "assets/forest-highway.jpg",
      alt: "Wet two-lane highland forest highway receding into morning mist",
    },
    ridge: {
      title: "Cultural Triangle Pass",
      desc: "Multi-day heritage crossing linking Sigiriya rock fortress, ancient Polonnaruwa reservoirs, and highland passes with full underfloor luggage capacity.",
      distance: "430 km",
      coach: "Grand Touring 44",
      season: "May - Sep",
      image: "assets/fleet-cabin.jpg",
      alt: "Panoramic motorcoach cabin overlooking misty mountain ridges and forests",
    },
    valley: {
      title: "Haputale & Horton Loop",
      desc: "Unhurried morning climbs connecting Lipton's Seat, mist-covered montane grasslands, and quiet hillside tea bungalows along winding estate roads.",
      distance: "185 km",
      coach: "Executive Sprinter 14",
      season: "Feb - Sep",
      image: "assets/golden-coach.jpg",
      alt: "Touring coach traveling down a sunlit Sri Lankan countryside highway at golden hour",
    },
  };

  const LEGAL_CONTENT = {
    privacy: {
      title: "Privacy Policy",
      paragraphs: [
        "MORA Travels collects only the contact details and itinerary notes you voluntarily submit through the charter inquiry form.",
        "Submitted details are used solely to check fleet availability, prepare route estimates, and coordinate dispatch logistics with you.",
        "We do not sell personal contact records or share trip inquiries with third-party marketing networks.",
      ],
    },
    terms: {
      title: "Terms of Service",
      paragraphs: [
        "Charter route distances, seasonal windows, and vehicle capacities shown on this site are planning references subject to road and weather conditions.",
        "Confirmed charter reservations include a written dispatch schedule, driver assignment, and cancellation terms issued prior to departure.",
        "For commercial group bookings of more than 44 passengers, MORA Travels coordinates multi-coach dispatch under a unified itinerary.",
      ],
    },
  };

  const themeToggle = document.getElementById("themeToggle");
  const metaTheme = document.querySelector('meta[name="theme-color"]');

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (metaTheme) {
      metaTheme.setAttribute("content", theme === "light" ? "#f4f6f5" : "#0c1110");
    }
    try {
      localStorage.setItem("mora-theme", theme);
    } catch (err) {
    }
  }

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
      applyTheme(current === "light" ? "dark" : "light");
    });
  }

  const menuToggle = document.getElementById("menuToggle");
  const mobileDrawer = document.getElementById("mobileDrawer");
  const drawerClose = document.getElementById("drawerClose");

  function openDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = false;
    menuToggle.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
    if (drawerClose) drawerClose.focus();
  }

  function closeDrawer() {
    if (!mobileDrawer || !menuToggle) return;
    mobileDrawer.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
    menuToggle.focus();
  }

  if (menuToggle && mobileDrawer) {
    menuToggle.addEventListener("click", openDrawer);
    if (drawerClose) drawerClose.addEventListener("click", closeDrawer);

    mobileDrawer.querySelectorAll("[data-close-drawer], [data-drawer-link]").forEach((el) => {
      el.addEventListener("click", closeDrawer);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !mobileDrawer.hidden) {
        closeDrawer();
      }
    });
  }

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const revealNodes = document.querySelectorAll("[data-reveal]");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealNodes.forEach((node) => node.classList.add("is-visible"));
  } else {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14, rootMargin: "0px 0px -36px 0px" }
    );

    revealNodes.forEach((node) => revealObserver.observe(node));
  }

  const navLinks = Array.from(document.querySelectorAll(".nav-link"));
  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href");
      return id ? document.querySelector(id) : null;
    })
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const activeHref = "#" + entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("is-active", link.getAttribute("href") === activeHref);
          });
        });
      },
      { rootMargin: "-38% 0px -52% 0px", threshold: 0 }
    );

    sections.forEach((section) => sectionObserver.observe(section));
  }

  const routeTabs = Array.from(document.querySelectorAll(".route-tab"));
  const routePanel = document.getElementById("routePanel");
  const routeImage = document.getElementById("routeImage");
  const routeTitle = document.getElementById("routeTitle");
  const routeDesc = document.getElementById("routeDesc");
  const routeDistance = document.getElementById("routeDistance");
  const routeCoach = document.getElementById("routeCoach");
  const routeSeason = document.getElementById("routeSeason");
  const selectRouteBtn = document.getElementById("selectRouteBtn");
  const routeSelectInput = document.getElementById("routeSelect");

  function setActiveRoute(key) {
    const data = ROUTES[key];
    if (!data || !routePanel) return;

    routeTabs.forEach((tab) => {
      const isSelected = tab.dataset.route === key;
      tab.classList.toggle("is-active", isSelected);
      tab.setAttribute("aria-selected", String(isSelected));
      if (isSelected) {
        routePanel.setAttribute("aria-labelledby", tab.id);
      }
    });

    routePanel.classList.add("is-swapping");
    window.setTimeout(() => {
      if (routeImage) {
        routeImage.src = data.image;
        routeImage.alt = data.alt;
      }
      if (routeTitle) routeTitle.textContent = data.title;
      if (routeDesc) routeDesc.textContent = data.desc;
      if (routeDistance) routeDistance.textContent = data.distance;
      if (routeCoach) routeCoach.textContent = data.coach;
      if (routeSeason) routeSeason.textContent = data.season;
      if (selectRouteBtn) selectRouteBtn.dataset.selectedRoute = data.title;
      routePanel.classList.remove("is-swapping");
    }, prefersReducedMotion ? 0 : 140);
  }

  routeTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      setActiveRoute(tab.dataset.route);
    });

    tab.addEventListener("keydown", (event) => {
      let nextIndex = null;
      if (event.key === "ArrowDown" || event.key === "ArrowRight") {
        nextIndex = (index + 1) % routeTabs.length;
      } else if (event.key === "ArrowUp" || event.key === "ArrowLeft") {
        nextIndex = (index - 1 + routeTabs.length) % routeTabs.length;
      }
      if (nextIndex !== null) {
        event.preventDefault();
        routeTabs[nextIndex].focus();
        setActiveRoute(routeTabs[nextIndex].dataset.route);
      }
    });
  });

  if (selectRouteBtn) {
    selectRouteBtn.addEventListener("click", () => {
      const chosen = selectRouteBtn.dataset.selectedRoute;
      if (routeSelectInput && chosen) {
        routeSelectInput.value = chosen;
      }
      const contactSection = document.getElementById("contact");
      const nameInput = document.getElementById("name");
      if (contactSection) {
        contactSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
      if (nameInput) {
        window.setTimeout(() => nameInput.focus({ preventScroll: true }), 450);
      }
    });
  }

  const inquiryForm = document.getElementById("inquiryForm");
  const inquiryConfirmation = document.getElementById("inquiryConfirmation");
  const confirmationSummary = document.getElementById("confirmationSummary");
  const confirmationMeta = document.getElementById("confirmationMeta");
  const resetInquiryBtn = document.getElementById("resetInquiryBtn");
  const submitBtn = document.getElementById("submitBtn");

  function setFieldError(input, errorId, message) {
    const errEl = document.getElementById(errorId);
    if (!input || !errEl) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      errEl.textContent = message;
    } else {
      input.removeAttribute("aria-invalid");
      errEl.textContent = "";
    }
  }

  function validateInquiry() {
    const nameInput = document.getElementById("name");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("message");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    let firstInvalid = null;
    const nameVal = nameInput ? nameInput.value.trim() : "";
    const emailVal = emailInput ? emailInput.value.trim() : "";
    const messageVal = messageInput ? messageInput.value.trim() : "";

    if (nameVal.length < 2) {
      setFieldError(nameInput, "name-error", "Enter your full name.");
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, "name-error", "");
    }

    if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, "email-error", "Enter a valid email address.");
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, "email-error", "");
    }

    if (messageVal.length < 10) {
      setFieldError(messageInput, "message-error", "Add a brief note about dates or destinations (at least 10 characters).");
      firstInvalid = firstInvalid || messageInput;
    } else {
      setFieldError(messageInput, "message-error", "");
    }

    return {
      valid: !firstInvalid,
      firstInvalid,
      nameVal,
      emailVal,
      messageVal,
    };
  }

  if (inquiryForm) {
    ["name", "email", "message"].forEach((id) => {
      const field = document.getElementById(id);
      if (field) {
        field.addEventListener("input", () => {
          if (field.getAttribute("aria-invalid") === "true") {
            validateInquiry();
          }
        });
      }
    });

    inquiryForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const result = validateInquiry();
      if (!result.valid) {
        if (result.firstInvalid) result.firstInvalid.focus();
        return;
      }

      const routeVal = routeSelectInput ? routeSelectInput.value : "Southern Coastline";
      const groupInput = document.getElementById("groupSize");
      const groupVal = groupInput && groupInput.value ? groupInput.value : "24";
      const labelSpan = submitBtn ? submitBtn.querySelector(".btn-label") : null;

      if (submitBtn) submitBtn.disabled = true;
      if (labelSpan) labelSpan.textContent = "Preparing trip brief...";

      window.setTimeout(() => {
        const refCode = "MR-" + Math.floor(1000 + Math.random() * 9000);
        if (confirmationSummary) {
          confirmationSummary.textContent =
            "Thank you, " +
            result.nameVal +
            ". Our dispatch team has logged your request and will reply to " +
            result.emailVal +
            " with coach availability.";
        }
        if (confirmationMeta) {
          confirmationMeta.innerHTML = "";
          const pairs = [
            ["Reference", refCode],
            ["Corridor", routeVal],
            ["Passengers", groupVal + " travelers"],
            ["Reply window", "Within 15 min"],
          ];
          pairs.forEach(([label, val]) => {
            const wrap = document.createElement("div");
            const dt = document.createElement("dt");
            const dd = document.createElement("dd");
            dt.textContent = label;
            dd.textContent = val;
            if (label === "Reference" || label === "Passengers") {
              dd.classList.add("mono");
            }
            wrap.appendChild(dt);
            wrap.appendChild(dd);
            confirmationMeta.appendChild(wrap);
          });
        }

        inquiryForm.hidden = true;
        if (inquiryConfirmation) inquiryConfirmation.hidden = false;
        if (submitBtn) submitBtn.disabled = false;
        if (labelSpan) labelSpan.textContent = "Send charter inquiry";
      }, 420);
    });
  }

  if (resetInquiryBtn && inquiryForm && inquiryConfirmation) {
    resetInquiryBtn.addEventListener("click", () => {
      inquiryForm.reset();
      inquiryConfirmation.hidden = true;
      inquiryForm.hidden = false;
      const nameInput = document.getElementById("name");
      if (nameInput) nameInput.focus();
    });
  }

  const legalDialog = document.getElementById("legalDialog");
  const legalDialogTitle = document.getElementById("legalDialogTitle");
  const legalDialogBody = document.getElementById("legalDialogBody");
  const legalDialogClose = document.getElementById("legalDialogClose");

  document.querySelectorAll("[data-legal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const entry = LEGAL_CONTENT[btn.dataset.legal];
      if (!entry || !legalDialog || !legalDialogTitle || !legalDialogBody) return;

      legalDialogTitle.textContent = entry.title;
      legalDialogBody.innerHTML = "";
      entry.paragraphs.forEach((text) => {
        const p = document.createElement("p");
        p.textContent = text;
        legalDialogBody.appendChild(p);
      });

      if (typeof legalDialog.showModal === "function") {
        legalDialog.showModal();
      }
    });
  });

  if (legalDialogClose && legalDialog) {
    legalDialogClose.addEventListener("click", () => legalDialog.close());
    legalDialog.addEventListener("click", (event) => {
      if (event.target === legalDialog) {
        legalDialog.close();
      }
    });
  }
})();
