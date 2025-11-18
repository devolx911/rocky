// selectors
const tapBtn = document.getElementById("tap-btn");
const balance = document.getElementById("balance");
const counter = document.querySelector(" .counter");
let count = 0;
let accountBalace = 0;

// add evnterlistener
tapBtn.addEventListener("click", function(){
    count++
    counter.textContent = count;
    if(count % 50  === 0){
        accountBalace ++;
        balance.textContent = accountBalace;
    }
})