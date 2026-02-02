
let name = prompt("What is your name?")

if(name === null){
    name = "anonymous wizard";
}else {
    name = name.trim();
}
let luckyInput = prompt("Pick a lucky number (0-100)")
let luckyNumber = parseInt(luckyInput);
const nameSpan = document.getElementById("studentName")
nameSpan.innerText = name;

function fixLucky(lucky) {
    if (isNaN(lucky)) {
        return "You don't have a lucky Number!"
    } else {
        return lucky.toString()
    }

}

let luckyOutput = fixLucky(luckyNumber);

const luckyNumberspan = document.getElementById("luckyNumber")
luckyNumberspan.innerText = luckyOutput;



const facts = [name, luckyOutput];


//new child on the way
const ulElement = document.createElement("ul");

ulElement.innerHTML = "Facts"


const liElement0 = document.createElement("li")
liElement0.innerName = name;
const liElement1 = document.createElement("li")
liElement1.innerName = luckyOutput;
ulElement.appendChild(liElement0);
ulElement.appendChild(liElement1);




//parent (acquired by id-ing the body tag)
const body = document.getElementById("content");
//last child (acquired by id-ing the script tag) (reference child)
const my_script = document.getElementById("my_script");

body.insertBefore(ulElement, my_script);
