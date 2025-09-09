const crypto = require("crypto");

// Character set (no vowels)
const CHARSET = "BCDFGHJKLMNPQRSTVWXYZ1234567890";

// Generate cryptographically secure random string
function generateRandomString(length) {
  const result = [];
  const charsetLength = CHARSET.length;

  // We will generate enough random bytes
  while (result.length < length) {
    const bytes = crypto.randomBytes(length * 2); // extra to reduce bias
    for (const byte of bytes) {
      if (result.length >= length) break;
      // Accept byte only if within charset range to avoid modulo bias
      if (byte < 256 - (256 % charsetLength)) {
        result.push(CHARSET[byte % charsetLength]);
      }
    }
  }

  return result.join("");
}

// Calculate check digit (mod-36)
// function calculateCheckDigit(base17) {
//   const ALPHANUM = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
//   let sum = 0;
//   for (const ch of base17) {
//     const idx = ALPHANUM.indexOf(ch);
//     if (idx === -1) throw new Error(`Invalid character for check digit: ${ch}`);
//     sum += idx;
//   }
//   return ALPHANUM[sum % 36];
// }

function calculateCheckDigit(scidMinusCheckDigit) {
    let checkDigit = 0;
    
    // iterate all characters of the SCID
    for (let i = 0; i < scidMinusCheckDigit.length; i++) {
        let currentCharacter = 0;
        
        // try to parse the value of the current character as an integer
        const parsedInt = parseInt(scidMinusCheckDigit[i]);
        
        if (!isNaN(parsedInt)) {
            // if current character is an integer
            currentCharacter = parsedInt;
        } else {
            // if current character is not an integer, convert the character to its Unicode code
            currentCharacter = scidMinusCheckDigit[i].charCodeAt(0);
        }
        
        // SUM all integers along with adding weight to each number using its index
        checkDigit += currentCharacter * (i + 1);
    }
    
    // calculate modulo 11 check digit from the SUM
    checkDigit = checkDigit % 11;
    
    // use a check digit of "A" where the check digit has double digits
    if (checkDigit >= 10) {
        return "A";
    }
    
    return checkDigit.toString();
}

// Generate SCID
function generateSCID(healthIdentityCode, entityId) {
  if (!/^[123]$/.test(healthIdentityCode)) {
    throw new Error("HealthIdentityCode must be 1, 2, or 3");
  }
  if (!/^[A-Z0-9]{5}$/.test(entityId)) {
    throw new Error("Entity ID must be exactly 5 alphanumeric chars");
  }

  const randomPart = generateRandomString(11);
  console.log("Random Part:", randomPart);
  const base17 = healthIdentityCode + entityId + randomPart;
  const checkDigit = calculateCheckDigit(base17);
  console.log("Check Digit:", checkDigit);

  const scid = base17 + checkDigit;

  if (!/^[123][A-Z0-9]{17}$/.test(scid)) {
    throw new Error("Generated SCID does not match required regex");
  }

  return scid;
}


const genSCID = generateSCID("2", "XFB0D");
console.log("Generated SCID:", genSCID);
