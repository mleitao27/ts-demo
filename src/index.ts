// Basic types
let age: number = 5
const firstName: string = 'Miguel'
const isValid: boolean = true
let idk: any = 5

idk = '21'
idk = false

// Arrays
const ids: number[] = [1, 2, 3, 4, 5]
const booleans: boolean[] = [true, false, true]
const names: string[] = ['Miguel', 'Leitão']

// Tuples
const person: [number, string] = [1, 'Miguel']
const people: [number, string][] = [
    [1, 'Miguel'],
    [2, 'Leitão']
]

// Intersections
const productId: string | number | boolean = false

// Enums
enum Direction {
    Up = 1,
    DOwn = 2,
    Left = 'Left'
}


// Type Assertion
const productName: any = 'Hat'
// const itemId = productName as string
const itemId = <string>productName

const direction = Direction.Up
console.log(direction)