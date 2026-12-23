const users = [
    { id: 1, name: 'Ali' },
    { id: 2, name: 'Vali' },
    { id: 3, name: 'Hasan' }
]
const orders = [
    { id: 101, userId: 1, amount: 500 },
    { id: 102, userId: 2, amount: 300 },
    { id: 103, userId: 1, amount: 700 },
    { id: 104, userId: 3, amount: 200 },
    { id: 105, userId: 1, amount: 100 }
]

let orderedMap = new Map()
let collectedData = []
let empty_object = {}

users.forEach(user => {
    let emptyObject = []
    for (const order of orders) {
        if (user.id == order.userId) {
            emptyObject.push(order)
        }
    }
    orderedMap.set(user.id, emptyObject)
})
console.log(orderedMap)
for (const user of users) {
    if (orderedMap.has(user.userId)) {
    }
}

// const products = [
//     { id: 1, name: 'iPhone 15', category: 'phone', price: 900, quantity: 5 },
//     { id: 2, name: 'Samsung S24', category: 'phone', price: 800, quantity: 3 },
//     {
//         id: 3,
//         name: 'MacBook Air',
//         category: 'laptop',
//         price: 1200,
//         quantity: 2
//     },
//     {
//         id: 4,
//         name: 'Lenovo ThinkPad',
//         category: 'laptop',
//         price: 1000,
//         quantity: 4
//     },
//     { id: 5, name: 'AirPods', category: 'accessory', price: 200, quantity: 10 }
// ]

// products.forEach(product => {})
