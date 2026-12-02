const projectCardSelector = ".showroom-projects figure.image-block";
const projectCards = document.querySelectorAll(projectCardSelector);
const pinnedProjectDetails = new WeakSet();

function setProjectDetails(card, expanded) {
    if (!expanded) pinnedProjectDetails.delete(card);
    card.classList.toggle("is-expanded", expanded);
    card.querySelector(".project-details-toggle").setAttribute("aria-expanded", expanded);
    card.querySelector(".project-details").hidden = !expanded;
}

function pinProjectDetails(card) {
    pinnedProjectDetails.add(card);
    setProjectDetails(card, true);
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

    toggle.addEventListener("click", () => {
        if (pinnedProjectDetails.has(card)) setProjectDetails(card, false);
        else pinProjectDetails(card);
    });

    card.addEventListener("pointerenter", (event) => {
        if (event.pointerType === "mouse") setProjectDetails(card, true);
    });
    card.addEventListener("pointerleave", (event) => {
        if (event.pointerType === "mouse" && !pinnedProjectDetails.has(card) && !details.contains(document.activeElement)) {
            setProjectDetails(card, false);
        }
    });
});

document.addEventListener("click", ({ target }) => {
    if (!(target instanceof Element) || target.closest("button, a[href], #iframe-container, #video-container")) return;

    const clickedCard = target.closest(projectCardSelector);
    const wasExpanded = clickedCard?.classList.contains("is-expanded");

    document.querySelectorAll(`${projectCardSelector}.is-expanded`).forEach((card) => {
        setProjectDetails(card, false);
    });

    if (clickedCard && !wasExpanded) pinProjectDetails(clickedCard);
});
