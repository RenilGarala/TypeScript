interface IPost{
    name: string,
    age: number,
    role: string
}
interface IUser{
    name: string,
    age: number,
}

const getPostData = async (path:string): Promise<IPost[]>=>{
    const response = await fetch(`www.exmple.com/${path}`);
    return response.json();
}

(async ()=>{
    const response = await getPostData('post');
    console.log(response[0].name);
})()


// 2 way 

const getUserData = async <T>(path : string): Promise<T> => {
    const response = await fetch(`www.exmple.com/${path}`);
    return response.json();
}

(async()=>{
    const response = await getUserData<IUser[]>('getUser');
    console.log(response[0].name);
})();