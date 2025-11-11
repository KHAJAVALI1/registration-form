document.getElementById('registrationForm').addEventListener('submit',function(event){
    event.preventDefault();
    const firstName = document.getElementById('firstName').value.trim();
    const lastName = document.getElementById('lastName').value.trim();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value.trim();
    const confirmPassword = document.getElementById('confirmPassword').value.trim();
    const errorMessage = document.getElementById('error-message');

    // Basic Validation
    if(!firstName || !lastName || !email || !password || !confirmPassword){
        errorMessage.textContent = 'Please fill out all fields.';
        return;
    }

    if(password!=confirmPassword){
        errorMessage.textContent = "Password do not match.";
        return;
    }

    errorMessage.textContent = "";
    alert("Registration Successful!")
    document.getElementById('registrationForm').reset();
})