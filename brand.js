
let brandName = "ELAN Clothing";
function welcomeUser() {
    alert("Welcome to " + brandName + " 👗");
}
function showOffer() {
    alert("🎉 Flat 30% OFF on New Arrivals!");
}
function categoryClick(category) {
    document.getElementById("heroText").innerText =
        "You selected: " + category;
}
//bom
function reloadPage() {
    window.location.reload();
}

function showURL() {
    alert("Current URL: " + window.location.href);
}
function playBgAudio() {
    document.getElementById("bgAudio").play();
}

function pauseBgAudio() {
    document.getElementById("bgAudio").pause();
}
