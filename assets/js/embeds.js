function loadEmbed(buttonId, wrapId, src, title) {
  var button = document.getElementById(buttonId);
  if (!button) return;
  button.addEventListener("click", function () {
    var wrap = document.getElementById(wrapId);
    var iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.title = title;
    iframe.loading = "lazy";
    wrap.innerHTML = "";
    wrap.appendChild(iframe);
  });
}

// Öffnet ein Ziel (z. B. WhatsApp) direkt bei Klick in einem neuen Tab, statt
// erst einen Link einzublenden. Die Zieladresse wird auch hier erst hier zur
// Klickzeit zusammengesetzt, damit sie nicht im statischen HTML steht.
function openDirect(buttonId, href) {
  var button = document.getElementById(buttonId);
  if (!button) return;
  button.addEventListener("click", function () {
    window.open(href, "_blank", "noopener");
  });
}

// Baut einen Link (z. B. WhatsApp) erst nach Klick zusammen, damit die Zieladresse
// nicht schon beim Laden der Seite im statischen HTML steht (Schutz vor einfachem
// automatisiertem Abgreifen, z. B. Telefonnummern-Scraper).
function revealLink(buttonId, wrapId, href, label, className) {
  var button = document.getElementById(buttonId);
  if (!button) return;
  button.addEventListener("click", function () {
    var wrap = document.getElementById(wrapId);
    var link = document.createElement("a");
    link.href = href;
    link.className = className || "link-cta";
    link.target = "_blank";
    link.rel = "noopener";
    link.textContent = label;
    wrap.innerHTML = "";
    wrap.appendChild(link);
  });
}

// Öffnet ein Formular (z. B. die Warteliste) in einem Popup. Das iframe wird erst
// beim ersten Klick erzeugt, damit vorher keine Verbindung zum Anbieter entsteht.
// Ohne JavaScript öffnet der Link das Formular wie gewohnt in einem neuen Tab.
function initFormDialog(dialogId, src, title) {
  var dialog = document.getElementById(dialogId);
  if (!dialog || typeof dialog.showModal !== "function") return;
  var frameWrap = dialog.querySelector(".form-dialog-frame");
  var triggers = document.querySelectorAll('[data-dialog="' + dialogId + '"]');
  Array.prototype.forEach.call(triggers, function (trigger) {
    trigger.addEventListener("click", function (event) {
      event.preventDefault();
      if (!frameWrap.querySelector("iframe")) {
        var iframe = document.createElement("iframe");
        iframe.src = src;
        iframe.title = title;
        frameWrap.appendChild(iframe);
      }
      dialog.showModal();
    });
  });
  // Schließen per ×-Button oder Klick auf den abgedunkelten Hintergrund (Esc geht automatisch)
  dialog.addEventListener("click", function (event) {
    if (event.target === dialog || event.target.closest(".form-dialog-close")) {
      dialog.close();
    }
  });
}
