

let playerName = document.getElementById("firstPlayer");
let playername = document.getElementById("player-name");
let errorMessage = document.getElementById("error-message");

// function validation(e) {
//     e.preventDefault();
//     let isValid = true;
//     // clear previous error msg.
//     clearErrors();
//     // validate user:
//     if(playername.length < 3){
//         showError();
//         isValid = false;
//     }
//     function clearErrors(){
//         errorMessage.textContent = "";
//         errorMessage.classList.add("modal-hidden");
//     }

// }

// show errors:

function showError(){
    errorMessage.textContent = playername.value;
    //clearErrors();
    if(playername.value.length < 3){
        errorMessage.textContent = "Must at least 3 characters long.";
        errorMessage.classList.add("span-error");
    }else{
        errorMessage.textContent = "";
        errorMessage.classList.add("hidden");  

    }
    function clearErrors(){
        errorMessage.textContent = "";
        errorMessage.classList.add("hidden");
    }
}

playername.addEventListener("input", showError);