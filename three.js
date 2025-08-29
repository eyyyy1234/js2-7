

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