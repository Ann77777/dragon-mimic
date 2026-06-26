//import { desiredValue, number, numberofRolls, getRandomValue, list, count, equality } from "fug/script.js";

// let pony = ["Ｐ", "Ｏ", "Ｎ", "Ｙ", "～", "Ｐ", "Ｏ", "Ｎ", "Ｙ"];

let inclusion = ["Ｉ", "Ｎ", "Ｃ", "Ｌ", "Ｕ", "Ｓ","Ｉ", "Ｏ", "Ｎ"];

let corollary = ["Ａ","Ｂ","Ｃ","Ｄ","Ｅ","Ｆ","Ｇ","Ｈ","Ｉ","Ｊ","Ｋ","Ｌ","Ｍ","Ｎ","Ｏ","Ｐ","Ｑ","Ｒ","Ｓ","Ｔ","Ｕ","Ｖ","Ｗ","Ｘ","Ｙ","Ｚ"];

let elements = document.querySelectorAll(".item"); 
// function getRandomAlphabet() {
//     return corollary[Math.floor(Math.random()*10)];
// }


// 本來9個element各要迴圈10次ㄉ。
// for (let i = 0; i < 10; i++) {
function drill() {
    
    console.log(elements);
    console.log(elements[0]);
    elements.forEach(element => {
        // insert the element into the DOM
        // console.log(foo.append(corollary[1]));
        
        let foo = [];
        let total = foo.push(corollary[Math.floor(Math.random()*10)]); 
        console.log(foo); // array
        console.log(total); // length of array
        element.textContent = foo;
        // let bar = foo;
        // console.log(bar);
        
        // if (bar[i] == element.innerText) {
        //     console.log("Y");


        // }else{
        //     console.log("X");

        // } 

        //element = pony[0];

        
    });
}

let mainDrill = document.getElementById("mainDrill");
mainDrill.addEventListener("click", drill);


// }   
    let start = ["Ｆ", "Ｏ", "Ｒ", "Ｃ", "Ｅ", "～", "Ｋ", "Ｗ", "Ｅ"];
    
    for( let element of elements){
        
        elements[0].textContent = start[0];
        elements[1].textContent = start[1];
        elements[2].textContent = start[2];
        elements[3].textContent = start[3];
        elements[4].textContent = start[4];
        elements[5].textContent = start[5];
        elements[6].textContent = start[6];
        elements[7].textContent = start[7];
        elements[8].textContent = start[8];
        


    }

 