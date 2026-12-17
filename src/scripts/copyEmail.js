// Copies the address in a button's data-copy-email to the clipboard and
// confirms it in the nearby [data-copy-status] element.
export default function initCopyEmail() {
  document.querySelectorAll("[data-copy-email]").forEach((button) => {
    const email = button.dataset.copyEmail;
    const label = button.textContent.trim();
    const status = button.parentElement.querySelector("[data-copy-status]");
    let timer;

    button.addEventListener("click", async () => {
      try {
        await navigator.clipboard.writeText(email);
        button.textContent = "Copied!";
        if (status) status.textContent = `${email} copied to your clipboard`;
      } catch {
        // Clipboard blocked (old browser or no permission): select the address so it can be copied by hand.
        if (status) {
          status.textContent = email;
          getSelection().selectAllChildren(status);
        }
        return;
      }
      clearTimeout(timer);
      timer = setTimeout(() => {
        button.textContent = label;
        if (status) status.textContent = email;
      }, 2500);
    });
  });
}
