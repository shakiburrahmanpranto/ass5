document.getElementById("btn_donate").addEventListener("click", function () {
  alert("Donation Success");
  const donationMoney = document.getElementById("donation_amount").value;
  donationNumber = parseFloat(donationMoney);

  let balance = document.getElementById("donation_balance").innerText;
  balance = balance.replace(/[^0-9.-]+/g, "");
  balanceNumber = parseFloat(balance);

  const newBalance = balanceNumber + donationNumber;

  document.getElementById("donation_balance").innerText = newBalance + "BDT";
});

document.getElementById("btn_donate2").addEventListener("click", function () {
  alert("Donation Success");
  const donationMoney = document.getElementById("donation_amount2").value;
  donationNumber = parseFloat(donationMoney);

  let balance = document.getElementById("donation_balance2").innerText;
  balance = balance.replace(/[^0-9.-]+/g, "");
  balanceNumber = parseFloat(balance);

  const newBalance = balanceNumber + donationNumber;

  document.getElementById("donation_balance2").innerText = newBalance + "BDT";
});

document.getElementById("btn_donate3").addEventListener("click", function () {
  alert("Donation Success");
  const donationMoney = document.getElementById("donation_amount3").value;
  donationNumber = parseFloat(donationMoney);

  let balance = document.getElementById("donation_balance3").innerText;
  balance = balance.replace(/[^0-9.-]+/g, "");
  balanceNumber = parseFloat(balance);

  const newBalance = balanceNumber + donationNumber;

  document.getElementById("donation_balance3").innerText = newBalance + "BDT";
});
