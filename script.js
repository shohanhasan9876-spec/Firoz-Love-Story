// Together Time Counter
var startDate = new Date("November 21, 2023 00:00:00");

setInterval(function() {
    var now = new Date();
    var diff = now - startDate;

    var days = Math.floor(diff / (1000 * 60 * 60 * 24));
    var hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var minutes = Math.floor((diff / 1000 / 60) % 60);
    var seconds = Math.floor((diff / 1000) % 60);

    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;
}, 1000);


// Next Anniversary Counter
function nextAnniversary() {
    var now = new Date();
    var year = now.getFullYear();
    var next = new Date("November 21, " + year);

    if (now > next) {
        next = new Date("November 21, " + (year + 1));
    }

    return next;
}

setInterval(function() {
    var now = new Date();
    var next = nextAnniversary();
    var diff = next - now;

    var d = Math.floor(diff / (1000 * 60 * 60 * 24));
    var h = Math.floor((diff / (1000 * 60 * 60)) % 24);
    var m = Math.floor((diff / 1000 / 60) % 60);
    var s = Math.floor((diff / 1000) % 60);

    document.getElementById("ad").innerHTML = d;
    document.getElementById("ah").innerHTML = h;
    document.getElementById("am").innerHTML = m;
    document.getElementById("as").innerHTML = s;
}, 1000);


// Falling Hearts Animation
for (let i = 0; i < 30; i++) {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.animationDuration = (Math.random() * 3 + 2) + "s";
    document.body.appendChild(heart);
}
