export function caesarCipher(string, shift){
    if(string === "") return ""
    if(typeof string !== "string") throw new Error("The text must be of string type")
    if(typeof shift !== "number") throw new Error("The shift value must be a number")

    let newString = "";
    
    for(let i = 0; i < string.length; i++){
        const code = string[i].charCodeAt(0)

        if(code >= 65 && code <= 90){
            const position = code - 65
            const newCode = ((((position + shift) % 26) + 26) % 26 ) + 65
            newString += String.fromCharCode(newCode)
        }
        else if(code >= 97 && code <= 122){
            const position = code - 97
            const newCode = ((((position + shift) % 26) + 26) % 26 ) + 97
            newString += String.fromCharCode(newCode)
        }
        else {
            newString += string[i]
        }
    }

    return newString
}


