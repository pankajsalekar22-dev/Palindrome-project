let inputbtn = document.querySelector("input");
let checkbtn = document.querySelector("#check");
let clearbtn = document.querySelector("#clear");
let para = document.querySelector("p");
let themebtn = document.querySelector("#theme");


clearbtn.addEventListener('click',()=>{
    inputbtn.value = "";
});
checkbtn.addEventListener("click", ()=> {
let text = inputbtn.value.toLowerCase();
let reverse = "";
for (let i = text.length - 1; i >= 0 ; i--) {
    reverse += text[i];   
}
if (reverse === text) {
        para.innerText = "✅ It is a Palindrome";
    }else{
        para.innerText = "❌ Not a Palindrome";
    }

if (text==="") {
    para.innerText = ("**Please enter the value**")
    return;
}
});

themebtn.addEventListener('click',()=>{
document.body.classList.toggle("dark");
});




