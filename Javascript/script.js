const sellers = {
  Pune: ["Rahul Patil - +91 9876543210", "Sneha Deshmukh - +91 9123456780"],
  Nagpur: ["Vijay Shinde - +91 9988776655", "Anita Joshi - +91 9090909090"],
  Nashik: ["Sunil Pawar - +91 9876501234", "Priya Kale - +91 8765432109"],
  Solapur: ["Nikhil Rane - +91 9123456709", "Komal More - +91 9812345670"],
  Kolhapur: ["Ajay Jadhav - +91 9823123456", "Swati Shinde - +91 9988771234"],
  Satara: ["Ramesh Mane - +91 9023456789"],
  Latur: ["Vinod Bhosale - +91 9977554433"],
  Jalgaon: ["Kavita Chavan - +91 9911223344"],
  Wardha: ["Deepak Patil - +91 9000011111"],
  Amravati: ["Yogesh Kulkarni - +91 9876512345"]
};

const modal = document.getElementById("sellerModal");
const closeModal = document.querySelector(".close");
const sellerList = document.getElementById("sellerList");

document.querySelectorAll(".contact-btn").forEach(button => {
  button.addEventListener("click", (e) => {
    const location = e.target.closest(".fertilizer-card").dataset.location;
    const list = sellers[location] || ["No sellers available"];
    sellerList.innerHTML = list.map(s => `<p>👨‍🌾 ${s}</p>`).join("");
    modal.style.display = "flex";
  });
});

closeModal.onclick = () => modal.style.display = "none";

window.onclick = (e) => {
  if (e.target === modal) modal.style.display = "none";
};
