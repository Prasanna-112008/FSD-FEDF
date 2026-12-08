function validateForm(){
    let username = document.getElementById("username").value;
    let password = document.getElementById("password").value;
    let email = document.getElementById("email").value;

    document.getElementById("userError").innerHTML = "";
    document.getElementById("passError").innerHTML = "";
    document.getElementById("emailError").innerHTML = "";
    document.getElementById("result").innerHTML = "";

    let valid = true;
    let userPattern = /^[A-Za-z][A-Za-z0-9_.]{7,}$/;
    if (!userPattern.test(username)) {
        document.getElementById("userError").innerHTML = "Username must start with a alphabet and have minimum 8 characters.";
        valid = false;
    }
    let passPattern = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;
    if (!passPattern.test(password)) {
        document.getElementById("passError").innerHTML = "Password must contain uppercase,lowercase ,number and special character.";
        valid = false;
    }
    let emailPattern = /^[A-Za-z0-9][A-Za-z0-9._+-]*@[A-Za-z0-9.-]+\.[A-Za-z0-9]+)*\.[A-Za-z]{2,}$/;
    if (!emailPattern.test(email)) {
        document.getElementById("emailError").innerHTML = "Please enter a valid email address.";
        valid = false;
    }
    if(valid){
        document.getElementById("result").innerHTML = "Registration successful!";
        document.getElementById("result").className="success";
    }
    return false;
}