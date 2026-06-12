document.querySelectorAll(".nav a").forEach((link) => {
  const current = window.location.pathname.split("/").pop() || "index.html";
  const target = link.getAttribute("href");
  if (target === current) {
    link.classList.add("active");
  }
});

document.body.classList.add("motion-ready");

const revealItems = document.querySelectorAll(".reveal");
if (revealItems.length > 0) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" },
  );

  revealItems.forEach((item) => observer.observe(item));
}

const mistSlides = document.querySelectorAll(".mist-slide");
if (mistSlides.length > 1) {
  let currentIndex = 0;
  const rotateMist = () => {
    mistSlides[currentIndex].classList.remove("active");
    currentIndex = (currentIndex + 1) % mistSlides.length;
    mistSlides[currentIndex].classList.add("active");
  };

  window.setInterval(rotateMist, 12000);
}

const focusCards = document.querySelectorAll("[data-focus-card]");
const focusDots = document.querySelectorAll("[data-focus-dot]");

if (focusCards.length > 1) {
  let focusIndex = 0;

  const setFocus = (index) => {
    focusCards.forEach((card, idx) => {
      card.classList.toggle("active", idx === index);
    });
    focusDots.forEach((dot, idx) => {
      dot.classList.toggle("active", idx === index);
    });
  };

  focusDots.forEach((dot, idx) => {
    dot.addEventListener("click", () => {
      focusIndex = idx;
      setFocus(focusIndex);
    });
  });

  window.setInterval(() => {
    focusIndex = (focusIndex + 1) % focusCards.length;
    setFocus(focusIndex);
  }, 6500);
}

const daveFigure = document.getElementById("dave-figure");
const daveProfile = document.getElementById("dave-profile");
const daveFigureWrap = document.getElementById("dave-figure-wrap");
const daveMissingNote = document.getElementById("dave-missing-note");

if (daveFigure && daveProfile && daveFigureWrap) {
  const showNoImageMode = () => {
    daveFigureWrap.style.display = "none";
    daveProfile.classList.add("no-image");
    if (daveMissingNote) daveMissingNote.hidden = false;
  };

  const showImageMode = () => {
    daveFigureWrap.style.display = "flex";
    daveProfile.classList.remove("no-image");
    if (daveMissingNote) daveMissingNote.hidden = true;
  };

  daveFigure.addEventListener("load", showImageMode);
  daveFigure.addEventListener("error", showNoImageMode);

  if (daveFigure.complete) {
    if (daveFigure.naturalWidth > 0) {
      showImageMode();
    } else {
      showNoImageMode();
    }
  }
}
