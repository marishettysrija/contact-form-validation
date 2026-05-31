document.getElementById("contactForm")
.addEventListener("submit", function(event){

    event.preventDefault();

    let name =
    document.getElementById("name").value.trim();

    let email =
    document.getElementById("email").value.trim();

    let phone =
    document.getElementById("phone").value.trim();

    let message =
    document.getElementById("message").value.trim();

    if(name === ""){
        alert("Please enter your name");
        return;
    }

    if(email === ""){
        alert("Please enter your email");
        return;
    }

    let emailPattern =
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(!emailPattern.test(email)){
        alert("Invalid email format");
        return;
    }

    if(phone === ""){
        alert("Please enter phone number");
        return;
    }

    if(phone.length < 10){
        alert("Phone number must contain at least 10 digits");
        return;
    }

    if(message === ""){
        alert("Please enter your message");
        return;
    }

    alert("Form Submitted Successfully!");

});