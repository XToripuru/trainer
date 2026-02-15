const pages = document.querySelector("#pages");

for (let i = 0; i < pages.children.length; i++) {
    let a = pages.children[i];
    let b = pages.children[(i + 1) % pages.children.length];
    a.addEventListener("touchstart", (e) => {
        const fingers = e.touches.length;
        if (fingers == 1) {
            a.classList.remove("active");
            b.classList.add("active");
        }
    });
}