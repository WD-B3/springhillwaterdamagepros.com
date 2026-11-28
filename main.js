(function () {
  var nav = document.getElementById("mainnav");
  if (!nav) return;
  var toggle = nav.querySelector(".navtoggle");
  toggle.addEventListener("click", function () {
    var open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", open ? "true" : "false");
    toggle.textContent = open ? "Close" : "Menu";
  });
  var drops = nav.querySelectorAll(".has-drop > button.dt");
  Array.prototype.forEach.call(drops, function (b) {
    b.addEventListener("click", function () {
      var li = b.parentNode;
      var was = li.classList.contains("open");
      Array.prototype.forEach.call(nav.querySelectorAll(".has-drop"), function (x) { x.classList.remove("open"); });
      if (!was) li.classList.add("open");
    });
  });
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      nav.classList.remove("open");
      Array.prototype.forEach.call(nav.querySelectorAll(".has-drop"), function (x) { x.classList.remove("open"); });
    }
  });
})();
