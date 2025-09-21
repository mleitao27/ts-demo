const returnValue = <T>(value: T): T => value

const message = returnValue<string>('Hello world')
const count = returnValue<number>(5)

function fetFirstValueFromArray<T>(array: T[]) {
    return array[0]
}

const FirstValueFromStringArray = fetFirstValueFromArray<string>(['Hello', 'world'])
const FirstValueFromNumberArray = fetFirstValueFromArray<number>([5, 1, 2])

// Promises
const returnPromise = async (): Promise<number> => {
    return 5
}

// Classes
class GenericNumber<T> {
    zeroValue: T
    sum: (x: T, y: T) => T
    
    constructor(zeroValue: T, sum: (x: T, y: T) => T) {
        this.zeroValue = zeroValue
        this.sum = sum
    }
}

const myGenericNumber = new GenericNumber<number>(0, (x: number, y:number) => {
    return x + y
})