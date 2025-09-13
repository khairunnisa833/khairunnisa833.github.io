const kotak = document.querySelector(".navlist");
function tutup() {
  kotak.style.right = "-200px";
}
function buka() {
  kotak.style.right = "0";
}

// tutup
// document.addEventListener("click", function (e) {
//   const InsideMenu = e.target.classList.contains("kotak");
//   const OnToggle = e.target.classList.contains("bi-list");

//   if (!InsideMenu && !OnToggle) {
//     kotak.style.right = "-200px";
//   }
// });

// bulan

function bulann() {
  document.body.classList.toggle("bulanwarna");
}

document.addEventListener("click", function (e) {
  const kotaku = e.target.classList.contains("navlist");
  const menu = e.target.classList.contains("bi-list");

  if (!kotaku && !menu) {
    kotak.style.right = "-200px";
  }
});

const reviews = [
  {
    judul: "Raja Ampat",
    deskripsi: "Lorem ipsum dolor sit amet consectetur adipisicing elit. Molestiae recusandae aliquam voluptas ratione neque possimus sit, voluptatum quae quaerat ipsam?",
    foto: "gambar/wnt1.png",
    nama: "Wika",
    profesi: "Influencer",
  },
  {
    judul: "Borobudur",
    deskripsi: "Tempat bersejarah dengan arsitektur megah, memberikan pengalaman spiritual dan budaya yang luar biasa.",
    foto: "gambar/wnt2.png",
    nama: "Dian",
    profesi: "Traveler",
  },
  {
    judul: "Bali",
    deskripsi: "Surga tropis dengan pantai indah dan budaya yang kaya, menjadi tujuan favorit wisatawan mancanegara.",
    foto: "gambar/wnt3.png",
    nama: "Rina",
    profesi: "Content Creator",
  },
];

let index = 0;

const judul = document.getElementById("judul");
const deskripsi = document.getElementById("deskripsi");
const foto = document.getElementById("foto");
const nama = document.getElementById("nama");
const profesi = document.getElementById("profesi");

document.getElementById("next").addEventListener("click", () => {
  index = (index + 1) % reviews.length;
  tampilkanReview();
});

document.getElementById("prev").addEventListener("click", () => {
  index = (index - 1 + reviews.length) % reviews.length;
  tampilkanReview();
});

function tampilkanReview() {
  judul.textContent = reviews[index].judul;
  deskripsi.textContent = reviews[index].deskripsi;
  foto.src = reviews[index].foto;
  nama.textContent = reviews[index].nama;
  profesi.textContent = reviews[index].profesi;
}

// panah
const panah = document.querySelector(".panah-bawah");
// panah.addEventListener("click", function () {
//   window.scrollTo({
//     top: 0,
//     behavior: "smooth",
//   });
// });

panah.addEventListener("click", function () {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  });
});
