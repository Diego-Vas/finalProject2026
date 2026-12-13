// JS code for images in Villas section to be zoomed into

// This isn't on the webpage provided on D2L but I thought it would be a nice addition to entertain JS into the project 

document.addEventListener("DOMContentLoaded", () => {
    const villaImages = document.querySelectorAll(".villa-card img");

    
    const zoomOverlay = document.createElement("div");
    zoomOverlay.style.cssText = `
        position: fixed; inset: 0; background: rgba(35, 12, 32, 0.92);
        display: none; flex-direction: column; justify-content: center;
        align-items: center; z-index: 1000; cursor: zoom-out; padding: 20px;
    `;

   
    const zoomedImg = document.createElement("img");
    zoomedImg.style.cssText = `
        max-width: 90%; max-height: 75vh; border-radius: 8px;
        border: 2px solid #fdfaf5; box-shadow: 0 12px 35px rgba(0,0,0,0.5);
        transition: transform 0.25s ease;
    `;

    const zoomCaption = document.createElement("p");
    zoomCaption.style.cssText = `
        color: #fdfaf5; font-family: sans-serif; font-size: 1.1rem;
        margin-top: 16px; text-align: center;
    `;

    zoomOverlay.appendChild(zoomedImg);
    zoomOverlay.appendChild(zoomCaption);
    document.body.appendChild(zoomOverlay);

    villaImages.forEach(img => {
        img.style.cursor = "zoom-in";

        img.addEventListener("click", () => {
            const card = img.closest(".villa-card");
            const title = card.querySelector("h3").textContent.trim();
            const price = card.querySelector(".price").textContent.trim();

            zoomedImg.src = img.src;
            zoomedImg.alt = img.alt;
            zoomCaption.textContent = `${title} — ${price}`;
            zoomOverlay.style.display = "flex";
        });
    });

    zoomOverlay.addEventListener("click", () => {
        zoomOverlay.style.display = "none";
    });

    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape" && zoomOverlay.style.display === "flex") {
            zoomOverlay.style.display = "none";
        }
    });
});

