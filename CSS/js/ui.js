const gallery =
document.getElementById("gallery");

const loading =
document.getElementById("loading");

const errorBox =
document.getElementById("error");

function showLoading() {
    loading.classList.remove("hidden");
}

function hideLoading() {
    loading.classList.add("hidden");
}

function showError(message) {
    errorBox.textContent = message;
}

function clearError() {
    errorBox.textContent = "";
}

function renderGallery(items) {

    gallery.innerHTML = "";

    items.forEach(item => {

        const data =
            item.data?.[0];

        const image =
            item.links?.[0]?.href;

        const mediaType =
            data?.media_type;

        let videoUrl = null;
        if (mediaType === "video" && item.href) {
            const match = item.href.match(/\/video\/([^/]+)\//);
            if (match) {
                const videoId = match[1];
                // Usar versão mobile/medium do vídeo para melhor compatibilidade
                videoUrl = `http://images-assets.nasa.gov/video/${videoId}/${videoId}~mobile.mp4`;
            }
        }

        const card =
        document.createElement("div");

        card.className = "card";

        if (mediaType === "video") {
            card.innerHTML = `
                <div style="position:relative; width:100%; height:220px; background:#0f172a;">
                    <img
                        src="${image}"
                        alt="${data.title}"
                        loading="lazy"
                        style="width:100%; height:100%; object-fit:cover;"
                    >
                    <div class="play-icon">▶</div>
                </div>
                <h3>
                    ${data.title}
                </h3>
                <p>
                    ${data.description?.slice(0,120) || ""}
                </p>
            `;
        } else {
            card.innerHTML = `
                <img
                    src="${image}"
                    alt="${data.title}"
                    loading="lazy"
                >

                <h3>
                    ${data.title}
                </h3>

                <p>
                    ${data.description?.slice(0,120) || ""}
                </p>
            `;
        }

        card.addEventListener(
            "click",
            () => openModal(videoUrl || image, mediaType)
        );

        gallery.appendChild(card);

    });

}

function openModal(media, mediaType = "image") {
    const modal = document.getElementById("modal");
    const modalImage = document.getElementById("modalImage");
    const modalVideo = document.getElementById("modalVideo");
    const closeModal = document.getElementById("closeModal");
    
    if (mediaType === "video") {
        modalImage.classList.add("hidden");
        modalVideo.classList.remove("hidden");
        modalVideo.src = media;
        modalVideo.play().catch(err => console.log("Autoplay blocked:", err));
    } else {
        modalVideo.classList.add("hidden");
        modalImage.classList.remove("hidden");
        modalImage.src = media;
    }
    
    modal.classList.remove("hidden");
    
    closeModal.addEventListener("click", () => {
        modal.classList.add("hidden");
        modalVideo.pause();
    });
    
    modal.addEventListener("click", (e) => {
        if (e.target === modal) {
            modal.classList.add("hidden");
            modalVideo.pause();
        }
    });
}