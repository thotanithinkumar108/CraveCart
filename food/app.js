let total = Number(localStorage.getItem("total")) || 0;

function addToCart(price) {
  total += price;
  localStorage.setItem("total", total);
  alert("Added to cart");
}

document.addEventListener("DOMContentLoaded", () => {
  const totalEl = document.getElementById("total");
  const reward = document.getElementById("reward");
  const rewardMsg = document.getElementById("reward-msg");

  if (totalEl) totalEl.innerText = total;

  if (reward) {
    reward.innerText =
      total >= 1000
        ? "🎉 Free Plant Unlocked 🌱"
        : `₹${1000 - total} more to get a plant`;
  }

  if (rewardMsg && total >= 1000) {
    rewardMsg.innerText = "🌿 Congratulations! A plant will be delivered.";
  }
});