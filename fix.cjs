const fs = require('fs');
let c = fs.readFileSync('src/data/foodData.ts', 'utf8');
c = c.replace(/preparationTime:\s*"(\d+)[^"]*"/g, 'preparationTime: $1');
c = c.replace(/isVeg:\s*(true|false),/g, 'isVeg: $1,\n    isSpicy: false,');
fs.writeFileSync('src/data/foodData.ts', c);
