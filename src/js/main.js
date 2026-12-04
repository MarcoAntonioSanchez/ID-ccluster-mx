import {
  createIcons,
  Check,
  Menu,
  X,
  Phone,
  Mail,
  MapPin,
  PhoneCall,
} from "lucide";
import facebookIcon from "bootstrap-icons/icons/facebook.svg?raw";
import instagramIcon from "bootstrap-icons/icons/instagram.svg?raw";
import linkedinIcon from "bootstrap-icons/icons/linkedin.svg?raw";
import xIcon from "bootstrap-icons/icons/twitter-x.svg?raw";
import youtubeIcon from "bootstrap-icons/icons/youtube.svg?raw";

function initAlternativeParticles() {
  console.log("initAlternativeParticles LOADED");
  const hero = document.querySelector("#home-hero");
  const canvas = hero?.querySelector(".ccluster-hero__particles");

  if (!hero || !canvas) {
    return;
  }

  const context = canvas.getContext("2d");

  if (!context) {
    return;
  }

  let width = 0;
  let height = 0;

  const pointer = {
    x: 0,
    y: 0,
    active: false,
  };

  let particlesOpacity = 0;
  let targetParticlesOpacity = 0;

  const particles = [];
  const particleCount = 25;
  const particleRadius = 150;
  const connectionDistance = 125;

  function createParticles() {
    particles.length = 0;

    for (let i = 0; i < particleCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const distance = Math.random() * particleRadius;

      particles.push({
        x: pointer.x + Math.cos(angle) * distance,
        y: pointer.y + Math.sin(angle) * distance,
        vx: (Math.random() - 0.5) * 0.7,
        vy: (Math.random() - 0.5) * 0.7,
        radius: Math.random() * 2.5 + 1,
        opacity: Math.random() * 0.7 + 0.25,
      });
    }
  }

  function resizeCanvas() {
    const rect = hero.getBoundingClientRect();
    const pixelRatio = window.devicePixelRatio || 1;

    width = rect.width;
    height = rect.height;

    canvas.width = width * pixelRatio;
    canvas.height = height * pixelRatio;

    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    context.setTransform(pixelRatio, 0, 0, pixelRatio, 0, 0);
  }

  function handlePointerMove(event) {
    const rect = hero.getBoundingClientRect();

    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;

    targetParticlesOpacity = 1;
  }

  function handlePointerLeave() {
    pointer.active = false;
    targetParticlesOpacity = 0;
  }

  resizeCanvas();

  createParticles();

  window.addEventListener("resize", resizeCanvas);

  hero.addEventListener("pointermove", handlePointerMove);

  hero.addEventListener("pointerleave", handlePointerLeave);

  function render() {
    context.clearRect(0, 0, width, height);

    particlesOpacity += (targetParticlesOpacity - particlesOpacity) * 0.02;

    if (particlesOpacity > 0.01) {
      particles.forEach((particle) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        const dx = particle.x - pointer.x;
        const dy = particle.y - pointer.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > particleRadius) {
          const angle = Math.random() * Math.PI * 2;

          particle.x = pointer.x + Math.cos(angle) * particleRadius;

          particle.y = pointer.y + Math.sin(angle) * particleRadius;
        }

        context.beginPath();

        context.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);

        context.fillStyle = `rgba(7,19,49, ${particle.opacity * particlesOpacity})`;

        context.fill();
      });
    }

    particles.forEach((particle, index) => {
      for (let i = index + 1; i < particles.length; i++) {
        const otherParticle = particles[i];

        const dx = particle.x - otherParticle.x;
        const dy = particle.y - otherParticle.y;

        const distance = Math.sqrt(dx * dx + dy * dy);

        if (distance > connectionDistance) {
          continue;
        }

        const opacity =
          (1 - distance / connectionDistance) * 0.4 * particlesOpacity;

        context.beginPath();

        context.moveTo(particle.x, particle.y);

        context.lineTo(otherParticle.x, otherParticle.y);

        context.strokeStyle = `rgba(7, 19, 49, ${opacity})`;

        context.lineWidth = 1.5;

        context.stroke();
      }
    });

    requestAnimationFrame(render);
  }

  render();
}

/**
 * HERO MAIN - SEQUENTIAL CONTENT ANIMATION
 *
 * Coordina la entrada y salida del logo, H1, descripción y CTA.
 * Utiliza las clases CSS existentes para animar opacidad y posición.
 */
function initHeroContentSequence() {
  const hero = document.querySelector("#home-hero");

  // Si el Hero Main no existe en esta página, no hacemos nada.
  if (!hero) return;

  // Localizamos los elementos por sus atributos de secuencia.
  const logo = hero.querySelector('[data-hero-sequence="logo"]');
  const heading = hero.querySelector('[data-hero-sequence="heading"]');
  const description = hero.querySelector('[data-hero-sequence="description"]');
  const cta = hero.querySelector('[data-hero-sequence="cta"]');

  // Espera una cantidad de milisegundos antes de continuar.
  const wait = (duration) =>
    new Promise((resolve) => setTimeout(resolve, duration));

  // Activa la transición de entrada.
  const show = (element) => {
    if (!element) return;

    element.classList.remove("is-exiting");
    element.classList.add("is-visible");
  };

  // Activa la transición de salida.
  const hide = (element) => {
    if (!element) return;

    element.classList.remove("is-visible");
    element.classList.add("is-exiting");
  };

  // Oculta todos los elementos al inicializar la secuencia.
  [logo, heading, description, cta].forEach((element) => {
    if (!element) return;

    element.classList.remove("is-visible", "is-exiting");
  });

  // Ejecuta el ciclo completo continuamente.
  async function runSequence() {
    while (true) {
      // 1. Logo: entra, permanece y sale.
      if (logo) {
        show(logo);
        await wait(3000);

        hide(logo);
        await wait(700);
      }

      // 2. H1: entra, permanece y sale.
      if (heading) {
        show(heading);
        await wait(5000);

        hide(heading);
        await wait(700);
      }

      // 3. Descripción: entra y permanece visible.
      if (description) {
        show(description);
        await wait(6000);
      }

      // 4. CTA: aparece sin ocultar la descripción.
      if (cta) {
        show(cta);
        await wait(5000);
      } else {
        await wait(1500);
      }

      // 5. Descripción y CTA salen juntos.
      hide(description);
      hide(cta);

      // Dejamos terminar la transición antes de reiniciar.
      await wait(700);
    }
  }

  runSequence();
}

/**
 * NAVBAR — ACTIVE SECTION
 *
 * Sincroniza los enlaces de escritorio y móvil según la sección
 * visitada. También activa la categoría padre de cada subelemento.
 */
function initActiveNavigation() {
  const navbar = document.querySelector("#site-navbar");

  if (!navbar) return;

  const links = Array.from(navbar.querySelectorAll('a[href*="#"]'));

  const navigationItems = links
    .map((link) => {
      let url;

      try {
        url = new URL(link.href, window.location.href);
      } catch {
        return null;
      }

      // Solo considerar enlaces de esta misma página.
      if (
        url.origin !== window.location.origin ||
        url.pathname.replace(/\/+$/, "") !==
          window.location.pathname.replace(/\/+$/, "") ||
        !url.hash
      ) {
        return null;
      }

      let id;

      try {
        id = decodeURIComponent(url.hash.slice(1));
      } catch {
        return null;
      }

      const section = document.getElementById(id);

      if (!section) return null;

      return { link, section, id };
    })
    .filter(Boolean);

  if (!navigationItems.length) return;

  const activeClass = "is-nav-active";

  function setActiveSection(id) {
    navigationItems.forEach(({ link, id: linkId }) => {
      const isActive = linkId === id;

      link.classList.toggle(activeClass, isActive);

      if (isActive) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }

      // Activar también el enlace de la categoría padre.
      const parentItem = link.closest(".menu-item-has-children");

      if (parentItem) {
        const parentLink = parentItem.querySelector(":scope > a");

        if (parentLink) {
          parentLink.classList.toggle(activeClass, isActive);

          if (isActive) {
            parentLink.setAttribute("aria-current", "location");
          } else {
            parentLink.removeAttribute("aria-current");
          }
        }
      }
    });
  }

  // COVERAGE MAP
  function markLocation(trigger) {
    const locationPins = document.querySelectorAll(".ccluster-coverage__3d");

    const locationButtons = document.querySelectorAll(
      ".ccluster-coverage-location__option",
    );

    const selectedPin = document.getElementById(
      `pin_${
        {
          one: 1,
          two: 2,
          three: 3,
          four: 4,
          five: 5,
        }[trigger]
      }`,
    );

    const selectedButton = Array.from(locationButtons).find(
      (button, index) =>
        index === ["one", "two", "three", "four", "five"].indexOf(trigger),
    );

    if (!selectedPin || !selectedButton) return;

    locationPins.forEach((pin) => {
      pin.classList.add("hidden");
    });

    locationButtons.forEach((button) => {
      button.classList.remove("selected");
    });

    selectedPin.classList.remove("hidden");
    selectedButton.classList.add("selected");
  }

  // Expose the function to inline HTML onclick attributes.
  window.markLocation = markLocation;

  // Evitar que un enlace inválido fuerce un estado activo.
  navbar.addEventListener("click", (event) => {
    const link = event.target.closest("a");

    if (!link || !navbar.contains(link)) return;

    const item = navigationItems.find(
      ({ link: itemLink }) => itemLink === link,
    );

    if (!item) return;

    setActiveSection(item.id);
  });

  // Reconocer un destino válido al cargar o cambiar el hash.
  function syncFromHash() {
    if (!window.location.hash) return;

    let id;

    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }

    if (navigationItems.some((item) => item.id === id)) {
      setActiveSection(id);
    }
  }

  syncFromHash();

  window.addEventListener("hashchange", syncFromHash);

  // Actualizar el estado mientras el usuario recorre las secciones.
  if ("IntersectionObserver" in window) {
    const visibleSections = new Map();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            visibleSections.set(entry.target.id, entry.intersectionRatio);
          } else {
            visibleSections.delete(entry.target.id);
          }
        });

        if (!visibleSections.size) return;

        const activeId = [...visibleSections.entries()].sort(
          (a, b) => b[1] - a[1],
        )[0][0];

        setActiveSection(activeId);
      },
      {
        rootMargin: "-20% 0px -55% 0px",
        threshold: [0, 0.25, 0.5, 0.75, 1],
      },
    );

    const observedSections = new Set(
      navigationItems.map(({ section }) => section),
    );

    observedSections.forEach((section) => observer.observe(section));
  }
}

document.addEventListener("DOMContentLoaded", () => {
  createIcons({
    icons: {
      Check,
      Menu,
      X,
      Phone,
      Mail,
      MapPin,
      PhoneCall,
    },
  });

  const menuButton = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";

      menuButton.setAttribute("aria-expanded", String(!isOpen));

      mobileMenu.hidden = isOpen;
    });
  }

  const socialIcons = {
    facebook: facebookIcon,
    instagram: instagramIcon,
    linkedin: linkedinIcon,
    x: xIcon,
    youtube: youtubeIcon,
  };
  document.querySelectorAll("[data-social]").forEach((element) => {
    const iconName = element.dataset.social;
    const icon = socialIcons[iconName];

    if (!icon) {
      return;
    }

    element.innerHTML = icon;
  });

  // COURSE ACCORDION TABS
  const courseAccordions = document.querySelectorAll(
    ".ccluster-proximo-curso__accordion",
  );

  courseAccordions.forEach((accordion) => {
    const tabs = accordion.querySelectorAll(
      ".ccluster-proximo-curso__accordion-tab",
    );

    const panels = accordion.querySelectorAll(
      ".ccluster-proximo-curso__accordion-panel",
    );

    tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const targetPanelId = tab.getAttribute("aria-controls");

        tabs.forEach((item) => {
          const isActive = item === tab;

          item.classList.toggle("is-active", isActive);
          item.setAttribute("aria-selected", String(isActive));
          item.tabIndex = isActive ? 0 : -1;
        });

        panels.forEach((panel) => {
          const isActive = panel.id === targetPanelId;

          panel.hidden = !isActive;
          panel.classList.toggle("is-active", isActive);
        });
      });
    });
  });

  // NUESTRA HISTORIA - STEPPED INFINITE TIMELINE + YEAR COUNTERS
  const historyTrack = document.querySelector(
    ".ccluster-nuestra-historia__track",
  );

  if (historyTrack) {
    const originalEvents = Array.from(historyTrack.children);

    const historyYearCounters = originalEvents.flatMap((event) =>
      Array.from(event.querySelectorAll("[data-counter]")),
    );

    // Duplicate the events; cloned counters show their final values.
    originalEvents.forEach((event) => {
      const clone = event.cloneNode(true);

      clone.setAttribute("aria-hidden", "true");

      clone.querySelectorAll("[data-counter]").forEach((counter) => {
        counter.textContent = counter.dataset.target || counter.textContent;
        counter.removeAttribute("data-counter");
      });

      historyTrack.appendChild(clone);
    });

    let timelineStarted = false;
    let timelineTimer = null;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const startTimeline = () => {
      console.log("startTimeline ejecutado", {
        timelineStarted,
        prefersReducedMotion,
      });

      if (timelineStarted) return;
      timelineStarted = true;

      timelineTimer = window.setTimeout(() => {
        console.log("Timeline timeout ejecutado");
        if (prefersReducedMotion) return;

        const getStepWidth = () => {
          const firstEvent = historyTrack.firstElementChild;
          if (!firstEvent) return 0;

          const trackStyle = window.getComputedStyle(historyTrack);
          const gap = parseFloat(trackStyle.columnGap) || 0;

          return firstEvent.getBoundingClientRect().width + gap;
        };

        const moveToNextEvent = () => {
          const stepWidth = getStepWidth();

          if (!stepWidth) {
            timelineTimer = window.setTimeout(moveToNextEvent, 2000);
            return;
          }

          historyTrack.style.transition =
            "transform 700ms cubic-bezier(0.22, 1, 0.36, 1)";

          historyTrack.style.transform = `translateX(-${stepWidth}px)`;

          const onTransitionEnd = (event) => {
            if (event.propertyName !== "transform") return;

            historyTrack.removeEventListener("transitionend", onTransitionEnd);

            // Move the first event to the end, then reset without animation.
            historyTrack.style.transition = "none";
            historyTrack.appendChild(historyTrack.firstElementChild);
            historyTrack.style.transform = "translateX(0)";

            // Force the browser to apply the reset before the next movement.
            void historyTrack.offsetWidth;

            timelineTimer = window.setTimeout(moveToNextEvent, 2000);
          };

          historyTrack.addEventListener("transitionend", onTransitionEnd);
        };

        moveToNextEvent();
      }, 1500);
    };

    const firstHistoryCounter = historyYearCounters[0];

    if (!firstHistoryCounter) {
      startTimeline();
    } else {
      firstHistoryCounter.addEventListener(
        "ccluster:counter-complete",
        startTimeline,
        { once: true },
      );
    }
  }

  // REUSABLE COUNTERS
  const counters = document.querySelectorAll("[data-counter]");

  counters.forEach((counter) => {
    const target = Number(counter.dataset.target) || 20;
    const duration = Number(counter.dataset.duration) || 3500;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    let hasAnimated = false;

    const finishCounter = () => {
      counter.textContent = target;
      counter.dispatchEvent(new Event("ccluster:counter-complete"));
    };

    const animateCounter = () => {
      if (hasAnimated) return;
      hasAnimated = true;

      if (prefersReducedMotion) {
        finishCounter();
        return;
      }

      const startTime = performance.now();

      const updateCounter = (currentTime) => {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        counter.textContent = Math.floor(easedProgress * target);

        if (progress < 1) {
          requestAnimationFrame(updateCounter);
        } else {
          finishCounter();
        }
      };

      requestAnimationFrame(updateCounter);
    };

    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            console.log("Counter intersection:", {
              target: entry.target.dataset.target,
              isIntersecting: entry.isIntersecting,
              intersectionRatio: entry.intersectionRatio,
            });
            if (entry.isIntersecting) {
              animateCounter();
              observer.disconnect();
            }
          });
        },
        { threshold: 0.5 },
      );

      observer.observe(counter);
    } else {
      animateCounter();
    }
  });

  /* ECOSISTEMA DE SOLUCIONES — CAROUSEL */
  const servicesCarousel = document.querySelector(
    ".ccluster-ecosistema-soluciones__carousel",
  );

  if (servicesCarousel) {
    const slides = Array.from(
      servicesCarousel.querySelectorAll("[data-service-slide]"),
    );

    const bullets = Array.from(
      servicesCarousel.querySelectorAll("[data-service-bullet]"),
    );

    if (slides.length > 0 && bullets.length === slides.length) {
      let activeIndex = Math.max(
        0,
        slides.findIndex((slide) => !slide.hidden),
      );

      const showSlide = (index) => {
        const nextIndex = (index + slides.length) % slides.length;

        if (nextIndex === activeIndex) return;

        const previousSlide = slides[activeIndex];
        const nextSlide = slides[nextIndex];

        previousSlide.hidden = true;
        previousSlide.classList.remove("is-entering");

        activeIndex = nextIndex;

        nextSlide.hidden = false;
        nextSlide.classList.add("is-entering");

        // Aplicar el estado inicial antes de iniciar la transición.
        void nextSlide.offsetWidth;

        nextSlide.classList.remove("is-entering");

        slides.forEach((slide, slideIndex) => {
          slide.setAttribute("aria-hidden", String(slideIndex !== activeIndex));
        });

        bullets.forEach((bullet, bulletIndex) => {
          const isActive = bulletIndex === activeIndex;

          bullet.classList.toggle("is-active", isActive);

          if (isActive) {
            bullet.setAttribute("aria-current", "true");
          } else {
            bullet.removeAttribute("aria-current");
          }
        });
      };

      // Navegación mediante las flechas.
      slides.forEach((slide, index) => {
        slide
          .querySelector("[data-service-prev]")
          ?.addEventListener("click", () => showSlide(index - 1));

        slide
          .querySelector("[data-service-next]")
          ?.addEventListener("click", () => showSlide(index + 1));
      });

      // Navegación mediante los bullets.
      bullets.forEach((bullet, index) => {
        bullet.addEventListener("click", () => showSlide(index));
      });

      // Sincronizar el estado inicial sin cambiar de diapositiva.
      slides.forEach((slide, index) => {
        slide.setAttribute("aria-hidden", String(index !== activeIndex));
      });

      bullets.forEach((bullet, index) => {
        const isActive = index === activeIndex;

        bullet.classList.toggle("is-active", isActive);

        if (isActive) {
          bullet.setAttribute("aria-current", "true");
        } else {
          bullet.removeAttribute("aria-current");
        }
      });
    }
  }

  // SCROLL REVEAL ANIMATION
  function initScrollReveal() {
    // Select elements marked for scroll animation.
    const revealElements = document.querySelectorAll(".js-scroll-reveal");

    if (!revealElements.length) return;

    // Enable animation styles only when JavaScript is available.
    document.documentElement.classList.add("is-ready");

    // Respect the user's motion preferences.
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (prefersReducedMotion) {
      revealElements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    // Observe elements as they enter the viewport.
    const observer = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          // Reveal the element.
          entry.target.classList.add("is-visible");

          // Animate each element only once.
          observer.unobserve(entry.target);
        });
      },
      {
        threshold: 0.15,
        rootMargin: "0px 0px -40px 0px",
      },
    );

    revealElements.forEach((element) => {
      observer.observe(element);
    });
  }

  // SCROLL ANIMATION - ALL ELEMENTS
  initScrollReveal();

  // PARTICLES - MAIN HERO
  initAlternativeParticles();

  // MAIN HERO - CONTENT SEQUENCE
  initHeroContentSequence();

  // NAVBAR - ACTIVE SECTION
  initActiveNavigation();
});
