let muted = false;
function sendOrder(e) {
  e.preventDefault();
  const wa = "201098310050";
  const name = document.getElementById("clientName").value.trim() || "عميل";
  const plan = document.getElementById("plan").value;
  const notes = document.getElementById("notes").value.trim() || "بدون ملاحظات";
  const msg = "طلب صفحة هبوط - " + name + " | الباقة: " + plan + " | ملاحظات: " + notes;
  window.open("https://wa.me/" + wa + "?text=" + encodeURIComponent(msg), "_blank");
}
function toggleMute() {
  muted = !muted;
  const b = document.getElementById("muteBtn");
  if (b) b.textContent = muted ? "الصوت: مغلق" : "الصوت: شغال";
}
function sharePage() {
  if (navigator.share) navigator.share({ title: document.title, url: location.href });
  else navigator.clipboard?.writeText(location.href);
}
