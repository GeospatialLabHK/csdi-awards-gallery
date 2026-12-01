const projectCards = document.querySelectorAll(".showroom-projects figure.image-block");

function setProjectDetails(card, expanded) {
    card.classList.toggle("is-expanded", expanded);
    card.querySelector(".project-details-toggle").setAttribute("aria-expanded", expanded);
    card.querySelector(".project-details").hidden = !expanded;
}

projectCards.forEach((card, index) => {
    const caption = card.querySelector("figcaption");
    const heading = caption.querySelector("h2, h3");
    const details = document.createElement("div");
    details.className = "project-details";
    details.id = `project-details-${index + 1}`;

    const toggle = document.createElement("button");
    toggle.type = "button";
    toggle.className = "project-details-toggle";
    toggle.textContent = heading.textContent.trim();
    toggle.setAttribute("aria-controls", details.id);
    heading.remove();
    details.append(...caption.childNodes);
    caption.append(toggle, details);
    card.classList.add("has-details");
    setProjectDetails(card, false);

    let pinned = false;

    function toggleDetails() {
        pinned = !pinned;
        setProjectDetails(card, pinned);
    }

    toggle.addEventListener("click", toggleDetails);
    card.addEventListener("click", (event) => {
        if (!event.target.closest("figcaption")) toggleDetails();
    });

    card.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") setProjectDetails(card, true);
    });
    card.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse" && !pinned && !details.contains(document.activeElement)) {
            setProjectDetails(card, false);
        }
    });
});
