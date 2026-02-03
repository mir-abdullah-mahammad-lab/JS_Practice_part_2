const itemsWithPrice = {
    laptop:35000,
    tablet:15000,
    mobile:20000,
}

function price(laptop, tablet, mobile){
    console.log(typeof laptop)
    console.log(itemsWithPrice.laptop)
    let totalMoney =  itemsWithPrice.laptop +itemsWithPrice.tablet + itemsWithPrice.mobile
    return totalMoney
}

const totalPrice = price('laptop','tablet', 'mobile')
console.log(`Total money required = ${totalPrice}`)