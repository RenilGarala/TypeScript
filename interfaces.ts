//Interfaces
interface Transaction{
    payer_account_no: number;
    payee_account_no: number;
    amount: number;
}

interface BankAccount{
    account_no: number;
    holder_name: string;
    balance: number;
    transactions: Transaction[];
}

const account: BankAccount = {
    account_no: 101,
    holder_name: "renil",
    balance: 20000,
    transactions: [{
        payer_account_no:101,
        payee_account_no: 102,
        amount: 1000
    }]
}