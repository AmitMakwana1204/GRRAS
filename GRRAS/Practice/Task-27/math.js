// console.log((Math.random()));

// let Otp = ""
// for (let i = 0; i < 6; i++) {
//     Otp += Math.round(Math.random() * 10);
// }
// console.log(Otp);


function AutoGenratePassword() {
    let password = "";
    let characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ,abcdefghijklmnopqrstuvwxyz,0123456789,!@#$%^&*()_+";

    for (let i = 0; i < 16; i++) {
        const index = Math.round(Math.random() * characters.length);
        password += characters[index];
    }
    console.log(password);
}

console.log(typeof characters); // string
AutoGenratePassword();