let open_cart = document.querySelector(".open_cart");
let cart = document.querySelector(".cart");
let close_cart = document.querySelector(".close_cart");
let open_menu = document.querySelector(".open_menu");
let menuopen = document.querySelector(".menuopen")
let close_car = document.querySelector(".close_car");

let count_item = document.querySelector(".count_item");
let price_cart_total = document.querySelector(".price_cart_total");
let price_cart_item = document.querySelector(".price_cart_item")
let span_count = document.querySelector(".span_count");

open_cart.addEventListener("click", () => {
  cart.classList.add("show");
})

close_cart.addEventListener("click", () => {
  cart.classList.remove("show");
})

open_menu.addEventListener("click", () => {
  menuopen.classList.add("ractive")
})

close_car.addEventListener("click", () => {
  menuopen.classList.remove("ractive");
})

fetch("/Ecommerce Website/jsonFile/items.json").then(response => response.json())
  .then(data => {

    let swiper_items_sale = document.getElementById("swiper_items_sale");
    let swiper_Computer_d = document.getElementById("swiper_Computer_d");
    let swiper_Phones = document.getElementById("swiper_Phones");

    all_product_item = data;
    data.forEach(product => {

      if (product.old_price) {
        let parsent = Math.floor((product.old_price - product.price) / product.old_price * 100);
        swiper_items_sale.innerHTML += `
                                <div class="product swiper-slide">

                            <div class="icons">
                                <span><i onclick="addToCart(${product.id} , this)" class="fa fa-cart-plus" aria-hidden="true"></i></span>
                                <span><i  class="fa fa-heart" aria-hidden="true"></i></span>
                                <span><i class="fa fa-share" aria-hidden="true"></i></span>
                            </div>

                            <span class="top_sale">${parsent}%</span>
                        
                        <div class="product_img">
                            <img src="${product.img}" alt="">
                            <img class="img_hover" src="${product.img_hover}" alt="">
                        </div>

                        <h2 class="name_product"><a href="#">${product.name}</a></h2>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            <p class="old_price">$$${product.old_price}</p>
                        </div>
                    </div>`
      }
    })

    data.forEach(product => {

      if (product.old_price) {

        swiper_Computer_d.innerHTML += `
                                <div class="product swiper-slide">

                            <div class="icons">
                                <span><i onclick="addToCart(${product.id} , this)" class="fa fa-cart-plus" aria-hidden="true"></i></span>
                                <span><i class="fa fa-heart" aria-hidden="true"></i></span>
                                <span><i class="fa fa-share" aria-hidden="true"></i></span>
                            </div>

                            
                        
                        <div class="product_img">
                            <img src="${product.img}" alt="">
                            <img class="img_hover" src="${product.img_hover}" alt="">
                        </div>

                        <h2 class="name_product"><a href="#">${product.name}</a></h2>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        
                        </div>
                    </div>`
      }



    })

    data.forEach(product => {

      if (product.old_price) {

        swiper_Phones.innerHTML += `
                                <div class="product swiper-slide">

                            <div class="icons">
                                <span><i onclick="addToCart(${product.id} , this)" class="fa fa-cart-plus" aria-hidden="true"></i></span>
                                <span><i class="fa fa-heart" aria-hidden="true"></i></span>
                                <span><i class="fa fa-share" aria-hidden="true"></i></span>
                            </div>

                            
                        
                        <div class="product_img">
                            <img src="${product.img}" alt="">
                            <img class="img_hover" src="${product.img_hover}" alt="">
                        </div>

                        <h2 class="name_product"><a href="#">${product.name}</a></h2>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                        
                        </div>
                    </div>`
      }

    })
  })

let all_product_item;
let items_in_cart = document.querySelector(".items_in_cart");

let productCart = [];
if (localStorage.proo != null) {
  productCart = JSON.parse(localStorage.proo)
}
grtItem();

//  push item in cart id

function addToCart(id, btn) {
  productCart.push(all_product_item[id])
  btn.classList.add("active")
  getCartItem()
}

// read data and push in cart

function getCartItem() {
  let item_data = ``;
  let total_price = 0;

  for (let i = 0; i < productCart.length; i++) {

    item_data += `
        <div class="item_Cart">
                <img src="${productCart[i].img}" alt="">
                
                <div class="content">
                    <h4>${productCart[i].name}</h4>

                    <div class="quantity_controal" > 
                        <button data-index=${productCart[i].id} class="decrease-btn">-</button>
                        <span class="quantity">${productCart[i].count_item}</span>
                        <button data-index=${productCart[i].id} class="increase-btn">+</button>
                        </div>
                        </div>

                <button onclick="deletItem(${i})" class="delte_item"><i class="fa fa-trash" aria-hidden="true"></i></button>
        </div>`


    total_price += productCart[i].price * productCart[i].count_item;
  }
  // quantity.innerHTML=total_price;
  items_in_cart.innerHTML = item_data;

  price_cart_item.innerHTML = `$` + total_price;

  price_cart_total.innerHTML = `$` + total_price;

  count_item.innerHTML = productCart.length;

  span_count.innerHTML = `(${productCart.length} item in cart)`;


  setLocalstorge(productCart);

  document.querySelectorAll(".decrease-btn").forEach(button => {
    button.addEventListener('click', () => {
      let id = button.getAttribute('data-index')
      decreaseBtn(id)
    });
  });

  document.querySelectorAll(".increase-btn").forEach(button => {
    button.addEventListener('click', () => {
      let id = button.getAttribute('data-index')
      increaseBtn(id)
    });
  });
}

function decreaseBtn(id) {
  let item = productCart.find(item => item.id == id)

  if (item && item.count_item > 1) {
    item.count_item--;
    getCartItem()
  }
}


function increaseBtn(id) {
  let item = productCart.find(item => item.id == id)

  if (item) {
    item.count_item++;
    getCartItem()
  }
}

// set data
function setLocalstorge(productCart) {
  localStorage.setItem("proo", JSON.stringify(productCart))
}

// get date
function grtItem() {
  let infotmtion = localStorage.getItem("proo")

  if (infotmtion) {
    let get = JSON.parse(infotmtion)
    getCartItem(get);
  }
}

function deletItem(id) {

  // delete item in cart

  productCart.splice(id, 1)

  getCartItem()

  //remove class active

  let cart_button = document.querySelectorAll(".fa-cart-plus");

  for (let i = 0; i < cart_button.length; i++) {
    cart_button[i].classList.remove("active")

    productCart.forEach(product => {
      if (product.id == i) {
        cart_button[i].classList.add("active")
      }
    })
  }

}

// back top in home

let backtop = document.querySelector(".backtop");

backtop.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth",
  })
})

// change img item 

let big_img = document.getElementById("big_img");

function changeImg(img) {
  big_img.src = img
}

// add product item in page all product

fetch("/Ecommerce Website/jsonFile/items.json").then(responsove => responsove.json())
  .then(data => {

    let products_div = document.querySelector(".products_div");
    all_product_item = data

    data.forEach(product => {

      let ifoldprice = product.old_price ? `<p class="old_price">$${product.old_price}</p>` : '';

      let ifparsent = product.old_price ? ` <span class="top_sale">${Math.floor((product.old_price - product.price) / product.old_price * 100)}%</span>` : "";

      products_div.innerHTML += `
                                <div class="product swiper-slide">

                            <div class="icons">
                                <span><i onclick="addToCart(${product.id} , this)" class="fa fa-cart-plus" aria-hidden="true"></i></span>
                                <span><i class="fa fa-heart" aria-hidden="true"></i></span>
                                <span><i class="fa fa-share" aria-hidden="true"></i></span>
                            </div>

                            ${ifparsent}
                        
                        <div class="product_img">
                            <img src="${product.img}" alt="">
                            <img class="img_hover" src="${product.img_hover}" alt="">
                        </div>

                        <h2 class="name_product"><a href="#">${product.name}</a></h2>

                        <div class="star">
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                            <i class="fa fa-star" aria-hidden="true"></i>
                        </div>

                        <div class="price">
                            <p><span>$${product.price}</span></p>
                            ${ifoldprice}
                        </div>
                    </div>`




    })

  })
