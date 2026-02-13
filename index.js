const fs = require('fs');
//fs.writeFile("./a.txt", "abes college is best", (err) => {});
fs.readFile("./a.txt", "utf-8", (err, data) => {
    if (err) {
        console.log("error", err);
    } else {
        console.log(result);
    }

    fs.writeFile("./logAsync.txt", "we are learning async programming (async)", (err) => {
        if (err) { throw err; }
        console.log("logAsync.txt has been saved!");
    });

});