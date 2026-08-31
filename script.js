/* =====================================
   PHOTO GALLERY
===================================== */

const photoGallery = document.getElementById("photoGallery");

let currentPhoto = 0;

const photos = [];


/* Create 146 photo paths */

for (let i = 1; i <= 146; i++) {

    photos.push(`photos/s1 (${i}).jpg`);

}


/* Create photo cards */

photos.forEach((photo, index) => {

    const card = document.createElement("div");

    card.className = "photo-card";

    card.innerHTML = `
        <img
            src="${photo}"
            loading="lazy"
            alt="Hostel Memory ${index + 1}"
        >
    `;

    card.addEventListener("click", () => {

        openLightbox(index);

    });

    photoGallery.appendChild(card);

});


/* =====================================
   VIDEO GALLERY
===================================== */

const videoGallery =
    document.getElementById("videoGallery");


/*
   Change this number if you have
   a different number of videos.
*/

const videos = [];


/* Your videos */

for (let i = 2; i <= 22; i++) {

    videos.push(`videos/v${i}.mp4`);

}


/* Create video cards */

videos.forEach((video, index) => {

    const card = document.createElement("div");

    card.className = "video-card";

    card.innerHTML = `
        <video controls preload="metadata">
            <source src="${video}" type="video/mp4">
            Your browser does not support video.
        </video>
    `;

    videoGallery.appendChild(card);

});


/* =====================================
   LIGHTBOX
===================================== */

const lightbox =
    document.getElementById("lightbox");

const lightboxImage =
    document.getElementById("lightboxImage");


function openLightbox(index) {

    currentPhoto = index;

    lightboxImage.src = photos[currentPhoto];

    lightbox.classList.add("active");

}


function closeLightbox() {

    lightbox.classList.remove("active");

}


function nextPhoto() {

    currentPhoto++;

    if (currentPhoto >= photos.length) {

        currentPhoto = 0;

    }

    lightboxImage.src = photos[currentPhoto];

}


function previousPhoto() {

    currentPhoto--;

    if (currentPhoto < 0) {

        currentPhoto = photos.length - 1;

    }

    lightboxImage.src = photos[currentPhoto];

}


/* =====================================
   KEYBOARD CONTROLS
===================================== */

document.addEventListener("keydown", (event) => {

    if (!lightbox.classList.contains("active")) {
        return;
    }

    if (event.key === "Escape") {

        closeLightbox();

    }

    if (event.key === "ArrowRight") {

        nextPhoto();

    }

    if (event.key === "ArrowLeft") {

        previousPhoto();

    }

});


/* =====================================
   SCROLL BUTTON
===================================== */

function scrollToMemories() {

    document
        .getElementById("memories")
        .scrollIntoView({
            behavior: "smooth"
        });

}