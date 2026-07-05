
let cards = document.querySelector(".cards");

let form = document.querySelector(".form");
let profile = document.querySelector(".profile");

let cart = [];
let products = [
  {
    id: 1,
    name: "Simli quloqchin D21",
    description: "Yuqori sifatli simli quloqchin",
    category: "Aksessuarlar",
    price: 80000,
    image: "https://images.uzum.uz/d8odu4a1146tv07844gg/t_product_540_high.jpg",
  },
  {
    id: 2,
    name: "Kovrik",
    description: "Sichqoncha uchun gilamcha",
    category: "Aksessuarlar",
    price: 91000,
    image: "https://images.uzum.uz/d793osq1146ojv9c295g/t_product_540_high.jpg",
  },
  {
    id: 3,
    name: "Telefon tagligi",
    description: "Buklanadigan telefon tagligi",
    category: "Aksessuarlar",
    price: 95000,
    image: "https://images.uzum.uz/d80r0321146tv06v9mjg/feedback_40.jpg",
  }
];
let cartRes;

if (localStorage.getItem("cart")) {
    cartRes = JSON.parse(localStorage.getItem("cart"));
} else {
    cartRes = [];
}



let res;

if (localStorage.getItem("products")) {
    res = JSON.parse(localStorage.getItem("products"));
} else {
    res = products;
}

function showProducts() {
    cards.innerHTML = "";

    res.map((el) => {
        cards.innerHTML += `
        <div class="max-w-sm bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 duration-300 group">

            <div class="relative overflow-hidden">

                <img
                    src="${el.image}"
                    alt="${el.name}"
                    class="w-full h-72 object-cover group-hover:scale-110 duration-500">

                <span class=" top-4 left-4 bg-blue-600 text-white text-sm px-4 py-2 rounded-full">
                    ${el.category}
                </span>

                <button
                    onclick="addCart(${el.id})"
                    class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center">
                    ❤️
                </button>

            </div>

            <div class="p-5">

                <h2 class="text-2xl font-bold">
                    ${el.name}
                </h2>

                <p class="text-gray-500 mt-2">
                    ${el.description}
                </p>

                <div class="flex justify-between items-center mt-5">

                    <h3 class="text-2xl font-bold text-blue-600">
                        ${el.price} ming so'm
                    </h3>

                    <button
                        onclick="deleteStudent(${el.id})"
                        class="bg-red-500 text-white px-4 py-2 rounded-xl">
                        O'chirish
                    </button>

                </div>

            </div>

        </div>
        `;
    });
}

showProducts();

function Cart(id) {
    let product = res.find((el) => el.id === id);

    cartRes.push(product);

    localStorage.setItem("cart", JSON.stringify(cartRes));

    
}


form.addEventListener("submit", (e) => {
    e.preventDefault();

   let obj = [
      ism = e.target[0].value ,
     familya = e.target[1].value ,
     yosh = e.target[2].value ,
     rasm = e.target[3].value ,
   ]

    profile.innerHTML = `
        <div class="flex items-center gap-2 ">
            <img src="${rasm}"
                 class="w-10 h-10 rounded-full object-cover">

            <div>
                <h3 class="font-bold text-white">${ism} , ${familya}</h3>
                <p class="text-xs text-white">${yosh} yosh</p>
            </div>
        </div>
    `;

   
});