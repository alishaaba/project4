document.addEventListener("DOMContentLoaded", function() {

let allpridect=document.querySelector(".card-decks")
let prodect = [
         { id: 1, Type: "mobile redmi", price: 15000, catgore: "Category: mobiles" , image:"image/2.png"},
        { id: 2, Type: "mobile infinx", price:12000, catgore: "Category: mobiles", image:"image/1.png"},
        { id: 3, Type: "mobile sumsung", price: 17000, catgore: "Category: mobiles" , image:"image/3.png"},
        { id: 4, Type: "Oromo AirPods", price: 5000, catgore:"Category: headphones", image:"image/4.png"},
        { id: 5, Type: "infinx AirPods", price:4000, catgore: "Category: headphones" , image:"image/5.png"},
        { id: 6, Type: "Original watch", price: 6000, catgore:  "Category: hours" , image:"image/15.png"},
        { id: 7, Type: "Apple watch", price: 10000, catgore: "Category: hours" , image:"image/16.png"},
        { id: 8, Type: "Red car", price: 1500000, catgore: "Category: Cars" , image:"image/img1.jpg"},
        { id: 9, Type: "Blue car", price:2000000, catgore: "Category: Cars" , image:"image/img4.jpg"},
]
        function draw(){
    let y=prodect.map((item)=>{
        return` <div class="card">
            <img src="${item.image}" class="card-img-top" alt="${item.Type}">
    <div class="card-body">
      <h5 class="card-title">${item.Type}</h5>
      <p class="card-text">${item.price}.</p>
      <p class="card-text"><small class="text-muted">${item.catgore}</small></p>
      <i class="fas fa-heart icon_2"></i>
      <button type="button" class="btn btn-primary btn-sm button_1">Small button</button>
    </div>
  </div>
  `
  
    })
    allpridect.innerHTML = y.join("");

}
draw()



let e = document.querySelectorAll(".icon_2");
let f = document.querySelectorAll(".button_1");


e.forEach(function(e) {
        e.addEventListener("click", function(f) {
        f.preventDefault();
        
    setTimeout(
()=>{
    window.location="sign_in.html"  
},100
)
    });
});


f.forEach(function(f) {    
    f.addEventListener("click", function(f) {
        f.preventDefault();
        
    setTimeout(
()=>{
    window.location="sign_in.html"  
},100
)
    });
});





let searchMode = "title";   

  document.querySelectorAll(".dropdown-item").forEach(item => {          
    item.addEventListener("click", function() {
      searchMode = this.getAttribute("data-search");        
      document.querySelector(".btn_3").textContent = this.textContent; 



    });
  });
  document.getElementById("searchInput").addEventListener("keyup", function() {  
    let filter = this.value.toLowerCase();     
    let cards = document.querySelectorAll(".card-decks .card");   

    cards.forEach(card => {
      let textToSearch = "";
      if (searchMode === "title") {           
        textToSearch = card.querySelector(".card-title").textContent.toLowerCase();
      } else { 
        textToSearch = card.querySelector(".text-muted").textContent.toLowerCase();
      }

      if (textToSearch.indexOf(filter) > -1) { 
        card.style.display = "";
      } else {
        card.style.display = "none";
      }
    });
  });
  });