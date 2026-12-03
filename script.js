let myNumber = 25;
document.getElementById("number").innerText = myNumber;
document.getElementById("increase").onclick = function () {
    myNumber++;
    console.log(myNumber)
    document.getElementById("number").innerText = myNumber;
};
