const path = require("path")
const fs = require("fs")

function gen(data){
    var example
    if (fs.existsSync(`./${data.Type}/index.js`)){
        example = require(`./${data.Type}/index.js`)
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