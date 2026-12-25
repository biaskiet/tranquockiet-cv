/* ==========================================================================
   Tương tác nhẹ cho Portfolio CV — Trần Quốc Kiệt
   ========================================================================== */

(() => {
  // 1. Tự động bật ảnh khi avatar.jpg tồn tại, giữ fallback monogram "QK" nếu chưa có ảnh
  const avatarBoxes = document.querySelectorAll("[data-avatar-box]");
  avatarBoxes.forEach((box) => {
    const img = box.querySelector(".avatar-img");
    if (!img) return;

    const showPhoto = () => box.classList.add("has-photo");
    const hidePhoto = () => box.classList.remove("has-photo");

    img.addEventListener("load", showPhoto);
    img.addEventListener("error", hidePhoto);

    if (img.complete) {
      if (img.naturalWidth > 0) {
        showPhoto();
      } else {
        hidePhoto();
      }
    }
  });

  // 2. Accordion kinh nghiệm làm việc
  const accItems = document.querySelectorAll(".acc-item");
  accItems.forEach((item) => {
    const trigger = item.querySelector(".acc-trigger");
    if (!trigger) return;

    trigger.addEventListener("click", () => {
      const willOpen = !item.classList.contains("is-open");

      // Đóng các mục khác để bố cục luôn gọn gàng
      accItems.forEach((other) => {
        other.classList.remove("is-open");
        const otherBtn = other.querySelector(".acc-trigger");
        if (otherBtn) otherBtn.setAttribute("aria-expanded", "false");
      });

      if (willOpen) {
        item.classList.add("is-open");
        trigger.setAttribute("aria-expanded", "true");
      }
    });
  });

  // 3. Reveal animation khi cuộn trang
  const reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window) {
    const revealObserver = new IntersectionObserver(
      (entries, observer) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    reveals.forEach((el) => revealObserver.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add("is-visible"));
  }

  // 4. Scroll spy: đánh dấu icon menu tương ứng section đang xem
  const navLinks = Array.from(document.querySelectorAll(".nav-link[data-section]"));
  const sections = navLinks
    .map((link) => document.getElementById(link.dataset.section))
    .filter(Boolean);

  if (sections.length && "IntersectionObserver" in window) {
    const spyObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const id = entry.target.id;
          navLinks.forEach((link) => {
            link.classList.toggle("active", link.dataset.section === id);
          });
        });
      },
      {
        rootMargin: "-30% 0px -55% 0px",
        threshold: 0,
      }
    );
    sections.forEach((section) => spyObserver.observe(section));
  }

  // 5. Sao chép SĐT / Email nhanh với thông báo toast
  const toastEl = document.getElementById("toast");
  let toastTimer = null;

  const showToast = (message) => {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.classList.add("is-show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove("is-show");
    }, 2200);
  };

  const fallbackCopy = (text) => {
    const area = document.createElement("textarea");
    area.value = text;
    area.setAttribute("readonly", "");
    area.style.position = "fixed";
    area.style.opacity = "0";
    document.body.appendChild(area);
    area.select();
    let ok = false;
    try {
      ok = document.execCommand("copy");
    } catch {
      ok = false;
    }
    document.body.removeChild(area);
    return ok;
  };

  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy") || "";
      const label = btn.getAttribute("data-copy-label") || "Nội dung";
      let copied = false;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(value);
          copied = true;
        } catch {
          copied = fallbackCopy(value);
        }
      } else {
        copied = fallbackCopy(value);
      }

      showToast(copied ? `Đã sao chép ${label}` : `${label}: ${value}`);
    });
  });
})();
