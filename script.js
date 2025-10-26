function showSection(id) {
  document.querySelectorAll("article").forEach(a => a.classList.remove("active"));
  document.getElementById(id).classList.add("active");
}
