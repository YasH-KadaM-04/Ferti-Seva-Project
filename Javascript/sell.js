

// This file handles fertilizer form submissions
document.getElementById("sellForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const fertilizer = document.getElementById("fertilizer").value;
  const type = document.getElementById("fertilizerType").value;
  const price = document.getElementById("price").value;
  const quantity = document.getElementById("quantity").value;
  const location = document.getElementById("location").value;
  const phone = document.getElementById("phone").value;

  const fertilizerData = {
    fertilizer,
    type,
    price,
    quantity,
    location,
    phone
  };

  // Load previous listings
  const existing = JSON.parse(localStorage.getItem("fertilizers")) || [];

  // Add new listing
  existing.push(fertilizerData);

  // Save updated list
  localStorage.setItem("fertilizers", JSON.stringify(existing));

  alert("✅ Fertilizer listing added successfully!");
  document.getElementById("sellForm").reset();
});
