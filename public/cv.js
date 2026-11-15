const button = document.getElementById("print-cv");
button.hidden = false;
button.addEventListener("click", () => window.print());
