let myNumber = 25;
document.getElementById("number").innerText = myNumber;
// document.getElementById("increase").onclick = increase;
function increase() {
    console.log("Button clicked!")
    myNumber++;
    document.getElementById("number").innerText = myNumber;
};
