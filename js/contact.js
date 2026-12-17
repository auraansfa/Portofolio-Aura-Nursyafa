/* =========================================================================
   contact.js: kirim form "Project & Automation Inquiry" ke backend (/api/inquiry)
   Dimuat SETELAH main.js dan i18n.js.
   ========================================================================= */
(function () {
  // Kalau halaman dibuka dari Live Server (port selain 3000), arahkan ke backend lokal.
  // Kalau sudah di-deploy dan frontend + backend satu domain, biarkan string kosong.
  var API_BASE = (function () {
    var isLocal =
      location.hostname === "localhost" || location.hostname === "127.0.0.1";
    if (isLocal && location.port !== "3000") return "http://localhost:3000";
    return "";
  })();

  var form = document.getElementById("inquiry-form");
  var feedback = document.getElementById("form-feedback");
  var feedbackText = document.getElementById("feedback-text");
  if (!form) return;

  var submitBtn = form.querySelector('button[type="submit"]');
  var submitLabel = submitBtn ? submitBtn.querySelector("span") : null;
  var defaultLabel = submitLabel ? submitLabel.textContent : "";

  // Elemen pesan error
  var errorBox = document.createElement("div");
  errorBox.className =
    "hidden p-4 rounded-xl bg-neo-pink border-3 border-neo-black shadow-neo-sm text-neo-black text-xs sm:text-sm font-extrabold";
  errorBox.setAttribute("role", "alert");
  form.insertBefore(errorBox, submitBtn);

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.classList.remove("hidden");
  }

  function hideError() {
    errorBox.classList.add("hidden");
    errorBox.textContent = "";
  }

  function setLoading(isLoading) {
    if (!submitBtn) return;
    submitBtn.disabled = isLoading;
    submitBtn.style.opacity = isLoading ? "0.7" : "";
    submitBtn.style.pointerEvents = isLoading ? "none" : "";
    if (submitLabel) {
      submitLabel.textContent = isLoading ? "Mengirim..." : defaultLabel;
    }
  }

  // Capture di document supaya jalan lebih dulu dan menggantikan handler submit lama di main.js
  document.addEventListener(
    "submit",
    async function (e) {
      if (e.target !== form) return;
      e.preventDefault();
      e.stopImmediatePropagation();

      hideError();

      var payload = {
        name: form.elements["name"].value,
        email: form.elements["email"].value,
        business: form.elements["business"].value,
        service: form.elements["service"].value,
        problem: form.elements["problem"].value,
      };

      setLoading(true);

      try {
        var res = await fetch(API_BASE + "/api/inquiry", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        var data = {};
        try {
          data = await res.json();
        } catch (_) {}

        if (!res.ok || !data.ok) {
          showError(
            data.error || "Gagal mengirim pesan. Coba lagi beberapa saat lagi.",
          );
          return;
        }

        if (feedbackText) {
          feedbackText.textContent =
            "Terima kasih, " +
            payload.name.trim() +
            "! Pesan kamu sudah masuk. Saya akan membalas ke " +
            payload.email.trim() +
            " dalam 1x24 jam kerja.";
        }
        form.classList.add("hidden");
        if (feedback) {
          feedback.classList.remove("hidden");
          feedback.scrollIntoView({ behavior: "smooth", block: "center" });
        }
      } catch (err) {
        showError(
          "Tidak bisa terhubung ke server. Periksa koneksi internet kamu lalu coba lagi.",
        );
      } finally {
        setLoading(false);
      }
    },
    true,
  );

  // Tombol "Kirim Inquiry Lainnya"
  window.resetInquiryForm = function () {
    form.reset();
    hideError();
    form.classList.remove("hidden");
    if (feedback) feedback.classList.add("hidden");
  };
})();
