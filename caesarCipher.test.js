import { caesarCipher } from "./caesarCipher.js"

describe("Cipher operations", () => {
    test("returns a new correct letter after applying a shift", () => {
        expect(caesarCipher("A", 3)).toBe("D")
    })

    test("wraps from z to a in lowercase", () => {
        expect(caesarCipher("xyz", 3)).toBe("abc")
    })

    test("wraps from z to a in uppercase", () => {
        expect(caesarCipher("XYZ", 3)).toBe("ABC")
    })

    test("wraps correctly with large positive shifts", () => {
        expect(caesarCipher("abc", 30)).toBe("efg")
    })

    test("the shifted lettercase follows the original lettercase", () => {
        expect(caesarCipher("HeYa", 3)).toBe("KhBd")
    })

    test("keeps punctuations, spaces and non-alphabetical characters intact", () => {
        expect(caesarCipher("Hello, World!", 3)).toBe("Khoor, Zruog!")
    })

    test("wraps correctly with negative shifts", () => {
        expect(caesarCipher("abc", -3)).toBe("xyz")
    })

    test("wraps correctly with large negative shifts", () => {
        expect(caesarCipher("xyz", -30)).toBe("tuv")
    })

    test("returns the same string when the shift is 0", () => {
        expect(caesarCipher("Hello", 0)).toBe("Hello")
    })

    test("returns the same string when the shift is 26", () => {
        expect(caesarCipher("Hello", 26)).toBe("Hello")
    })

    test("returns an empty string if the input string is empty", () => {
        expect(caesarCipher("", 4)).toBe("")
    })
    
    describe("Cipher errors", () => {
        test("throws an error when string is not of type String", () => {
            expect(() => {
                caesarCipher(2, 3)
            }).toThrow(Error)
        })
        test("throws an error when shift is not of type Number", () => {
            expect(() => {
                caesarCipher("Hello World!", "4")
            }).toThrow(Error)
        })
    })
})