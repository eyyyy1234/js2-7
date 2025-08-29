let products = [
    {
        img: "image10.png",
        Name: "Rug",
        coin: 49,
        count: 24,

    }
    ,
    {
        img: "image22.png",
        Name: "Keyboard",
        coin: 49,
        count: 24,
    },
    {
        img: "image23.png",
        Name: "Smart watch",
        coin: 899,
        count: 4,
    },
    {
        img: "image24.png",
        Name: "Wireless keyboard",
        coin: 350,
        count: 0,
    },
    {
        img: "image25.png",
        Name: "Mouse",
        coin: 359,
        count: 24,
    },
    {
        img: "image26.png",
        Name: "Airpods",
        coin: 499,
        count: 11,
    },
    {
        img: "image27.png",
        Name: "Powerbank",
        coin: 899,
        count: 5,
    },
    {
        img: "image28.png",
        Name: "USB flash drive",
        coin: 299,
        count: 5,
    },
    {
        img: "image29.png",
        Name: "Smartphone",
        coin: 3699,
        count: 2,
    },
    {
        img: "image30.png",
        Name: "Playstation 5",
        coin: 7499,
        count: "Ishbu tolovga oldindan buyurtma berish mumkin",
    },
    {
        img: "image31.png",
        Name: "Yandex Station",
        coin: 1999,
        count: 4,
    },
    {
        img: "image32.png",
        Name: "Planshet",
        coin: 4999,
        count: 24,
    }
]

let row = document.querySelector(".row")
let searchInput = document.querySelector("#search")
let searchBtn = document.querySelector("#err")

function renderdata(filterData = products) {
    row.innerHTML = ''
    filterData.map((item) => {
        let card = document.createElement('div')
        card.className = "magazin_block"
        card.innerHTML = `
            <img src="${item.img}" alt="">
            <p class="magazin_block_text">${item.Name}</p>
            <div class="coin">
                <img src="./Coin 1.png" alt="">
                <p class="coins">${item.coin} coins</p>
            </div>
            <p class="mavjud">${item.count} dona mavjud</p>
        `
        row.append(card)
    })
}
renderdata()

function searchData() {
    let searchTerm = searchInput.value.toLowerCase()
    let filterData = products.filter(item => item.Name.toLowerCase().includes(searchTerm))
    renderdata(filterData)
}

searchBtn.addEventListener('click', searchData)

searchInput.addEventListener('keypress', function (e) {
    if (e.key === "Enter") {
        searchData()
    }
})