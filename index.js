let myForm = document.querySelector("form");
let emailElement = document.querySelector('#email');


myForm.addEventListener("submit", function(e){
 
   e.preventDefault();
   let inValid = true; 
  let inputElement = document.querySelectorAll('.input_value');
  let warning = document.querySelectorAll(".warning_message");

  for (let index = 0; index < inputElement.length; index++) {
   if ( inputElement[index].value.trim() === "") {
    inputElement[index].classList.add("errorinput");
    warning[index].style.display = "block";
    inValid = false;
   }  else{
    inputElement[index].classList.remove("errorinput");
    warning[index].style.display = "none";
   }
  }
  if (inValid) {
    alert("form submitted successfully!")
   }
} )
