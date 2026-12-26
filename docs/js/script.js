document.addEventListener("DOMContentLoaded", function () {
  // Mobile menu toggle
  var menuToggle = document.getElementById("menuToggle");
  var mobileMenu = document.getElementById("mobileMenu");

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener("click", function () {
      var isOpen = mobileMenu.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
    });
  }

  // Print / Save PDF buttons
  var printButtons = document.querySelectorAll("[data-print]");
  printButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      window.print();
    });
  });

  // Contact form handling (honest mailto launch + copy to clipboard)
  var contactForm = document.getElementById("contactForm");
  var feedback = document.getElementById("formFeedback");
  var copyBtn = document.getElementById("copyMessageBtn");

  function showFeedback(text, isError) {
    if (!feedback) return;
    feedback.textContent = text;
    feedback.className = isError ? "form-feedback error" : "form-feedback";
  }

  if (contactForm) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();

      var nameEl = document.getElementById("contactName");
      var emailEl = document.getElementById("contactEmail");
      var msgEl = document.getElementById("contactMessage");

      var name = nameEl ? nameEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";
      var message = msgEl ? msgEl.value.trim() : "";

      if (!name || !email || !message) {
        showFeedback("Please fill in your name, email, and message.", true);
        return;
      }

      var recipient = contactForm.getAttribute("data-recipient") || "";
      var subject = encodeURIComponent("Portfolio inquiry from " + name);
      var body = encodeURIComponent(message + "\n\n— " + name + " (" + email + ")");

      if (recipient) {
        window.location.href = "mailto:" + recipient + "?subject=" + subject + "&body=" + body;
        showFeedback("Opening your email app to send this message to Kavana Panchayya Basapur.", false);
      } else {
        showFeedback("No recipient email configured. Use Copy Message below.", true);
      }
    });
  }

  if (copyBtn) {
    copyBtn.addEventListener("click", function () {
      var nameEl = document.getElementById("contactName");
      var emailEl = document.getElementById("contactEmail");
      var msgEl = document.getElementById("contactMessage");

      var name = nameEl ? nameEl.value.trim() : "";
      var email = emailEl ? emailEl.value.trim() : "";
      var message = msgEl ? msgEl.value.trim() : "";

      if (!name && !email && !message) {
        showFeedback("Write a message first before copying.", true);
        return;
      }

      var combined =
        "From: " + (name || "Visitor") + " (" + (email || "no email") + ")\n\n" + message;

      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard
          .writeText(combined)
          .then(function () {
            showFeedback("Message copied to clipboard.", false);
          })
          .catch(function () {
            showFeedback("Could not copy automatically. Please copy the text manually.", true);
          });
      } else {
        showFeedback("Clipboard access is unavailable. Please copy the text manually.", true);
      }
    });
  }
});
