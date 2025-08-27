let head = 0 ;
let tail = 0;

let flipButton = document.querySelector(".flip-button");
let resetButton = document.querySelector(".rest-button");
let coin = document.querySelector(".coin");

flipButton.addEventListener("click",()=>{
    let i = Math.floor(Math.random()*2);
    coin.style.animation="none";
    flipButton.disabled=true;
    if(i == 1 ){
        setTimeout(()=>{
            coin.style.animation="spin-tail 3s forwards";
        },100);
        tail++
    }
    else{
         setTimeout(()=>{
            coin.style.animation="spin-head 3s forwards";
        },100);
        head++
    }



    setTimeout(updateStats,3000);
    setTimeout(() => {
        flipButton.disabled = false;
    }, 3000);
});

resetButton.addEventListener("click",()=>{
    head = 0;
    tail = 0;
    document.querySelector(".headScore").textContent = head;
    document.querySelector(".tailScore").textContent = tail;
})


function updateStats(){
    document.querySelector(".headScore").textContent = head;
    document.querySelector(".tailScore").textContent = tail;

}

