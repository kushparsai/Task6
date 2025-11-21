document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  let name = document.getElementById("name");
  let email = document.getElementById("email");
  let message = document.getElementById("message");
  let errors = document.querySelectorAll(".error");
  errors.forEach(err => err.textContent = "");

  let isValid = true;
  if (name.value.trim() === ""){
    name.nextElementSibling.textContent = "Name cannot be empty";
    isValid = false;
  }

  let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (email.value.trim() === ""){
    email.nextElementSibling.textContent = "Email cannot be empty";
    isValid = false;
  } else if (!emailPattern.test(email.value)){
    email.nextElementSibling.textContent = "Invalid email format";
    isValid = false;
  }
  if (message.value.trim() === ""){
    message.nextElementSibling.textContent = "Message cannot be empty";
    isValid = false;
  }

  let successMsg = document.getElementById("success");

  if (isValid) {
    successMsg.textContent = "Form submitted successfully!";
    name.value = "";
    email.value = "";
    message.value = "";
  } else {
    successMsg.textContent = "";
  }
});
