let numbers: number[] = [1,2,3,4];

function getSum(numbers: number[]){
    return numbers.reduce((acc, item)=>{
        return acc+item;
    },0);
}

console.log(getSum(numbers));
