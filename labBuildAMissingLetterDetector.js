function fearNotLetter(str) {
    let alphabet = "abcdefghijklmnopqrstuvwxyz";
    let firstLetter = str.at(0);
    let i = 0;
  
    for(let char of alphabet) {
      if(char === firstLetter) {
        let alphaSlice = alphabet.slice(i,i + str.length);
        
        for(let char of alphaSlice) {
          if(str.includes(char)){
            continue;
          }
          return char;
        }
      }
      i++;
    }
  }
  
  
  console.log(fearNotLetter("abcdefghjklmno"));