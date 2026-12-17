
emailjs.init({
  publicKey: "gNBSRLuXY398pmM0s"
});

// انتخاب پلن و انتقال آن به فرم تماس
const pricingButtons = document.querySelectorAll(".pricing-btn");
const messageField = document.querySelector(
  '#contactForm textarea[name="message"]'
);

pricingButtons.forEach(function(button) {
  button.addEventListener("click", function() {
    const pricingCard = button.closest(".pricing-card");
    const planTitle = pricingCard.querySelector("h3").textContent.trim();

    messageField.value =
      "سلام، برای دریافت مشاوره درباره «" +
      planTitle +
      "» درخواست دارم.";

  });
});

// فرم تماس و ارسال ایمیل
const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function(event) {
  event.preventDefault();

  const button = contactForm.querySelector("button");

  button.disabled = true;
  button.textContent = "در حال ارسال...";

  formMessage.style.display = "none";

  emailjs.sendForm(
    "service_w84ibay",
    "template_6cvxsxr",
    contactForm
  )
  .then(function() {
    formMessage.textContent =
      "✓ پیام شما با موفقیت ارسال شد! به‌زودی با شما تماس می‌گیریم.";

    formMessage.style.display = "block";
    formMessage.style.background = "#dcfce7";
    formMessage.style.color = "#166534";

    contactForm.reset();
  })
  .catch(function(error) {
    console.error("EmailJS Error:", error);

    formMessage.textContent =
      "ارسال پیام ناموفق بود. لطفاً دوباره تلاش کنید.";

    formMessage.style.display = "block";
    formMessage.style.background = "#fee2e2";
    formMessage.style.color = "#991b1b";
  })
  .finally(function() {
    button.disabled = false;
    button.textContent = "ارسال پیام";
  });
});

// منوی موبایل
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", function() {
  mainNav.classList.toggle("active");

  const isOpen = mainNav.classList.contains("active");

  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.setAttribute(
    "aria-label",
    isOpen ? "بستن منو" : "باز کردن منو"
  );

  menuToggle.textContent = isOpen ? "✕" : "☰";
});

mainNav.querySelectorAll("a").forEach(function(link) {
  link.addEventListener("click", function() {
    mainNav.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "باز کردن منو");
    menuToggle.textContent = "☰";
  });
});

// انیمیشن هنگام اسکرول
const revealElements = document.querySelectorAll(
  ".services h2, .services .card, .portfolio h2, .portfolio > p, .portfolio-card, .contact"
);

revealElements.forEach(function(element, index) {
  element.classList.add("reveal");

  if (
    element.classList.contains("card") ||
    element.classList.contains("portfolio-card")
  ) {
    const delay = (index % 3) + 1;
    element.classList.add("reveal-delay-" + delay);
  }
});

const observer = new IntersectionObserver(function(entries) {
  entries.forEach(function(entry) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.15
});

revealElements.forEach(function(element) {
  observer.observe(element);
});
