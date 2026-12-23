let customerList = document.querySelector('.customers-list')
let customerItem = document.querySelector('.customer-item')
let addUser = document.querySelector('#userAdd')
let orderedFood = document.querySelector('.order-item')
let foodsSelect = document.querySelector('#foodsSelect')
let orderList = document.querySelector('.orders-list')

async function getUsers() {
    let users = await axios.get('https://look-1-hm89.onrender.com/users')
    users = users.data.data
    for (const user of users) {
        customerList.innerHTML += `
                        <li class="customer-item" onclick="getData(${user.userId})">
                            <span class="customer-name">${user.username}</span>
                            <a class="customer-phone" href="tel:+998941049914"
                                >${user.telephone}</a
                            >
                        </li>
        `
    }
}
getUsers()

addUser.addEventListener('submit', async event => {
    event.preventDefault()
    let response = await axios.post('https://look-1-hm89.onrender.com/users', {
        username: usernameInput.value,
        telephone: telephoneInput.value
    })
    usernameInput.value = ''
    telephoneInput.value = ''

    customerList.innerHTML = ''
    getUsers()
})
async function getData(IdOfUser) {
    let users = await axios.get('https://look-1-hm89.onrender.com/users')
    users = users.data.data
    console.log(IdOfUser)
    for (const user of users) {
        if (user.userId == IdOfUser) {
            window.localStorage.setItem('userId', IdOfUser)
            window.localStorage.setItem('userName', user.username)
            clientId.textContent = user.userId
            userHeader.textContent = user.username
            break
        }
    }
    // getFoods()
}

// async function getFoods() {
//     let currendtId = window.localStorage.getItem('userId')
//     let response = await axios.get(
//         'https://look-1-hm89.onrender.com/orders/1',
//         {
//             userId: currendtId
//         }
//     )
//     response = response.data.data
//     console.log(response)
//     for (const food of response) {
//         orderList.innerHTML += `
//                             <li class="order-item">
//                                 <img src="https://look-1-hm89.onrender.com/" />
//                                 <div>
//                                     <span class="order-name">${food.foods.food_name}</span>
//                                     <span class="order-count">${food.count}</span>
//                                 </div>
//                             </li>
//         `
//         console.log(food.count)
//     }
// }

!(async () => {
    let foods = await axios.get('https://look-1-hm89.onrender.com/foods')
    foods = foods.data.data
    for (const food of foods) {
        foodsSelect.innerHTML += `
            <option value="${food.foodId}">${food.food_name}</option>
        `
    }
})()

foodsForm.addEventListener('submit', async event => {
    event.preventDefault()
    console.log({
        rawUserId: window.localStorage.getItem('userId'),
        rawFoodId: foodsSelect.value
    })

    let order = await axios.post('https://look-1-hm89.onrender.com/orders', {
        userId: +window.localStorage.getItem('userId'),
        foodId: +foodsSelect.value
    })
    console.log(order)
})
