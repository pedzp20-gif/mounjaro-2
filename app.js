
import { db, ref, set, onValue } from "./firebase.js";

const seedData = [{"Mounjaro Pricing Overview": "", "Unnamed: 1": "", "Unnamed: 2": "", "Unnamed: 3": "", "Unnamed: 4": "", "Unnamed: 5": "", "Unnamed: 6": "", "Unnamed: 7": "", "Unnamed: 8": "", "Unnamed: 9": "", "Unnamed: 10": "", "Unnamed: 11": "", "Unnamed: 12": ""}, {"Mounjaro Pricing Overview": "Product", "Unnamed: 1": "List Price (£)", "Unnamed: 2": "Discount Price (£)", "Unnamed: 3": "Input Price (£)", "Unnamed: 4": "Final Invoice Price (£)", "Unnamed: 5": "Total Profit (£)", "Unnamed: 6": "Healistic Share (£)", "Unnamed: 7": "Pharmacy Share (£)", "Unnamed: 8": "Actual Pharmacy Profit (£)", "Unnamed: 9": "Total payed to pharmacy ", "Unnamed: 10": "completed", "Unnamed: 11": "Payment total", "Unnamed: 12": "profit"}, {"Mounjaro Pricing Overview": "Mounjaro KwikPen 2.5mg", "Unnamed: 1": 133, "Unnamed: 2": 119.7, "Unnamed: 3": 193.64, "Unnamed: 4": 213.004, "Unnamed: 5": 80, "Unnamed: 6": 40, "Unnamed: 7": 40, "Unnamed: 8": 53.3, "Unnamed: 9": 173, "Unnamed: 10": 0, "Unnamed: 11": 0, "Unnamed: 12": 0}, {"Mounjaro Pricing Overview": "Mounjaro KwikPen 5mg", "Unnamed: 1": 180, "Unnamed: 2": 135, "Unnamed: 3": 236.36, "Unnamed: 4": 259.996, "Unnamed: 5": 80, "Unnamed: 6": 40, "Unnamed: 7": 40, "Unnamed: 8": 85, "Unnamed: 9": 220, "Unnamed: 10": 0, "Unnamed: 11": 0, "Unnamed: 12": 0}, {"Mounjaro Pricing Overview": "Mounjaro KwikPen 7.5mg", "Unnamed: 1": 255, "Unnamed: 2": 186.15, "Unnamed: 3": 304.55, "Unnamed: 4": 335.005, "Unnamed: 5": 80, "Unnamed: 6": 40, "Unnamed: 7": 40, "Unnamed: 8": 108.85, "Unnamed: 9": 295, "Unnamed: 10": 0, "Unnamed: 11": 0, "Unnamed: 12": 0}, {"Mounjaro Pricing Overview": "Mounjaro KwikPen 10mg", "Unnamed: 1": 255, "Unnamed: 2": 210.45, "Unnamed: 3": 304.55, "Unnamed: 4": 335.005, "Unnamed: 5": 80, "Unnamed: 6": 40, "Unnamed: 7": 40, "Unnamed: 8": 84.55, "Unnamed: 9": 295, "Unnamed: 10": 0, "Unnamed: 11": 0, "Unnamed: 12": 0}, {"Mounjaro Pricing Overview": "Mounjaro KwikPen 12.5mg", "Unnamed: 1": 330, "Unnamed: 2": 227.7, "Unnamed: 3": 354.55, "Unnamed: 4": 390.005, "Unnamed: 5": 60, "Unnamed: 6": 30, "Unnamed: 7": 30, "Unnamed: 8": 132.3, "Unnamed: 9": 360, "Unnamed: 10": 0, "Unnamed: 11": 0, "Unnamed: 12": 0}, {"Mounjaro Pricing Overview": "Mounjaro KwikPen 15mg", "Unnamed: 1": 330, "Unnamed: 2": 247.5, "Unnamed: 3": 354.55, "Unnamed: 4": 390.005, "Unnamed: 5": 60, "Unnamed: 6": 30, "Unnamed: 7": 30, "Unnamed: 8": 112.5, "Unnamed: 9": 360, "Unnamed: 10": 0, "Unnamed: 11": 0, "Unnamed: 12": 0}, {"Mounjaro Pricing Overview": "", "Unnamed: 1": "", "Unnamed: 2": "", "Unnamed: 3": "", "Unnamed: 4": "", "Unnamed: 5": "", "Unnamed: 6": "", "Unnamed: 7": "", "Unnamed: 8": "", "Unnamed: 9": "", "Unnamed: 10": "", "Unnamed: 11": 0, "Unnamed: 12": 0}];

const tableBody = document.getElementById("tableBody");

function createRow(item) {

const row = document.createElement("tr");

row.innerHTML = `
<td>${item["Product"] || ""}</td>
<td><input value="${item["List Price"] || ""}" class="list"></td>
<td><input value="${item["Discount Price"] || ""}" class="discount"></td>
<td><input value="${item["Input Price"] || ""}" class="inputPrice"></td>
<td class="final"></td>
<td><input value="${item["Total Profit"] || ""}" class="totalProfit"></td>
<td><input value="${item["Healistic Share"] || ""}" class="healistic"></td>
<td><input value="${item["Pharmacy Share"] || ""}" class="pharmacy"></td>
<td class="pharmacyProfit"></td>
`;

tableBody.appendChild(row);
}

function calculate() {

document.querySelectorAll("#pricingTable tbody tr").forEach(row => {

const input = parseFloat(row.querySelector(".inputPrice")?.value || 0);
const totalProfit = parseFloat(row.querySelector(".totalProfit")?.value || 0);
const healistic = parseFloat(row.querySelector(".healistic")?.value || 0);

const final = input * 1.1;
const pharmacyProfit = totalProfit - healistic;

row.querySelector(".final").textContent = isNaN(final) ? "" : final.toFixed(2);
row.querySelector(".pharmacyProfit").textContent = isNaN(pharmacyProfit) ? "" : pharmacyProfit.toFixed(2);

});
}

window.saveData = function () {

const rows = document.querySelectorAll("#pricingTable tbody tr");

let data = [];

rows.forEach(row => {
const inputs = row.querySelectorAll("input");

data.push({
product: row.cells[0].innerText,
list: inputs[0].value,
discount: inputs[1].value,
input: inputs[2].value,
totalProfit: inputs[3].value,
healistic: inputs[4].value,
pharmacy: inputs[5].value
});
});

set(ref(db, "pricing"), data);
alert("Saved to cloud");
}

function loadData() {

onValue(ref(db, "pricing"), snapshot => {

tableBody.innerHTML = "";

const data = snapshot.val();

if(data){
data.forEach(item => createRow(item));
} else {
seedData.forEach(item => createRow(item));
}

calculate();
});
}

loadData();

document.addEventListener("input", calculate);
