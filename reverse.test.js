import { reverse } from "./reverse.js"

describe("reverse", () => {
		test("reverses a string with multiple words", () => {
        	expect(reverse("Welcome home")).toBe("emoh emocleW")
		})

		test("reverses a single word", () => {
        	expect(reverse("Book")).toBe("kooB")
		})
		test("returns an empty string for an empty input", () => {
		expect(reverse("")).toBe("")
		})

})
