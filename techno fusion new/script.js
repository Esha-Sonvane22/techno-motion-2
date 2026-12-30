
document.addEventListener("DOMContentLoaded", function () {

  /* MOBILE NAVIGATION */

  const menuToggle = document.querySelector(".menu-toggle");
  const mainNav = document.querySelector(".main-nav");

  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      const isOpen = mainNav.classList.toggle("mobile-open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.textContent = isOpen ? "✕" : "☰";
    });
  }


  /* PROFILE AND PRODUCTS DROPDOWNS */

  document.querySelectorAll(".nav-trigger").forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.stopPropagation();

      const parent = trigger.closest(".nav-dropdown");
      const willOpen = !parent.classList.contains("open");

      document.querySelectorAll(".nav-dropdown").forEach(function (item) {
        item.classList.remove("open");
        const button = item.querySelector(".nav-trigger");
        if (button) button.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        parent.classList.add("open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });


  /* CLOSE MOBILE NAVIGATION AFTER NORMAL NAV LINK CLICK */

  document.querySelectorAll(".nav-link, .dropdown-menu a:not([data-product])").forEach(function (link) {
    link.addEventListener("click", function () {
      if (mainNav) mainNav.classList.remove("mobile-open");

      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      }

      document.querySelectorAll(".nav-dropdown").forEach(function (item) {
        item.classList.remove("open");
        const button = item.querySelector(".nav-trigger");
        if (button) button.setAttribute("aria-expanded", "false");
      });
    });
  });


  /* PRODUCT INFORMATION */

  const productInformation = {
    "Motion Controller": {
      description: "Motion controllers are used to coordinate and control machine movements, including multi-axis positioning and synchronized industrial operations."
    },
    "Servo Motor": {
      description: "Servo motors provide precise control of position, speed and torque for industrial machinery and automation applications."
    },
    "Servo Drives": {
      description: "Servo drives control servo motor operation and help deliver accurate, responsive motion in automated machines."
    },
    "VFD Drive": {
      description: "Variable Frequency Drives control AC motor speed and support smooth operation across a range of industrial applications."
    },
    "PLC & CNC Controllers": {
      description: "PLC and CNC controllers provide programmable logic, machine sequencing and coordinated control for industrial equipment."
    },
    "Shaft Encoders": {
      description: "Shaft encoders provide position and speed feedback for machine control, monitoring and automation systems."
    },
    "Isolation Transformer": {
      description: "Isolation transformers provide electrical isolation for suitable industrial equipment and control applications."
    },
    "Digital Accessories": {
      description: "Digital accessories and industrial control components support automation, measurement and machine operation."
    },
    "AC Drive": {
      description: "AC drives provide motor speed and operating control for a wide range of industrial machinery."
    },
    "INV AC Drive": {
      description: "INVT AC drive solutions are used for motor speed control in industrial automation applications."
    }
  };

  const modal = document.getElementById("productModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDescription = document.getElementById("modalDescription");
  const modalEnquiry = document.getElementById("modalEnquiry");

  function openProductModal(productName) {
    if (!modal || !modalTitle || !modalDescription) return;

    const product = productInformation[productName];

    modalTitle.textContent = productName;
    modalDescription.textContent = product
      ? product.description
      : "Contact Teckno Fusion Automation for information, availability and technical details about this product.";

    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    if (modalEnquiry) {
      modalEnquiry.href = "#contact";
      modalEnquiry.onclick = function () {
        closeProductModal();

        const interest = document.querySelector(
          '#enquiryForm select[name="interest"]'
        );

        if (interest) {
          const matchingOption = Array.from(interest.options).find(function (option) {
            return option.text.toLowerCase().includes(productName.toLowerCase());
          });

          if (matchingOption) interest.value = matchingOption.value || matchingOption.text;
        }
      };
    }

    const closeButton = modal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
  }

  function closeProductModal() {
    if (!modal) return;

    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  document.querySelectorAll(".product-card").forEach(function (card) {
    card.addEventListener("click", function () {
      openProductModal(card.dataset.product);
    });
  });

  document.querySelectorAll("[data-product]").forEach(function (link) {
    if (link.classList.contains("product-card")) return;

    link.addEventListener("click", function (event) {
      event.preventDefault();

      const productName = link.dataset.product;
      openProductModal(productName);

      if (mainNav) mainNav.classList.remove("mobile-open");

      if (menuToggle) {
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
      }

      document.querySelectorAll(".nav-dropdown").forEach(function (item) {
        item.classList.remove("open");
        const button = item.querySelector(".nav-trigger");
        if (button) button.setAttribute("aria-expanded", "false");
      });
    });
  });

  if (modal) {
    modal.querySelectorAll("[data-close-modal]").forEach(function (element) {
      element.addEventListener("click", closeProductModal);
    });
  }

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      closeProductModal();

      document.querySelectorAll(".nav-dropdown").forEach(function (item) {
        item.classList.remove("open");
        const button = item.querySelector(".nav-trigger");
        if (button) button.setAttribute("aria-expanded", "false");
      });
    }
  });


  /* AUTOMATIC FOOTER YEAR */

  const yearElement = document.getElementById("year");

  if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
  }


  /* CONTACT FORM */

  const enquiryForm = document.getElementById("enquiryForm");

  if (enquiryForm) {
    enquiryForm.addEventListener("submit", function (event) {
      event.preventDefault();

      const formData = new FormData(enquiryForm);

      const name = formData.get("name") || "";
      const phone = formData.get("phone") || "";
      const email = formData.get("email") || "";
      const interest = formData.get("interest") || "General Enquiry";
      const message = formData.get("message") || "";

      const subject = encodeURIComponent(
        "Website Enquiry - Teckno Fusion Automation"
      );

      const body = encodeURIComponent(
        "Name: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Email: " + email + "\n" +
        "Interested In: " + interest + "\n\n" +
        "Message: " + message
      );

      const status = document.querySelector(".form-status");

      if (status) {
        status.textContent = "Opening your email application...";
      }

      window.location.href =
        "mailto:info@tecknofusion.co.in?subject=" +
        subject + "&body=" + body;
    });
  }

});

/* =================================
   AUTOMATIC PRODUCT IMAGE SLIDER
================================= */

const showcase = document.getElementById("showcaseSlider");

if (showcase) {

  const slides = Array.from(
    showcase.querySelectorAll(".showcase-slide")
  );

  const dots = Array.from(
    document.querySelectorAll(".showcase-dot")
  );

  const previousButton =
    document.getElementById("showcasePrev");

  const nextButton =
    document.getElementById("showcaseNext");

  let currentSlide = 0;
  let sliderTimer;

  function showSlide(index) {

    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === currentSlide);
    });

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === currentSlide);
    });

  }

  function startSlider() {
    clearInterval(sliderTimer);

    sliderTimer = setInterval(() => {
      showSlide(currentSlide + 1);
    }, 3500);
  }

  function resetSlider() {
    showSlide(currentSlide + 1);
    startSlider();
  }

  if (nextButton) {
    nextButton.addEventListener("click", resetSlider);
  }

  if (previousButton) {
    previousButton.addEventListener("click", () => {
      showSlide(currentSlide - 1);
      startSlider();
    });
  }

  dots.forEach((dot, index) => {
    dot.addEventListener("click", () => {
      showSlide(index);
      startSlider();
    });
  });

  showcase.addEventListener("mouseenter", () => {
    clearInterval(sliderTimer);
  });

  showcase.addEventListener("mouseleave", startSlider);

  showSlide(0);
  startSlider();

}