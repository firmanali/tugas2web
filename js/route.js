const menuStock = document.getElementById("menuStock");
if(menuStock) {
    menuStock.addEventListener("click", () => {
        window.location.href = "./stok.html";
    })
}

const menuTracking = document.getElementById("menuTracking");
if(menuTracking) {
    menuTracking.addEventListener("click", () => {
        window.location.href = "./tracking.html";
    })
}