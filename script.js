// animação
window.addEventListener("load", () => {
  document.querySelectorAll(".fade").forEach((el, i) => {
    setTimeout(() => {
      el.classList.add("show");
    }, i * 200);
  });

  animarContadores();
});

// contador
function animarContadores() {
  const counters = document.querySelectorAll(".counter");

  counters.forEach((counter) => {
    const target = +counter.getAttribute("data-target");
    let count = 0;

    const update = () => {
      const inc = target / 50;

      if (count < target) {
        count += inc;
        counter.innerText = Math.floor(count);
        setTimeout(update, 30);
      } else {
        counter.innerText = target;
      }
    };

    update();
  });
}
