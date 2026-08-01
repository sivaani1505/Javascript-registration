class FormValidator{

    validateName(name){

        if(name.trim()==="")
            return "Name is required";

        if(name.length<3)
            return "Minimum 3 characters";

        return "";
    }

    validateEmail(email){

        const pattern=/^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if(email.trim()==="")
            return "Email is required";

        if(!pattern.test(email))
            return "Invalid Email";

        return "";
    }

    validatePassword(password){

        if(password==="")
            return "Password is required";

        if(password.length<6)
            return "Minimum 6 characters";

        return "";
    }

}

const validator=new FormValidator();

document.getElementById("registerForm").addEventListener("submit",(e)=>{

    e.preventDefault();

    const name=document.getElementById("name").value;
    const email=document.getElementById("email").value;
    const password=document.getElementById("password").value;

    document.getElementById("nameError").textContent="";
    document.getElementById("emailError").textContent="";
    document.getElementById("passwordError").textContent="";
    document.getElementById("success").textContent="";

    const nameError=validator.validateName(name);
    const emailError=validator.validateEmail(email);
    const passwordError=validator.validatePassword(password);

    if(nameError)
        document.getElementById("nameError").textContent=nameError;

    if(emailError)
        document.getElementById("emailError").textContent=emailError;

    if(passwordError)
        document.getElementById("passwordError").textContent=passwordError;

    if(!nameError && !emailError && !passwordError){

        document.getElementById("success").textContent="Registration Successful!";

        document.getElementById("registerForm").reset();

    }

});