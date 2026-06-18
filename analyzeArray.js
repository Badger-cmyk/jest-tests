export function analyzeArray(numbers){
    if(!Array.isArray(numbers)) throw new Error("Input must be an array")
    if(numbers.length === 0) throw new Error("The array must have some numbers")
    if(!numbers.every((number) => typeof number === "number")) throw new Error("All the elements must be numbers")

    let sum = 0
    let min = numbers[0]
    let max = numbers[0]

    for(let i = 0; i < numbers.length; i++){
        sum += numbers[i]

        if(numbers[i] < min){
            min = numbers[i]
        }

        if(numbers[i] > max){
            max = numbers[i]
        }
    }
     
    const average = sum/numbers.length
    
    return {
        'average': average,
        'min': min,
        'max': max,
        'length': numbers.length
    }
}