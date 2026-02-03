/* Task -1:
Find the lowest number in the array below.
const heights2 = [167, 190, 120, 165, 137] */

const heights2 = [167, 190, 120, 165, 137]
const lowestNumber = findlowestNumber(heights2);
console.log("The lowest number is: " + lowestNumber);

function findlowestNumber(arr) {
    let lowest = arr[0];
    for(let i=0; i<arr.length; i++){
        if(arr[i] < lowest){
            lowest = arr[i];
            }

    }
    return lowest;
}

