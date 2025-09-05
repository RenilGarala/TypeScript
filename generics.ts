//generic use to accept all data type without loosing type information

// basic
function logArgument<T>(arg: T): T{
    console.log(arg);
    return arg;
}

console.log(logArgument([1,2,3]));

//get oldest person
interface Age{
    age: number;
}
interface players{
    name: string;
    age: number;
}

const players : players[] = [
    {name : 'renil', age : 20},
    {name : 'john', age : 19}
]

function getOldest<T extends Age>(arg: T[]): T{
    return arg.sort((a,b)=> b.age - a.age)[0];
}

console.log(getOldest(players));