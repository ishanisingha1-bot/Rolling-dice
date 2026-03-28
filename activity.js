var numbers = [1, 2, 3, 4, 5];
var stopped = true;
var t;
var displayElement;

function change() {
    var random = Math.floor(Math.random() * numbers.length);
    displayElement.innerHTML = numbers[random];
}

function stopStart() {
    if (stopped) {
        stopped = false;
        t = setInterval(change, 40);
    } else {
        clearInterval(t);
        stopped = true;
    }
}

window.onload = function() {
    displayElement = document.getElementById("numbers");
    stopStart();
};