/*
  Cấu hình URL Google Form tại đây.
  Dán link form của bạn (link share), ví dụ:
  https://docs.google.com/forms/d/e/XXXXXXXXXXXX/viewform
*/
const GOOGLE_FORM_URL =
  "https://forms.gle/Pf65wS9ZiATWYyzR6";

function openRegister() {
  // Open in new tab for best UX
  window.open(GOOGLE_FORM_URL, "_blank", "noopener,noreferrer");
}

function $(id) {
  return document.getElementById(id);
}

function wireRegisterButtons() {
  const ids = [
    "openRegister",
    "openRegister2",
    "openRegister3",
    "openRegister4",
    "openRegister5",
    "openRegister6",
    "openRegisterFromModal",
  ];

  ids.forEach((id) => {
    const el = $(id);
    if (el) el.addEventListener("click", openRegister);
  });
}

function wireModal() {
  const modal = $("requirementsModal");
  const openBtn = $("openRequirements");
  const closeBtn = $("closeModal");
  const closeBtn2 = $("closeModal2");

  if (!modal) return;

  function open() {
    if (typeof modal.showModal === "function") modal.showModal();
  }

  function close() {
    modal.close();
  }

  if (openBtn) openBtn.addEventListener("click", open);
  if (closeBtn) closeBtn.addEventListener("click", close);
  if (closeBtn2) closeBtn2.addEventListener("click", close);

  // Click outside to close
  modal.addEventListener("click", (e) => {
    const rect = modal.getBoundingClientRect();
    const inside =
      e.clientX >= rect.left &&
      e.clientX <= rect.right &&
      e.clientY >= rect.top &&
      e.clientY <= rect.bottom;

    // For <dialog>, click events bubble from inside. This heuristic closes only when clicking the backdrop.
    if (!inside) modal.close();
  });
}

async function copyHotline() {
  const text = $("hotlineText")?.textContent?.trim();
  if (!text) return;

  try {
    await navigator.clipboard.writeText(text);
    const btn = $("copyHotline");
    if (btn) {
      const prev = btn.innerHTML;
      btn.innerHTML = `Đã sao chép: <span class="mono">${text}</span>`;
      setTimeout(() => {
        btn.innerHTML = prev;
      }, 1600);
    }
  } catch {
    // ignore if clipboard not allowed
  }
}

function wireHotlineCopy() {
  const btn = $("copyHotline");
  if (btn) btn.addEventListener("click", copyHotline);
}

function setYear() {
  const y = $("year");
  if (y) y.textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", () => {
  setYear();
  wireRegisterButtons();
  wireModal();
  wireHotlineCopy();
});
