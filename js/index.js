let customerList = document.querySelector('.customers-list')
let customerItem = document.querySelector('.customer-item')
let addUser = document.querySelector('#userAdd')
let orderedFood = document.querySelector('.order-item')
let foodsSelect = document.querySelector('#foodsSelect')
let orderList = document.querySelector('.orders-list')

getFoods()
if (!window.localStorage.getItem('username')) {
    !(() => {
        clientId.textContent = window.localStorage.getItem('userId')
        userHeader.textContent = window.localStorage.getItem('userName')
    })()
}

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

    addUser.addEventListener('submit', async event => {
        event.preventDefault()

        let sentObj = {
            username: usernameInput.value,
            telephone: telephoneInput.value
        }

        try {
            let response = await axios.post(
                'https://look-1-hm89.onrender.com/users',
                sentObj
            )

            console.log(response)
            console.log(response.data.message)

            usernameInput.value = ''
            telephoneInput.value = ''
            customerList.innerHTML = ''
            getUsers()
        } catch (error) {
            if (error.response && error.response.status === 400) {
                alert(error.response.data.message)
            } else {
                console.error('Request failed:', error)
            }
        }
    })
})
async function getData(IdOfUser) {
    let users = await axios.get('https://look-1-hm89.onrender.com/users')
    users = users.data.data
    for (const user of users) {
        if (user.userId == IdOfUser) {
            window.localStorage.setItem('userId', IdOfUser)
            window.localStorage.setItem('userName', user.username)
            clientId.textContent = user.userId
            userHeader.textContent = user.username
            break
        }
    }
    getFoods()
}

async function getFoods() {
    let currendtId = window.localStorage.getItem('userId')
    let response = await axios.get(
        `https://look-1-hm89.onrender.com/orders/${currendtId}`,
        {
            userId: currendtId
        }
    )
    response = response.data.data
    orderList.innerHTML = ''
    response.forEach(food => {
        orderList.innerHTML += `
                            <li class="order-item">
                                <img src="https://look-1-hm89.onrender.com${food.foods[0].food_img}" />
                                <div>
                                    <span class="order-name">${food.foods[0].food_name}</span>
                                    <span class="order-count">${food.count}</span>
                                </div>
                            </li>
        `
    })
}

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
    try {
        let order = await axios.post(
            'https://look-1-hm89.onrender.com/orders',
            {
                userId: window.localStorage.getItem('userId'),
                foodId: foodsSelect.value,
                count: foodsCount.value
            }
        )
    } catch (error) {
        alert(error.response.data.message)
    }
    getFoods()
})
