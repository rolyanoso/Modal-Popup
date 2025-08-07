const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");
const Modal = document.getElementById("Modal");


openBtn.addEventListener("click",()=>{
    Modal.style.display = "block";
    openBtn.style.display ="none";
    
});

closeBtn.addEventListener("click" , ()=>{
    Modal.style.display = "none";
    openBtn.style.display ="block";
})