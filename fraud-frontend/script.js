// Wait for form submit
document.getElementById("transactionForm").addEventListener("submit", function(e) {
    e.preventDefault(); // prevent default form submit

    // Get input values
    const userName = document.getElementById("userName").value.trim();
    const amount = parseFloat(document.getElementById("amount").value);
    const location = document.getElementById("location").value.trim();

    // Prepare data to send
    const data = { userName, amount, location };

    // Call Spring Boot backend
    fetch("http://localhost:8086/api/transaction", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
    })
    .then(response => response.text())
    .then(result => {
        const resultDiv = document.getElementById("result");
        resultDiv.textContent = result;

        // Color code: red = fraud, green = approved
        if(result.toLowerCase().includes("fraud")) {
            resultDiv.style.color = "red";
        } else {
            resultDiv.style.color = "green";
        }
    })
    .catch(error => {
        console.error("Error:", error);
        const resultDiv = document.getElementById("result");
        resultDiv.textContent = "Error connecting to server";
        resultDiv.style.color = "red";
    });
});