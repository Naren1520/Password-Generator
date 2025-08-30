let password = document.getElementById("passBox");
let slider = document.getElementById("inputSlider");
let sliderValue = document.getElementById("sliderValue");
let generateBtn = document.getElementById("generateBtn");
let inputSlider = document.getElementById("inputSlider");
let copyIcon = document.getElementById("copyBtn");
let lowercase = document.getElementById("lowercase");
let uppercase = document.getElementById("uppercase");
let numbers = document.getElementById("numbers");
let symbols = document.getElementById("symbols");

//to show input slider value
sliderValue.textContent = inputSlider.value;
inputSlider.addEventListener("input", () => {
	sliderValue.textContent = inputSlider.value;
});

generateBtn.addEventListener("click", () => {
    password.value = generatePassword();
	
});

let upperChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
let lowerChars = "abcdefghijklmnopqrstuvwxyz";
let numberChars = "0123456789";
let symbolChars = "!@#$%&*";

//to generate password
function generatePassword() {
    let generatePassword = "";
    let allChars = "";

    allChars += lowercase.checked ? lowerChars : "";
    allChars += uppercase.checked ? upperChars : "";
    allChars += numbers.checked ? numberChars : "";
    allChars += symbols.checked ? symbolChars : "";

    if (allChars == "" || allChars.length == 0) {
        return generatePassword;
    }

    let i = 1;
    while (i <= inputSlider.value) {
        generatePassword += allChars.charAt(Math.floor(Math.random() * allChars.length));
        i++;
    }
    return generatePassword;

}

copyIcon.addEventListener("click", () => {
    if (password.value != ""|| password.value.length >=1 ) {
        navigator.clipboard.writeText(password.value);
        copyIcon.innerText = "Check";
        copyIcon.title = "Password Copied";

        setTimeout(()=>{
            copyIcon.innerHTML = "content_copy";
            copyIcon.title = "";
        }, 3000)
    }
    else{
        alert("Please generate password first");
    }
});