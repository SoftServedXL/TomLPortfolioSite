function flipCoin(){
    var coinElement = document.getElementById("coin")
    var result = Math.random() < 0.3 ? "Heads" : "Tails";
    coinElement.textContent = result;
}