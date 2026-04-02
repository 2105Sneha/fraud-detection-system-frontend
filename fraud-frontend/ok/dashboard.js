console.log("Dashboard JS Loaded");

let chart;

function loadTransactions(){

fetch("http://localhost:8086/api/transactions")

.then(response => response.json())

.then(data => {

let table = document.getElementById("transactionTable");
table.innerHTML="";

let fraud = 0;
let normal = 0;

data.forEach(t => {

let row = table.insertRow();

row.insertCell(0).innerText = t.userName;
row.insertCell(1).innerText = t.amount;
row.insertCell(2).innerText = t.location;
row.insertCell(3).innerText = t.status;

if(t.status && t.status.toLowerCase().includes("fraud")){
fraud++;
row.style.backgroundColor="#ffcccc";
}else{
normal++;
}

});

document.getElementById("total").innerText=data.length;
document.getElementById("fraud").innerText=fraud;
document.getElementById("normal").innerText=normal;

updateChart(fraud,normal);

})

.catch(error => console.log(error));

}

function updateChart(fraud,normal){

let ctx=document.getElementById("fraudChart").getContext("2d");

if(chart){
chart.destroy();
}

chart=new Chart(ctx,{
type:"pie",
data:{
labels:["Fraud Transactions","Normal Transactions"],
datasets:[{
data:[fraud,normal],
backgroundColor:["#e74c3c","#2ecc71"]
}]
}
});

}

loadTransactions();

setInterval(loadTransactions,3000);