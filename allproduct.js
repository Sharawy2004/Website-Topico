let filternext = document.querySelector(".open_filter");
let filterprev = document.querySelector(".close_filter");
let filter = document.querySelector(".filter");

filternext.addEventListener("click" , ()=> {
    filter.classList.add("ppsh");
})

filterprev.addEventListener("click" , ()=> {
    filter.classList.remove("ppsh");
})