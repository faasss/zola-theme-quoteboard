"use strict";
// Quote follow-up calculator: Day 2 / Day 5 / Day 9 dates + messages.
// Runs fully in the browser. No network requests, no cookies.
function parseQuoteDate(value) {
  if (!value || typeof value !== "string") return null;
  var m = value.trim().match(/^(\d{4})-(\d{2})-(\d{2})$/);
  if (!m) return null;
  var y = +m[1], mo = +m[2], d = +m[3];
  var dt = new Date(y, mo - 1, d);
  if (dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return dt;
}
function fmt(dt) {
  var p = function (n) { return String(n).padStart(2, "0"); };
  return dt.getFullYear() + "-" + p(dt.getMonth() + 1) + "-" + p(dt.getDate());
}
function addDays(dt, n) {
  return new Date(dt.getFullYear(), dt.getMonth(), dt.getDate() + n);
}
function planFollowUps(quoteDate, clientName, amount) {
  var base = parseQuoteDate(quoteDate);
  if (!base) return { error: "Please enter a valid quote date (YYYY-MM-DD)." };
  var name = (clientName || "").trim() || "there";
  var amt = (amount || "").trim();
  var amtPart = amt ? " (" + amt + ")" : "";
  var steps = [
    { day: 2, text: "Hi " + name + ", just checking the quote" + amtPart + " landed okay. Happy to adjust scope or timing if useful." },
    { day: 5, text: "Hi " + name + ", following up on the quote" + amtPart + ". I can hold a start slot this week if that helps." },
    { day: 9, text: "Hi " + name + ", closing the loop on the quote" + amtPart + ". If timing is off, tell me a better month and I will check back then." }
  ];
  return { steps: steps.map(function (s) {
    return { day: s.day, date: fmt(addDays(base, s.day)), message: s.text };
  }) };
}
if (typeof module !== "undefined" && module.exports) {
  module.exports = { parseQuoteDate: parseQuoteDate, planFollowUps: planFollowUps, fmt: fmt };
}
if (typeof document !== "undefined") {
  document.addEventListener("DOMContentLoaded", function () {
    var form = document.getElementById("quote-follow-up-form");
    if (!form) return;
    var out = document.getElementById("quote-follow-up-output");
    form.addEventListener("submit", function (ev) {
      ev.preventDefault();
      var r = planFollowUps(
        document.getElementById("qf-date").value,
        document.getElementById("qf-client").value,
        document.getElementById("qf-amount").value
      );
      if (r.error) { out.textContent = r.error; return; }
      out.innerHTML = "";
      r.steps.forEach(function (s) {
        var div = document.createElement("div");
        div.className = "qf-step";
        var head = document.createElement("strong");
        head.textContent = "Day " + s.day + " — " + s.date;
        var body = document.createElement("p");
        body.textContent = s.message;
        var btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = "Copy message";
        btn.addEventListener("click", function () {
          if (navigator.clipboard) navigator.clipboard.writeText(s.message);
          btn.textContent = "Copied";
          setTimeout(function () { btn.textContent = "Copy message"; }, 1500);
        });
        div.appendChild(head); div.appendChild(body); div.appendChild(btn);
        out.appendChild(div);
      });
    });
  });
}
