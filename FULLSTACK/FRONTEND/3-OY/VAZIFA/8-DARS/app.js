const images = [
  "1.jpg",
  "2.jpg",
  "3.jpg",
  "4.jpg",
  "5.jpg",
  "6.jpg",
  "7.jpg",
  "8.jpg",
];

const gallery = document.getElementById("gallery");

const mainImage = document.getElementById("mainImage");

const imageTitle = document.getElementById("imageTitle");

// Rasmlarni HTML ichiga joylashtirish

images.forEach((image, index) => {
  const item = document.createElement("div");

  item.className = "gallery-item";

  item.dataset.index = index;

  item.innerHTML = `
    <img src="IMAGES/${image}" alt="${index + 1} rasm">
    <p class="image-name">${index + 1} rasm</p>
`;

  gallery.appendChild(item);
});

// Katta rasmni almashtirish

function changeImage(index) {
  mainImage.src = `IMAGES/${images[index]}`;

  document.querySelectorAll(".gallery-item").forEach((item) => {
    item.classList.remove("active");
  });

  document.querySelectorAll(".gallery-item")[index].classList.add("active");
}

// Rasm ustiga bosilganda almashtirish

document.querySelectorAll(".gallery-item").forEach((item) => {
  item.addEventListener("click", () => {
    const index = Number(item.dataset.index);

    changeImage(index);
  });
});

// Scroll orqali avtomatik almashtirish
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const index = Number(entry.target.dataset.index);

        changeImage(index);
      }
    });
  },
  {
    root: gallery,
    threshold: 0.7,
  },
);

document.querySelectorAll(".gallery-item").forEach((item) => {
  observer.observe(item);
});

// Har bir rasmni kuzatish

document.querySelectorAll(".gallery-item").forEach((item) => {
  observer.observe(item);
});

// Dastlabki rasm

changeImage(0);
