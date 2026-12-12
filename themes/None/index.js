const path = require("path")
const fs = require("fs")

function gen(data){
    var example
    if (fs.existsSync(path.join(__dirname,data.Type,"index.js"))){
        example = require(path.join(__dirname,data.Type,"index.js"))
    }
    else{
        example = require("./folder/index.js")//默认回环
    }

    var result = example.gen(data)
    return result
}
module.exports = {
    gen : gen
}