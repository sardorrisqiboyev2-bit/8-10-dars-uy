let cards = document.querySelector(".cards");
let cartCount = document.querySelector(".cart-count");
let cartLike = document.querySelector(".cart-like");
let cart = [];
if(localStorage.getItem("cart")){
  cartRes = JSON.parse(localStorage.getItem("cart"))
}else{
  cartRes = cart
}
cartLike.innerHTML = cartRes.length;

let products = [
  {
    id: 1,
    name: "Simli quloqchin D21",
    description:
      "Asosiy xususiyatlari: 3,5 mm raz'emli smartfon va planshetlar uchun mo'ljallangan.Ovoz va dizayn: Super Bass texnologiyasi va qulay kiyish uchun yengil quloq ichidagi dizayn bilan jihozlangan.",
    category: "Aksessuarlar",
    price: 80,
    link: "https://uzum.uz/uz/product/simli-quloqchin-d21-oq---5-2925273?skuId=10724787",
    image: "https://images.uzum.uz/d8odu4a1146tv07844gg/t_product_540_high.jpg",
  },
  {
    id: 2,
    name: "Kovrik",
    description: "Komyuter sichqonchasi uchun gilamcha, 5 xil rangda, 21x25",
    category: "Aksessuarlar",
    price: 91,
    image: "https://images.uzum.uz/d793osq1146ojv9c295g/t_product_540_high.jpg",
  },
  {
    id: 3,
    name: "Telefon va planshetlar uchun taglik",
    description:
      "elefon va planshet uchun plastik buklanadigan taglik — uyda, ofisda va safarda foydalanish uchun qulay aksessuar..",
    category: "Aksessuarlar",
    price: 95,
    image: "https://images.uzum.uz/d80r0321146tv06v9mjg/feedback_40.jpg",
  },
  {
    id: 4,
    name: "MEMO qoplamalari",
    description:
      "Smartfon, PUBG, Fortnite o‘yinlari uchun sensor barmoqlar, MEMO o‘yin qo‘lqoplari",
    category: "Aksessuarlar",
    price: 96,
    link: "https://uzum.uz/uz/product/smartfon-pubg-fortnite-indigo---251-464838?skuId=8076063",
    image: "https://images.uzum.uz/d5i8c33tqdhu87jrha20/original.jpg",
  },
  {
    id: 5,
    name: "Universal OTG Type-C",
    description: "Universal OTG Type-C dan USB, USB dan Type-C ga.",
    category: "Aksessuarlar",
    price: 99,
    image: "https://images.uzum.uz/d2a7nr52lln4bo5daklg/original.jpg",
    link: "https://uzum.uz/uz/product/universal-otg-typec-dan-usb-usb-qora---1-1870927?skuId=6572523",
  },
  {
    id: 6,
    name: "Hohlagan telfonga mos g'iloflar",
    description: "Istalgam telefon markasi uchun mos qopchiqlar",
    category: "Aksessuarlar",
    price: 94,
    image: "https://images.uzum.uz/d360kafiub30vbrug5cg/original.jpg",
  },
  {
    id: 7,
    name: "IPhone Lightning adapteri",
    description:
      
    "AUX to Type-C va LIGHTNING adapteri 3,5 mm raz'emli aksessuarlarni Type-C va LIGHTNING raz'emli zamonaviy qurilmalarga ulash uchun ideal yechimdir. Ushbu adapter tufayli siz har qanday naushnik yoki naushnikni smartfon, planshet yoki noutbukga ulashda ajoyib ovoz sifatidan bahramand bo'lishingiz mumkin.",
    category: "Aksessuarlar",
    price: 108,
    image: "https://images.uzum.uz/d2rd30l2llnd6jukcch0/original.jpg",
  },
  {
    id: 8,
    name: "Bolalar qo'l soati, elektron, qizlar va o'g'il bolalar uchun",
    description:
      "Bolalar qo'l soati, sensorli, elektron, qizlar va o'g'il bolalar uchun",
    category: "Aksessuarlar",
    price: 126,
    image: "https://images.uzum.uz/ct0cnbdpq3ggq63eqi8g/original.jpg",
    link: "https://uzum.uz/uz/product/bolalar-qol-soati-qora---1-1361451?skuId=4396023",
  },
  {
    id: 9,
    name: "Germetik g‘ilof telefonigizni suvdan himoya qiling",
    description:
      "* iPhone, Samsung, Xiaomi, Huawei va boshqa 6,7 dyuymgacha bo'lgan telefonlarga mos keladi",
    category: "Aksessuarlar",
    price: 134,
    image: "https://images.uzum.uz/d06b1aei4n37npaq9vd0/original.jpg",
  },
  {
    id: 10,
    name: "Stol Chirog'i (Smart LED)",
    description: "Yorug'lik rejimini ko'zga moslab o'zgartiruvchi chiroq.",
    category: "Texnika",
    price: 950,
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 11,
    name: "Motivatsion Kitob To'plami",
    description: "Muvaffaqiyatga erishgan insonlar haqida 3 ta eng sara kitob.",
    category: "Kitoblar",
    price: 1400,
    image:
      "https://images.unsplash.com/photo-1497633762265-9d179a990aa6?auto=format&fit=crop&q=80&w=600",
  },
  {
    id: 12,
    name: "Sayohat Ryukzaki",
    description: "Katta sig'imli, ko'p cho'ntakli sayohat xaltasi.",
    category: "Aksessuarlar",
    price: 2100,
    image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=600",
  },
];

console.log(products.length);
function showProducts(x, y){
  x.innerHTML = ""
    y.map((el) => {
        x.innerHTML += `<div class="max-w-sm bg-white rounded-3xl shadow-lg overflow-hidden hover:shadow-2xl hover:-translate-y-2 duration-300 group">

    <!-- Product Image -->
    <div class="relative overflow-hidden">

        <img
            src="${el.image}"
            alt="${el.name}"
            class="w-full h-72 object-cover group-hover:scale-110 duration-500">

        <!-- Category -->
        <span class="absolute top-4 left-4 bg-blue-600 text-white text-sm px-4 py-2 rounded-full font-semibold">
            Aksessuarlar
        </span>

        <!-- Like -->
        <button  onclick="addCart(${el.id})"
            class="absolute top-4 right-4 w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center
            text-red-500 opacity-0 group-hover:opacity-100 scale-75 group-hover:scale-100
            hover:bg-red-500 hover:text-white transition-all duration-300">
            ❤️
        </button>

    </div>

    <!-- Content -->
    <div class="p-5">

        <h2 class="text-2xl font-bold text-gray-800">
            ${el.name}
        </h2>

        <p class="text-gray-500 text-sm mt-3 h-20 overflow-hidden">
            ${el.description}
        </p>

        <!-- Rating -->
        <div class="flex items-center justify-between mt-4">
            <div class="text-yellow-400 text-lg">
                ⭐⭐⭐⭐⭐
            </div>

            <span class="text-sm text-gray-500">
                2.3k sotilgan
            </span>
        </div>

        <!-- Price -->
        <div class="flex items-center justify-between mt-6">

            <div>
                <p class="text-gray-400 line-through">
                    ${el.price} so'm
                </p>

                <h3 class="text-3xl font-bold text-blue-600">
                    80 ming so'm
                </h3>
            </div>

            <button
                class="bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-cyan-500 hover:to-blue-600 text-white px-5 py-3 rounded-2xl font-semibold duration-300">
              
            </button>

        </div>

    </div>

</div>`
    });
}

showProducts(cards , products);
function addCart(productsid){
let selectProducts = products.find((el) => el.id === productsid );
cartRes.push(selectProducts);

cartLike.innerHTML = cartRes.length;
localStorage.setItem("cart", JSON.stringify(cartRes));

}