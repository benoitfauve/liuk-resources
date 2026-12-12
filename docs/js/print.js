// Print buttons: data-print="all" prints the page, data-print="<id>" prints one sheet.
document.addEventListener("click", (e) => {
  const b = e.target.closest("button[data-print]");
  if (!b) return;
  const id = b.dataset.print;
  document.querySelectorAll(".sheet.only").forEach((s) => s.classList.remove("only"));
  if (id === "all") {
    delete document.body.dataset.only;
  } else {
    document.getElementById(id).classList.add("only");
    document.body.dataset.only = id;
  }
  window.print();
});
window.addEventListener("afterprint", () => delete document.body.dataset.only);
