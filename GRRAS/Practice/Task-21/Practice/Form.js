    let Name = "amit";
    let email = "makwana@gmail.com";
    let pass = 123456;
    let confirmPass = 123456;

    if (Name === '') {
        console.log('Enter a Name');
    } 
    else if (email === '' || !email.includes("@")) {
        console.log('Enter a valid email.');
    } 
    else if (pass.length < 6) {
        console.log('Password must be at least 6 characters.');
    } 
    else if (confirmPass !== pass) {
        console.log('Passwords do not match.');
    }
    else {
        console.log(`UserName :`, Name);
        console.log(`Email :`, email);
        console.log(`Password :`, pass);
        console.log(`Confirm password :`, confirmPass);
        
        console.log('Registration successful! Welcome ', Name);
    }