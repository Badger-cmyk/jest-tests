import { analyzeArray } from "./analyzeArray.js"

describe("Analyze operations", () => {
    test("takes an array and returns an object with average, min, max and length properties and their correct values", () => {
        const arr = [1,8,3,4,2,6]

        expect(analyzeArray(arr)).toStrictEqual({       
            average: 4,
            min: 1,
            max: 8,
            length: 6
        })
    })

    describe("Analyze errors", () => {
        test("throws an error when an empty array is passed", () => {
            expect(() => { 
                analyzeArray()
            }).toThrow(Error)
        })

        test("throws an error when input is not an array", () => {
            expect(() => {
                analyzeArray("not-an-array")
            }).toThrow(Error)
        })

        test("throws an error when there are some non-numbers in the array", () => {
            expect(() => {
                analyzeArray([1, 2, "4", { book: "Red Rising" }, 56])
            }).toThrow(Error)
        })
    })
})