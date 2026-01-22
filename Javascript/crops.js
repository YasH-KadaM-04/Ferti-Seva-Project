const cropData = {
  Wheat: "🌾 Wheat is a Rabi crop. Sowing: Oct–Dec | Harvesting: Mar–Apr. Requires cool climate and well-drained loamy soil. Major states: Punjab, Haryana, UP, MP.",
  Rice: "🍚 Rice is a Kharif crop. Sowing: June–July | Harvesting: Nov–Dec. Requires high temperature and heavy rainfall. Major states: West Bengal, UP, Bihar, Punjab.",
  Sugarcane: "🍬 Sugarcane is a tropical crop grown year-round. Sowing: Feb–Apr | Harvesting: Oct–Mar. Requires high rainfall and fertile soil.",
  Cotton: "🧵 Cotton is a Kharif crop. Sowing: April–May | Harvesting: Oct–Jan. Needs high temperature and black soil.",
  Soybean: "🌿 Soybean is a Kharif crop. Sowing: June | Harvesting: Oct. Requires moderate rainfall and warm weather.",
  Maize: "🌽 Maize can be grown in all seasons. Sowing: Jun–Jul | Harvesting: Oct–Nov. Grows best in alluvial soil.",
  Pulses: "🥬 Pulses (Gram, Tur, etc.) improve soil fertility. Sowing: Oct–Nov | Harvesting: Mar–Apr. Grows well in loamy soil.",
  Groundnut: "🥜 Groundnut is a Kharif crop. Sowing: Jun–Jul | Harvesting: Oct–Nov. Requires sandy loam soil and moderate rainfall."
};

const modal = document.getElementById("cropModal");
const cropTitle = document.getElementById("cropTitle");
const cropDetails = document.getElementById("cropDetails");
const closeModal = document.querySelector(".close");

document.querySelectorAll(".crop-card").forEach(card => {
  card.addEventListener("click", () => {
    const cropName = card.dataset.crop;
    cropTitle.textContent = cropName;
    cropDetails.textContent = cropData[cropName];
    modal.style.display = "flex";
  });
});

closeModal.onclick = () => modal.style.display = "none";
window.onclick = e => { if (e.target === modal) modal.style.display = "none"; };
