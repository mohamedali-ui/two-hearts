/* ============================================================
   قلبين · أرقام الواتساب في مكان واحد
   غيّر الرقم هنا بس. كل أزرار الواتساب في الموقع بتقرأ من هنا.
   الرقم بصيغة دولية من غير + ومن غير مسافات: 20xxxxxxxxxx
   الأرقام الحالية توضيحية للنموذج.
   ============================================================ */
window.CLINIC_NUMBERS = {
  general: "201234567890",   /* رقم العيادة العام */
  heba:    "201234567890",   /* د. هبة مصطفى */
  noha:    "201234567890",   /* د. نهى عبد الرحمن */
  marwa:   "201234567890",   /* د. مروة إبراهيم */
  yasmin:  "201234567890"    /* د. ياسمين طارق */
};

window.CLINIC_DEFAULT_MSG = "أهلاً، عايزة أحجز ميعاد في عيادة قلبين.";

window.clinicWa = function (key, text) {
  var n = window.CLINIC_NUMBERS || {};
  var num = n[key] || n.general || "201234567890";
  var msg = text || window.CLINIC_DEFAULT_MSG;
  return "https://wa.me/" + num + "?text=" + encodeURIComponent(msg);
};

/* بيملا أي لينك عليه data-wa="heba" و data-wa-msg="نص الرسالة" */
(function () {
  function fill() {
    var links = document.querySelectorAll("[data-wa]");
    for (var i = 0; i < links.length; i++) {
      var a = links[i];
      a.setAttribute("href", window.clinicWa(a.getAttribute("data-wa"), a.getAttribute("data-wa-msg")));
    }
  }
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", fill);
  } else { fill(); }
})();
