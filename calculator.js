export const calculator = (() => {
    let lastResult

    const add = (a, b) => {
        lastResult = a + b
        return lastResult
    }

    const subtract = (a, b) => {
        lastResult = a - b
        return lastResult
    }

    const multiply = (a ,b) => {
        lastResult = a * b
        return lastResult
    }

    const divide = (a, b) => {
        if(b === 0) throw new Error("Cannot divide by zero")
        lastResult = a / b
        return lastResult
    }

    return { add, subtract, multiply, divide }
})()