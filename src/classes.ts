interface IPerson {
    id: number
    sayMyname(): string
}

class Person {
    readonly id: number
    protected name: string
    private age: number

    constructor (id: number, name: string, age: number) {
        this.id = id
        this.name = name
        this.age = age
    }
    sayMyName() {
        return this.name
    }
}

// Same as above
class PersonRefact {
    constructor (
        readonly id: number,
        protected name: string,
        private age: number
    ) {}
}

class Employee extends Person {
    constructor(id: number, name: string, age: number) {
        super(id, name, age)
    }

    whoAmI() {
        return this.name
    }
}

const person = new Person(1, 'Miguel', 1)