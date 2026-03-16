const menuToggle = document.getElementById("menuToggle");
const siteNav = document.getElementById("siteNav");

if (menuToggle && siteNav) {
  menuToggle.addEventListener("click", () => {
    const open = siteNav.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(open));
  });

  siteNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      siteNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}

const revealItems = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in-view");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.16 }
);

revealItems.forEach((item) => observer.observe(item));

const yearElement = document.getElementById("year");
if (yearElement) {
  yearElement.textContent = String(new Date().getFullYear());
}

function mountIntermissionLottie(containerId, speed = 0.9) {
  const container = document.getElementById(containerId);
  if (!container || !window.lottie) return false;

  const options = {
    container,
    renderer: "svg",
    loop: true,
    autoplay: true,
    rendererSettings: {
      preserveAspectRatio: "xMidYMid meet",
    },
  };

  if (window.INTERMISSION_LOTTIE_DATA) {
    options.animationData = window.INTERMISSION_LOTTIE_DATA;
  } else {
    options.path = "./assets/intermission.json";
  }

  let animation;
  try {
    animation = window.lottie.loadAnimation(options);
  } catch (error) {
    return false;
  }

  animation.setSpeed(speed);
  animation.addEventListener("data_failed", () => {
    if (containerId === "intermissionHeroLottie") {
      mountHeroFallback();
    }
  });
  return true;
}

function mountHeroFallback() {
  const container = document.getElementById("intermissionHeroLottie");
  if (!container || container.dataset.fallbackMounted === "true") return;
  container.dataset.fallbackMounted = "true";
  container.innerHTML =
    '<img src="./assets/fastlane-iphone-home.png" alt="Eye Care app overview on iPhone">';
}

function initLottieWithRetry(attempt = 0) {
  const heroContainer = document.getElementById("intermissionHeroLottie");
  if (!heroContainer) return;

  const mounted = mountIntermissionLottie("intermissionHeroLottie", 0.9);
  if (mounted) return;

  if (attempt < 20) {
    setTimeout(() => initLottieWithRetry(attempt + 1), 150);
    return;
  }

  mountHeroFallback();
}

initLottieWithRetry();
