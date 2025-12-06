let noClickCount = 0;

noButton.addEventListener("click", () => {
    noClickCount++;

    if (noClickCount > 5) {
        alert("Hahahahahaha i click nana laging yes lang");
        return; // stops moving
    }

    // Grow Yes button
    yesSize += 0.4;
    yesButton.style.transform = `scale(${yesSize})`;

    // Move No button randomly
    const maxX = window.innerWidth - noButton.offsetWidth - 20;
    const maxY = window.innerHeight - noButton.offsetHeight - 20;

    const randomX = Math.random() * maxX;
    const randomY = Math.random() * maxY;

    noButton.style.position = "absolute";
    noButton.style.left = randomX + "px";
    noButton.style.top = randomY + "px";
});
