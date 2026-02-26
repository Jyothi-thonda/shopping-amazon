let cart = [];
let total = 0;

function addToCart(name, price){
    cart.push({name, price});
    total += price;
    updateCart();
}

function updateCart(){
    const cartItems = document.getElementById("cart-items");
    cartItems.innerHTML = "";

    cart.forEach(item => {
        let li = document.createElement("li");
        li.textContent = item.name + " - $" + item.price;
        cartItems.appendChild(li);
    });

    document.getElementById("cart-count").innerText = cart.length;
    document.getElementById("subtotal").innerText = "Subtotal: $" + total;
}

function toggleCart(){
    document.getElementById("cart").classList.toggle("active");
}

function searchProduct(){
    let input = document.getElementById("searchInput").value.toLowerCase();
    let products = document.querySelectorAll(".product");

    products.forEach(product=>{
        let name = product.getAttribute("data-name");
        if(name.includes(input)){
            product.style.display="block";
        }else{
            product.style.display="none";
        }
    });
}