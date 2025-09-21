interface MathFunc {
    (x: number, y: number): number
}

const sum: MathFunc = (x: number, y: number): number => {
    return x + y
}

const sub: MathFunc = (x, y) => {
    return x - y
}

const value = sum(1, 2)

const log = (message: string): void => {
    console.log('message')
}
