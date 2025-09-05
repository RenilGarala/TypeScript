//Interfaces
interface Book{
    name: string;
    price: number;
}

interface EBook extends Book{
    filesize: number,
    format: string,
}

const book1: EBook = {
    name: "Atomic Habits",
    price: 500,
    filesize: 300,
    format: "mp4"
}