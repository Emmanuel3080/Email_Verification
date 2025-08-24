
const crypto = require("crypto")

const generateSixDigitsToken = ()=>{
    const number = crypto.randomInt(0, 1_000_000)
    return number.toString().padStart(6 , "0")
    
}

module.exports = generateSixDigitsToken