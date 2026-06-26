
let dialog = document.getElementById("my-dialog");

// function hideModal(){
//     modal.classList.add("modal-hidden");
// }




// function showModal(e) {
//     modal.classList.add("modal-show");
//     // e.stopPropagation();
// }

//edit buttons:

// let editButtons = document.querySelectorAll(".editAction");
// console.log(editButtons);
// editButtons.forEach(button => {
//     button.addEventListener("click", () => {
//     dialog.showModal();
//     });
// });

let editButton = document.getElementById("editAction");

editButton.addEventListener("click", () => {
  // playername.value = playerName.textContent;
  dialog.showModal();
});

// cancel buttons:

// in event capturing when getting to the modal, the open state of modal
// need to modified by changing behavior of model to add("modal-hidden").
// function modalHide(e){
//     modal.classList.remove("modal-show");
//     modal.classList.add("modal-hidden");
// }


let cancelButton = document.getElementById("cancelAction");
// cancelButton.addEventListener("click", hideModal);

cancelButton.addEventListener("click", () => {
  dialog.close();
});

// dialog.addEventListener("cancel", (event) => {
//   log(`cancel_event: (dialog.returnValue: "${dialog.returnValue}")`);
//   dialog.returnValue = ""; // Reset value
// });





// function confirm() {
//     playerName.textContent = playername.value;
//     modal.classList.remove("modal-show");
//     modal.classList.add("modal-hidden");
// }

// 當playername.value.length < 3，無法使
// playerName.textContent被寫入
// function check() {
    
//    if (playername.value.length < 3) {
//         modal.classList.remove("modal-hidden");
//         modal.classList.add("modal-show");
//         throw new Error(errorMessage.textContent);
//    } else{ 
//         confirm();
//    }
// }

// try {
//     // begin
//     check();
// // intercept
// } catch (error) {
//     console.error(errorMessage.textContent);
// }
// finally{
// console.log("Validation complete.");
// }



let myForm = document.getElementById("my-form");
let confirmButton = document.getElementById("confirmAction");

// confirmButton.addEventListener("click", () => {
//   // dialog.returnValue = playername.value;
//   // playername.value = playerName.textContent;
//   // playerName.textContent = playername.value; 
//   dialog.showModal();
// });

// When submitting → update HTML text
myForm.addEventListener("submit", (e) => {
    e.preventDefault(); // prevent page reload
    dialog.returnValue = playername.value;
    if (playername.value.length < 3) {
        dialog.showModal();
    }else {
        playerName.textContent = playername.value; // update HTML text
        dialog.close(); // hide form again       
    }
});

dialog.addEventListener("close", (event) => {
  console.log(`close_event: (dialog.returnValue: "${dialog.returnValue}")`);
});