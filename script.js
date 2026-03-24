// Typing Effect
const text = ["Web Developer", "AI Builder", "Problem Solver"];
let i = 0, j = 0, current = "", deleting = false;

function type() {
  current = text[i];
  document.querySelector(".typing").textContent = current.substring(0, j);

  if (!deleting && j < current.length) j++;
  else if (deleting && j > 0) j--;
  else {
    deleting = !deleting;
    if (!deleting) i = (i + 1) % text.length;
  }

  setTimeout(type, deleting ? 50 : 100);
}
type();

// Scroll Animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
    }
  });
});

document.querySelectorAll(".hidden").forEach(el => observer.observe(el));
