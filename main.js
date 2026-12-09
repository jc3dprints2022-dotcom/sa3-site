const FORM_ENDPOINT_AJAX = "https://formsubmit.co/ajax/0265c92514068bbfddcb567c8c0e75a2";

(function () {
  const form = document.getElementById("signup");
  const status = document.getElementById("signup-status");
  if (!form || !status || !window.fetch || !window.FormData) return;
  const button = form.querySelector("button[type=submit]");

  function showThanks() {
    form.hidden = true;
    status.className = "status ok";
    status.textContent = "Got it. I'll email you when the Steam page is up.";
  }

  function showError() {
    form.hidden = false;
    status.className = "status err";
    status.textContent = "That didn't go through. Try again in a bit, or email me at spaceagency3.sa3@gmail.com.";
    button.disabled = false;
    button.textContent = "Notify me";
  }

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    button.disabled = true;
    const body = new FormData(form);
    // FormSubmit can take about 20 seconds to answer. Show thanks right away
    // and keep the request going if the visitor leaves the page.
    showThanks();

    try {
      const res = await fetch(FORM_ENDPOINT_AJAX, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: body,
        keepalive: true
      });
      const data = await res.json().catch(function () { return {}; });
      if (res.ok && (data.success === true || data.success === "true")) return;
      throw new Error("bad response");
    } catch (err) {
      showError();
    }
  });
})();
