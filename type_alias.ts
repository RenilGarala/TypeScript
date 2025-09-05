type User = {
    firstname: string,
    age: number,
    address?: number | string // can null and | means or (union)
}

const user: User = {
    firstname: "renil",
    age: 20,
    address: "B-701"
}

function login(user: User): User{
    console.log("Login Succesfull");
    return user;
}

console.log(login(user));