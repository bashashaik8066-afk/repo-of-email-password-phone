let submit_id = document.getElementById("submit_id");

let email = document.getElementById("email");
let phone = document.getElementById("phone");
let password = document.getElementById("password");

let email_id = document.getElementById("email_id");
let phone_id = document.getElementById("phone_id");
let password_id = document.getElementById("password_id");

let emailRepo =/^[a-z0-9]+@[a-z]+\.[a-z]{2,3}$/;
let phoneRepo =/^[6-9][0-9]{9}$/;
let passwordRepo = /^(?=.*[A-Z])(?=.*[a-z])+(?=.*[!@#$%^&*])(?=.*\d).{8,}$/;

email.addEventListener("input",()=>{
    let value = email.value.trim();
    if(emailRepo.test(value)){
        email_id.innerText = "Vaild Email";
        email_id.style.color = "green";
        email_id.style.fontsize = "12px";
    }
    else{
        email_id.innerText ="Not Vaild Email";
        email_id.style.color = "Red";
        email_id.fontsize = "12px";
    }
});

phone.addEventListener("input",()=>{
    if(phoneRepo.test(phone.value)){
        phone_id.innerText = "Vaild number";
        phone_id.style.color = "green";
        phone_id.style.fontsize = "12px";
    }
    else{
        phone_id.innerText ="Not Vaild number";
        phone_id.style.color = "Red";
        phone_id.fontsize = "12px";
    }
});

password.addEventListener("input",()=>{
    if(passwordRepo.test(password.value)){
        password_id.innerText = "Valid Password";
        password_id.style.color = "green";
        password_id.style.fontSize = "12px";
    }
    else{
        password_id.innerText = "Not Valid Password";
        password_id.style.color = "red";
        password_id.style.fontSize = "12px";
    }
});

submit_id.addEventListener("submit",()=>{
    if(emailRepo.test(email.value)&&phoneRepo.test(phone.value)&&passwordRepo.test(password.value)){
        alert("Login Successfull");
    }
    else{
        alert("Login Failed")
    }
});