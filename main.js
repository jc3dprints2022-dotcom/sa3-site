const FORM_ENDPOINT_AJAX = "https://formsubmit.co/ajax/0265c92514068bbfddcb567c8c0e75a2";

(function () {
  const form = document.getElementById("signup");
  const status = document.getElementById("signup-status");
  if (!form || !status || !window.fetch || !window.FormData) return;
  const button = form.querySelector("button[type=submit]");

  form.addEventListener("submit", async function (e) {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }

    button.disabled = true;
    button.textContent = "Sending…";
    status.className = "status";
    status.textContent = "";

    try {
      const res = await fetch(FORM_ENDPOINT_AJAX, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: new FormData(form)
      });
      const data = await res.json().catch(function () { return {}; });
      if (res.ok && (data.success === true || data.success === "true")) {
        form.hidden = true;
        status.className = "status ok";
        status.textContent = "Thanks — I'll email you when the Steam page is up.";
        return;
      }
      throw new Error("bad response");
    } catch (err) {
      status.className = "status err";
      status.textContent = "Sorry, that didn't go through. Please try again in a bit, or email me at spaceagency3.sa3@gmail.com.";
      button.disabled = false;
      button.textContent = "Notify me";
    }
  });
})();
