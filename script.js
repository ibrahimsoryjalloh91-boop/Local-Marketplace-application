function goToHome() {
    window.location.href = "home.html";
}

function login() {
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email === "" || password === "") {
        document.getElementById("message").innerText = "Fill all fields";
    } else {
        window.location.href = "home.html";
    }
}

function register() {
    document.getElementById("message").innerText = "Registered successfully!";
}

function viewProduct() {
    window.location.href = "product.html";
}

function addToCart() {
    alert("Added to cart!");
}