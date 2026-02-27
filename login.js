const Form = document.getElementById("login-form");
const username =Form.querySelector(".user-input");
const password =Form.querySelector(".password-input");
const error = document.getElementById("errorform");

Form.addEventListener("submit", function(e){
    e.preventDefault();

    if (username.value.trim()==="" || password.value.trim()===""){
        error.textContent = "لطفا تمام فیلد ها را پر کنید";
        error.style.color = "red";
        error.style.justifyContent = "center";
        error.style.textAlign = "center";
        error.style.display = "flex";
    }
    else {
        error.textContent = "";
        alert("شما با موفقیت وارد شدید");
    }
});