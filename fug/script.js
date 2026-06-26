// 1.

// let selectedBar = document.querySelector(".bar");

// function changeHeight(){
    
//     //another method:
//     selectedBar.classList.add("barExtend");

//     //selectedBar.className = "barExtend";
// }

// selectedBar.addEventListener("click", changeHeight);

// 2.

let form = document.querySelector("form");

let inputSelected = document.querySelector("input");

function calculateRemainingCalc(e){
    // another method:
    // let showtheCalc = e.target.value;
    let showtheCalc = inputSelected.value;
    console.log(showtheCalc);
    let calculateRemainingCalc = 60- showtheCalc.length;
    console.log(calculateRemainingCalc);
    document.querySelector("span span").textContent = calculateRemainingCalc;
    
    // calculateRemainingCalc.classList.add = "remainingChar";
    // console.log(calculateRemainingCalc); //<span>18</span>

    // outer span element
    // let getRemainingChar = document.getElementById("remaining-char")
    // append uses in node elements or strings, not include operation...
    // .append(calculateRemainingCalc);
    // console.log(getRemainingChar);

}

let spanSelected =  document.querySelector("span span");

function styleRemainingCalc(e){
    spanSelected.className = "remainingChar";
    console.log(spanSelected);
}

form.addEventListener("input", calculateRemainingCalc);
form.addEventListener("input", styleRemainingCalc);

// 3. retreive the random value

let desiredValue = document.getElementById("desiredValue");
let number = document.querySelector(".number");
let numberofRolls = document.querySelector(".numberofRolls");
// let diceRollListElement = document.getElementById("dice-rolls");

// function correspondance(){
//     if(desiredValue.value == number.innerText){
//         getRandomValue.call(this);
//         console.log("affirmed");
//     }else{
//         getRandomValue.call(this);
//         console.log("quitter");
//     }
// }


function getRandomValue(){

    return Math.floor(Math.random()*6);

}

//有list幫忙存之前的紀錄，且在迴圈外，不會重來，所以可以算出count。

let list = []; // [2,3]
let count = 0;

function equality(e) {

    count = list.push(getRandomValue()); //  2
        // console.log(list);
        // console.log(count);
    console.log(list); // [2,3]
        // const newRollListItemElement = document.createElement("li");
        // const outputText = "Roll" + numberOfRolls + ":" + rolledNumber;
        // newRollListItemElement.textContent = outputText;
        // diceRollListElement.append(newRollListItemElement);
        if(list[count - 1] == desiredValue.value){ // 3 == 3
            console.log(list); // [2,3]
            console.log("affirmed");
            console.log("<li>" + count + "</li>"); // 2
            number.textContent = desiredValue.value; // 3
            numberofRolls.innerHTML = "<li>" + count + "</li>"; // 2
        }
    // desired value !== 3
    number.textContent = list[count-1]; // 3
    numberofRolls.innerHTML = "<li>" + count + "</li>"; // 1

    // counter
    // let j = 1;

    // while (desiredValue.value !== number.innerText) {
        
    //     j++;

    // }
    
    // if(desiredValue.value == number.innerText){

    //     console.log("affirmed");

    //         numberofRolls.textContent = j;
    // }  

    console.log(parseFloat(desiredValue.value));
    console.log(number.innerText);
    console.log(numberofRolls.innerText);
}

let randomDiceValue =  document.querySelector(".randomDiceValue"); 
randomDiceValue.addEventListener("click", equality);


//export{desiredValue, number, numberofRolls, getRandomValue, list, count, equality};