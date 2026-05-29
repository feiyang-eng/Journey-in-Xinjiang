const map = L.map("map").setView([38.4, 75.2], 7);

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  attribution: "&copy; OpenStreetMap contributors",
}).addTo(map);

const stops = [
  {
    day: "DAY 1 · 5月27日",
    title: "喀什市",
    lat: 39.4704,
    lng: 75.9898,
    text: "欢迎来到新疆。从喀什出发，开启帕米尔高原与南疆公路之旅。",
    images: ["assets/kashgar-1.jpg", "assets/kashgar-2.jpg"],
  },
  {
    day: "DAY 2 · 5月28日",
    title: "白沙湖",
    lat: 38.6500,
    lng: 74.9330,
    text: "碧水白沙如画，中巴友谊公路旁最震撼的一站。",
    images: ["assets/baisha-lake-1.jpg", "assets/baisha-lake-2.jpg"],
  },
  {
    day: "DAY 2 · 5月28日",
    title: "喀拉库勒湖",
    lat: 38.4356,
    lng: 75.0503,
    text: "慕士塔格峰脚下的高原圣湖，湖水倒映雪山。",
    images: ["assets/karakul-1.jpg", "assets/karakul-2.jpg"],
  },
  {
    day: "DAY 2 · 5月28日",
    title: "塔合曼湿地",
    lat: 37.877,
    lng: 75.229,
    text: "湿地、草原与落日交织，是塔县附近非常温柔的一站。",
    images: ["assets/tahman-1.jpg", "assets/tahman-2.jpg"],
  },
  {
    day: "DAY 3 · 5月29日",
    title: "红其拉甫国门",
    lat: 36.849,
    lng: 75.430,
    text: "海拔极高的边境地标，具有强烈的旅程仪式感。",
    images: ["assets/khunjerab-1.jpg"],
  },
  {
    day: "DAY 3 · 5月29日",
    title: "瓦罕走廊",
    lat: 37.0,
    lng: 74.85,
    text: "帕米尔高原深处的边境地带，一脚踏四国的地理想象。",
    images: ["assets/wakhan-1.jpg"],
  },
  {
    day: "DAY 3 · 5月29日",
    title: "盘龙古道",
    lat: 37.676,
    lng: 75.201,
    text: "今日走过了所有弯路，从此人生尽是坦途。",
    images: ["assets/panlong-1.jpg"],
  },
  {
    day: "DAY 3 · 5月29日",
    title: "班迪尔蓝湖",
    lat: 37.596,
    lng: 75.136,
    text: "闪耀在高原上的蓝宝石，湖水颜色极具冲击力。",
    images: ["assets/bandier-1.jpg"],
  },
  {
    day: "DAY 4 · 5月30日",
    title: "石头城与金草滩",
    lat: 37.772,
    lng: 75.229,
    text: "西域遗珠，古城遗址与高原草甸相连。",
    images: ["assets/stone-city-1.jpg"],
  },
  {
    day: "DAY 4 · 5月30日",
    title: "慕士塔格冰川公园",
    lat: 38.276,
    lng: 75.087,
    text: "高原秘境，近距离感受冰川、雪山与帕米尔地貌。",
    images: ["assets/muztagh-glacier-1.jpg"],
  },
  {
    day: "DAY 5 · 5月31日",
    title: "天山昆仑山交汇地貌",
    lat: 39.715,
    lng: 75.259,
    text: "两大山系在这里交汇，是非常震撼的自然地理景观。",
    images: ["assets/mountains-meet-1.jpg"],
  },
  {
    day: "DAY 5 · 5月31日",
    title: "西极村 / 西极石碑",
    lat: 39.453,
    lng: 73.977,
    text: "中国西端地标之一，也是这段旅程最有纪念意义的终点。",
    images: ["assets/west-point-1.jpg"],
  },
];

let currentImages = [];
let currentIndex = 0;

const modal = document.getElementById("modal");
const modalPhoto = document.getElementById("modalPhoto");
const modalTag = document.getElementById("modalTag");
const modalTitle = document.getElementById("modalTitle");
const modalText = document.getElementById("modalText");
const photoCounter = document.getElementById("photoCounter");

function updatePhoto() {
  modalPhoto.src = currentImages[currentIndex];
  photoCounter.textContent = `${currentIndex + 1} / ${currentImages.length}`;
}

function openModal(stop) {
  currentImages = stop.images;
  currentIndex = 0;

  modalTag.textContent = stop.day;
  modalTitle.textContent = stop.title;
  modalText.textContent = stop.text;

  updatePhoto();
  modal.classList.remove("hidden");
}

stops.forEach(stop => {
  L.marker([stop.lat, stop.lng])
    .addTo(map)
    .bindTooltip(stop.title)
    .on("click", () => openModal(stop));
});

document.getElementById("closeModal").onclick = () => {
  modal.classList.add("hidden");
};

document.getElementById("prevPhoto").onclick = () => {
  currentIndex = (currentIndex - 1 + currentImages.length) % currentImages.length;
  updatePhoto();
};

document.getElementById("nextPhoto").onclick = () => {
  currentIndex = (currentIndex + 1) % currentImages.length;
  updatePhoto();
}