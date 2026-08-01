function FormValidator() {}

FormValidator.prototype.validateName = function(name) {
    if(name.trim() === "")
        return "Name is required";

    if(name.length < 3)
        return "Minimum 3 characters";

    return "";
};

FormValidator.prototype.validateEmail = function(email) {

    let pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(email.trim() === "")
        return "Email is required";

    if(!pattern.test(email))
        return "Invalid Email";

    return "";
};

FormValidator.prototype.validatePassword = function(password){

    if(password==="")
        return "Password is required";

    if(password.length<6)
        return "Minimum 6 characters";

    return "";
};

let validator = new FormValidator();

document.getElementById("registerForm").addEventListener("submit",function(e){

    e.preventDefault();

    let name=document.getElementById("name").value;
    let email=document.getElementById("email").value;
    let password=document.getElementById("password").value;

    document.getElementById("nameError").innerHTML="";
    document.getElementById("emailError").innerHTML="";
    document.getElementById("passwordError").innerHTML="";
    document.getElementById("success").innerHTML="";

    let nameError=validator.validateName(name);
    let emailError=validator.validateEmail(email);
    let passwordError=validator.validatePassword(password);

    if(nameError)
        document.getElementById("nameError").innerHTML=nameError;

    if(emailError)
        document.getElementById("emailError").innerHTML=emailError;

    if(passwordError)
        document.getElementById("passwordError").innerHTML=passwordError;

    if(!nameError && !emailError && !passwordError){

        document.getElementById("success").innerHTML="Registration Successful!";

        document.getElementById("registerForm").reset();

    }

});