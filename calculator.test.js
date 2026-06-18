import { calculator } from "./calculator.js"

describe("Calculator operations", () => {
    test("Adds two numbers correctly", () => {
        expect(calculator.add(2,5)).toBe(7)
    })

    test("Subtracts two numbers correctly", () => {
        expect(calculator.subtract(8,5)).toBe(3)
    })

    test("Multiplies two numbers correctly", () => {
        expect(calculator.multiply(404,5)).toBe(2020)
    })

    describe("Division", () => {
        test("Divides two numbers correctly", () => {
            expect(calculator.divide(20,5)).toBe(4)
        })

        test("Throws an error when dividing by zero", () => {
            expect(() => { 
                calculator.divide(2,0)
            }).toThrow("Cannot divide by zero")
        })
    })
})