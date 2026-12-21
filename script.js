(function () {
  var button = document.getElementById("menuBtn");
  var nav = document.getElementById("siteNav");
  if (!button || !nav) { return; }

  function setOpen(open) {
    nav.classList.toggle("open", open);
    button.setAttribute("aria-expanded", open ? "true" : "false");
  }

  button.addEventListener("click", function () {
    setOpen(button.getAttribute("aria-expanded") !== "true");
  });

  nav.addEventListener("click", function (event) {
    if (event.target.closest("a")) { setOpen(false); }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && button.getAttribute("aria-expanded") === "true") {
      setOpen(false);
      button.focus();
    }
  });

  // Collapse the mobile menu only after its controls are initialized.
  // If JavaScript is unavailable, the navigation links stay visible.
  document.documentElement.classList.add("nav-enhanced");
})();
