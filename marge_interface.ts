interface Movie{
    name: String;
    lounch_date: string,
}
interface Movie{
    rating: number;
}

const movie1 : Movie = {
    name: "I don't know",
    lounch_date: "08 dec",
    rating: 4.5
}

// this marging can possible in interfaces only but not in type
// so this is main disadvantage