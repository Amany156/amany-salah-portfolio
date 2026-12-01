/* Small, dependency-free interactions. Update portfolio details in this file. */
const portfolioConfig = {
  // Contact details extracted from Amany's CV.
  email: "amanysala085@gmail.com",
  behance: "https://www.behance.net/amanysalah16",
  linkedin: "https://www.linkedin.com/in/amani-salah-abdelaziz/",
  // Add original Behance or Figma URLs independently for each project.
  projects: {
    tiqo: "https://www.figma.com/design/QBBXJYR0IfjBiZVvRwitNB/TIQO?node-id=4-2&t=sEkZKz72mv5Gn9NN-1",
    sheflex: "https://www.behance.net/gallery/259152045/SHEFLEX",
    careerbridge: "https://www.behance.net/gallery/248213385/CareerBridge-E-Learning-Platform-UXUI-case-study",
    kidsedu: "https://www.figma.com/proto/IxNSW2wt71CoxYsosKM8iS/Depi-tasks?node-id=90-4&viewport=-27%2C196%2C0.14&t=LWeaBQx1Mg5ko9vn-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=90%3A4&page-id=90%3A2",
    routine90: "https://www.behance.net/gallery/248906285/90-Min-Routine",
    rehlty: "https://www.figma.com/proto/pJvOWPrOBhKsAsr6RKQE6a/rehlty-ui?page-id=115%3A2141&node-id=200-2032&viewport=531%2C-546%2C0.08&t=4dD0qWbNjQpF6JGQ-1&scaling=scale-down&content-scaling=fixed&starting-point-node-id=1012%3A7514",
    breezecart: "https://www.behance.net/gallery/248906035/BreeZeCart-E-commerce-app",
    nomnom: "https://www.figma.com/design/QriuPNVPVDX9ONsPm9lhls/Nomnom?node-id=0-1&t=2rDzdShXFHGcNQzj-1",
    demoblaze: "https://www.figma.com/proto/tzEPpRnjiqZqI81ZDkPN2k/C14-_-Amany-salah-_-UI-UX-Sat-Tue-7-30Pm--Online--?node-id=381-1883&viewport=256%2C154%2C0.12&t=ubYTRtuMxW93sJGe-1&scaling=min-zoom&content-scaling=fixed&page-id=17%3A82"
  },
};

document.addEventListener("DOMContentLoaded", () => {
  // Persist the visitor's theme preference; default to the existing light theme.
  const themeToggle = document.querySelector(".theme-toggle");
  const themeIcon = themeToggle?.querySelector(".theme-toggle-icon");
  const themeLabel = themeToggle?.querySelector(".theme-toggle-label");
  const savedTheme = localStorage.getItem("amany-portfolio-theme");
  if (savedTheme === "dark") document.documentElement.setAttribute("data-theme", "dark");
  const syncThemeControl = () => {
    const dark = document.documentElement.getAttribute("data-theme") === "dark";
    if (themeToggle) {
      themeToggle.setAttribute("aria-pressed", String(dark));
      themeToggle.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
      themeToggle.title = dark ? "Switch to light mode" : "Switch to dark mode";
    }
    if (themeIcon) themeIcon.textContent = dark ? "☀" : "☾";
    if (themeLabel) themeLabel.textContent = dark ? "Light" : "Dark";
  };
  syncThemeControl();
  themeToggle?.addEventListener("click", () => {
    const dark = document.documentElement.getAttribute("data-theme") !== "dark";
    if (dark) document.documentElement.setAttribute("data-theme", "dark");
    else document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("amany-portfolio-theme", dark ? "dark" : "light");
    syncThemeControl();
  });
  const menuButton = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".primary-nav");

  function closeMenu() {
    nav?.classList.remove("is-open");
    menuButton?.setAttribute("aria-expanded", "false");
    menuButton?.setAttribute("aria-label", "Open navigation");
    document.body.classList.remove("menu-open");
  }

  menuButton?.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") === "true";
    menuButton.setAttribute("aria-expanded", String(!isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
    nav?.classList.toggle("is-open", !isOpen);
    document.body.classList.toggle("menu-open", !isOpen);
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  window.addEventListener("resize", () => { if (window.innerWidth > 900) closeMenu(); });

  // Replace image placeholders only when the expected local asset exists.
  document.querySelectorAll("img[data-fallback]").forEach(img => {
    const revealImage = () => {
      img.classList.add("loaded");
      const placeholder = img.parentElement?.querySelector(".portrait-placeholder, .asset-placeholder, .project-placeholder");
      if (placeholder) placeholder.hidden = true;
    };
    if (img.complete && img.naturalWidth > 0) revealImage();
    else {
      img.addEventListener("load", revealImage, { once: true });
      img.addEventListener("error", () => { img.classList.remove("loaded"); }, { once: true });
    }
  });

  // Scroll reveals, with a graceful fallback for browsers without IntersectionObserver.
  const revealItems = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item, index) => {
      item.style.transitionDelay = `${Math.min(index % 4, 3) * 70}ms`;
      observer.observe(item);
    });
  } else revealItems.forEach(item => item.classList.add("is-visible"));

  // Certificate lightbox.
  const lightbox = document.getElementById("certificate-lightbox");
  const lightboxImage = document.getElementById("lightbox-image");
  const lightboxCaption = document.getElementById("lightbox-caption");
  const closeLightbox = () => {
    lightbox?.classList.remove("is-open");
    lightbox?.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    lightboxImage?.setAttribute("src", "");
  };
  document.querySelectorAll(".certificate-card").forEach(card => {
    card.addEventListener("click", () => {
      const imagePath = card.dataset.certificate;
      const image = card.querySelector("img");
      if (!image || !image.complete || image.naturalWidth === 0) return;
      lightboxImage.src = imagePath;
      lightboxImage.alt = image.alt;
      lightboxCaption.textContent = card.dataset.title || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
      lightbox.querySelector(".lightbox-close")?.focus();
    });
  });
  lightbox?.querySelector(".lightbox-close")?.addEventListener("click", closeLightbox);
  lightbox?.addEventListener("click", event => { if (event.target === lightbox) closeLightbox(); });
  document.addEventListener("keydown", event => { if (event.key === "Escape") closeLightbox(); });

  // Contact links: they remain clearly labelled until real details are added.
  document.querySelectorAll("[data-contact]").forEach(link => {
    const type = link.dataset.contact;
    const value = portfolioConfig[type];
    if (!value) {
      link.addEventListener("click", event => {
        event.preventDefault();
        alert(`Please add your ${type} in the portfolioConfig section of script.js.`);
      });
      return;
    }
    if (type === "email") link.href = `mailto:${value}`;
    if (type === "linkedin") link.href = value;
    if (type === "whatsapp") link.href = `https://wa.me/${value.replace(/\\D/g, "")}`;
  });

  // Horizontal projects carousel: arrow controls move by one visible card.
  const projectSlider = document.querySelector(".project-slider");
  document.querySelectorAll("[data-project-scroll]").forEach(button => {
    button.addEventListener("click", () => {
      const card = projectSlider?.querySelector(".project-card");
      if (!projectSlider || !card) return;
      const styles = window.getComputedStyle(projectSlider.querySelector(".project-grid"));
      const gap = parseFloat(styles.columnGap || styles.gap) || 0;
      const distance = card.getBoundingClientRect().width + gap;
      projectSlider.scrollBy({ left: button.dataset.projectScroll === "next" ? distance : -distance, behavior: "smooth" });
    });
  });

  // Project links are independent and open in a new tab once configured.
  document.querySelectorAll("[data-project-link]").forEach(link => {
    const url = portfolioConfig.projects[link.dataset.projectLink];
    if (url) {
      link.href = url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
    } else {
      link.addEventListener("click", event => {
        event.preventDefault();
        alert(`Add the original Behance or Figma URL for ${link.dataset.projectLink.toUpperCase()} in script.js.`);
      });
    }
  });

  // Public testimonials are read from Supabase. New feedback is published
  // automatically only when the submitter explicitly checks the consent box.
  const feedbackForm = document.getElementById("feedback-form");
  const formStatus = document.getElementById("form-status");
  const testimonialList = document.getElementById("testimonial-list");
  const emptyTestimonial = document.getElementById("empty-testimonial");
  const supabaseConfig = window.SUPABASE_CONFIG || {};
  const supabaseReady = Boolean(
    supabaseConfig.url && supabaseConfig.anonKey &&
    !supabaseConfig.url.includes("YOUR-PROJECT") &&
    !supabaseConfig.anonKey.includes("YOUR-ANON-KEY")
  );
  const approvedTestimonials = Array.isArray(window.approvedTestimonialsData)
    ? [...window.approvedTestimonialsData]
    : [];

  const escapeHTML = value => String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const renderTestimonials = () => {
    if (!testimonialList) return;
    testimonialList.querySelectorAll(".testimonial-card").forEach(card => card.remove());
    if (!approvedTestimonials.length) {
      if (emptyTestimonial) emptyTestimonial.hidden = false;
      return;
    }
    if (emptyTestimonial) emptyTestimonial.hidden = true;
    approvedTestimonials.forEach(item => {
      const card = document.createElement("article");
      card.className = "testimonial-card";
      card.innerHTML = `
        <span class="testimonial-quote-mark" aria-hidden="true">“</span>
        <blockquote>${escapeHTML(item.message)}</blockquote>
        <div class="testimonial-author"><strong>${escapeHTML(item.name)}</strong><span>${escapeHTML(item.relationship || "Community")}</span></div>`;
      testimonialList.appendChild(card);
    });
  };

  const supabaseHeaders = {
    apikey: supabaseConfig.anonKey || "",
    Authorization: `Bearer ${supabaseConfig.anonKey || ""}`,
    "Content-Type": "application/json"
  };

  const loadPublicTestimonials = async () => {
    if (!supabaseReady) {
      if (formStatus) formStatus.textContent = "The feedback form will be available after the site owner connects Supabase. Existing testimonials are still visible.";
      renderTestimonials();
      return;
    }
    try {
      const response = await fetch(`${supabaseConfig.url.replace(/\/$/, "")}/rest/v1/testimonials?select=name,relationship,message,created_at&consent=eq.true&order=created_at.desc`, {
        headers: { ...supabaseHeaders, Accept: "application/json" }
      });
      if (!response.ok) throw new Error("Could not load testimonials.");
      const rows = await response.json();
      const dynamicTestimonials = rows.map(row => ({
        name: row.name, relationship: row.relationship, message: row.message
      }));
      // Keep the locally approved testimonial (Amira) and add database entries.
      const merged = [...dynamicTestimonials, ...approvedTestimonials];
      approvedTestimonials.splice(0, approvedTestimonials.length, ...merged);
      renderTestimonials();
    } catch (error) {
      console.error("Testimonials loading error:", error);
      renderTestimonials();
    }
  };

  renderTestimonials();
  loadPublicTestimonials();

  feedbackForm?.addEventListener("submit", async event => {
    event.preventDefault();
    if (!feedbackForm.reportValidity()) return;
    const submitButton = feedbackForm.querySelector('button[type="submit"]');
    const originalButton = submitButton.innerHTML;
    submitButton.disabled = true;
    submitButton.textContent = "Sending…";
    formStatus?.classList.remove("status-warning");
    try {
      if (!supabaseReady) throw new Error("The feedback system is not connected yet. Please try again later.");
      const consent = document.getElementById("feedback-consent").checked;
      if (!consent) throw new Error("Please agree to publication before submitting.");
      // Honeypot field: silently reject likely automated spam.
      const honeypot = feedbackForm.querySelector('[name="_gotcha"]');
      if (honeypot?.value) throw new Error("Submission could not be accepted.");
      const payload = {
        name: document.getElementById("feedback-name").value.trim(),
        relationship: document.getElementById("feedback-relationship").value,
        message: document.getElementById("feedback-message").value.trim(),
        consent: true
      };
      const response = await fetch(`${supabaseConfig.url.replace(/\/$/, "")}/rest/v1/testimonials`, {
        method: "POST",
        headers: { ...supabaseHeaders, Prefer: "return=minimal" },
        body: JSON.stringify(payload)
      });
      if (!response.ok) {
        let details = {};
        try { details = await response.json(); } catch (_) {}
        throw new Error(details.message || "We couldn't submit your feedback. Please try again later.");
      }
      approvedTestimonials.unshift(payload);
      renderTestimonials();
      if (formStatus) formStatus.textContent = "Thank you! Your feedback has been published. We appreciate you sharing your experience.";
      feedbackForm.reset();
    } catch (error) {
      console.error("Feedback submission error:", error);
      if (formStatus) {
        formStatus.textContent = error.message || "We couldn't submit your feedback. Please try again later.";
        formStatus.classList.add("status-warning");
      }
    } finally {
      submitButton.disabled = false;
      submitButton.innerHTML = originalButton;
    }
  });

  // Active section indicator for the sticky navigation.
  const navLinks = [...document.querySelectorAll(".primary-nav a")];
  const navSections = navLinks
    .map(link => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);
  if ("IntersectionObserver" in window && navSections.length) {
    const sectionObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        navLinks.forEach(link => {
          const active = link.getAttribute("href") === `#${entry.target.id}`;
          link.classList.toggle("is-active", active);
          if (active) link.setAttribute("aria-current", "location");
          else link.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-28% 0px -62% 0px", threshold: 0 });
    navSections.forEach(section => sectionObserver.observe(section));
  }

  // Add a subtle header state after scrolling.
  const header = document.querySelector(".site-header");
  const updateHeader = () => header?.classList.toggle("is-scrolled", window.scrollY > 12);
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  // Scroll-triggered reveals with a gentle stagger; content remains visible without JS.
  const motionTargets = document.querySelectorAll(
    ".section-heading, .about-content, .about-visual, .education-card, .experience-card, " +
    ".skill-group, .project-card, .certificate-card, .service-card, .pricing-card, " +
    ".testimonial-card, .contact-card, .feedback-card"
  );
  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.classList.add("js-motion-ready");
    motionTargets.forEach((element, index) => {
      element.classList.add("reveal-on-scroll");
      const siblings = [...element.parentElement.children].filter(child => child.matches(
        ".project-card, .certificate-card, .service-card, .pricing-card, .skill-group"
      ));
      if (siblings.length > 1) element.style.setProperty("--reveal-delay", `${Math.min(siblings.indexOf(element) * 75, 300)}ms`);
    });
    const revealObserver = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        revealObserver.unobserve(entry.target);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -35px 0px" });
    motionTargets.forEach(element => revealObserver.observe(element));
  }

  document.getElementById("current-year").textContent = new Date().getFullYear();
});
