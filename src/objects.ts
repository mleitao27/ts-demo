// Type
type Order = {
    productId: string
    price: number
}

type User = {
    firstName: string
    age: number
    email: string
    password?: string
    orders: Order[]
    register(): string
}

const user: User = {
    firstName: 'Miguel',
    age: 28,
    email: 'miguelsl@goparity.com',
    password: '1234',
    orders: [{ productId: '1', price: 200 }],
    register() {
        return '2'
    }
}

user.password

const printLog = (message: string) => {}

printLog(user.password!)

// Unions
type Author = {
    books: string[]
}

const author: Author & User = {
    firstName: 'Miguel',
    age: 28,
    email: 'miguelsl@goparity.com',
    password: '1234',
    orders: [],
    books: ['1'],
    register() {
        return '2'
    }
}

// Interface
interface UserInterface {
    readonly firstName: string
    email: string
    login(): string
}

const emailUser: UserInterface = {
    email: 'miguelsl@goparity.com',
    firstName: 'Miguel',
    login() {
        return '3'
    }
}

interface AuthorInterface {
    books: string []
}

const newAuthor: UserInterface & AuthorInterface = {
    email: 'miguelsl@goparity.com',
    firstName: 'Miguel',
    books: [],
    login() {
        return '3'
    }
}

type Grade = number | string
const grade: Grade = 1