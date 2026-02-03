const phones =[
    {model:"PhoneA", brand:"Iphone", price:95000},  //phone[0].price = 95k
    {model:"PhoneB", brand:"Samsung", price:40000}, //phone[1].price =40k
    {model:"PhoneC", brand:"Oppo", price:26000},    //[2]
    {model:"PhoneD", brand:"Nokia", price:35000},   //[3]
    {model:"PhoneE", brand:"Iphone", price:105000}, //[4]
    {model:"PhoneF", brand:"HTC", price:48000},     //[5]
]

function findAveragePhonePrice(phone){
    let prices=0;
    for(let i of phone){
        prices = prices + i.price

    }
    // c
    return (prices/phone.length)
}

const p = findAveragePhonePrice(phones)
console.log(p)