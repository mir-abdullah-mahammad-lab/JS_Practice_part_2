const heights2=['rahim','robin','rafi','ron','rashed'];

function findshortestName(a){   
    let arr = [];
    let arrALL = [];
    for (let i of a){
    arr.push(i.length);
    arrALL.push(i);
    arrALL.push(i.length);
    // console.log(typeof i) ;
    }
    let value = arr[0];
    for (let j=0; j<arr.length; j++){
        if(arr[j]<value){ value =arr[j]; }
        
    }
    // console.log(value, 'ronsuppostobe')
    // console.log(arrALL)

    const indeoflowest = arrALL.indexOf(value);
    // console.log('lowest',indeoflowest);
    const namelowest = arrALL[indeoflowest-1];
    return namelowest;
}

const smallestName = findshortestName(heights2);
console.log("The shortest name is: ",  smallestName);