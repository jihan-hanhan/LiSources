const fs = require("fs")
const path = require("path")
const log = require("./log")

function init(sources="./sources",dist="./dist",themes="./themes"){
    // Check The Path   
    check_create_path(sources)
    check_create_path(dist)
    check_path(themes)
}

function check_create_path(_path) {
    try{
        fs.accessSync(_path)
    }catch(err){
        fs.mkdirSync(_path)
        log.warn("Created %s",_path)
    }
}
function check_path(_path){
    try{
        fs.accessSync(_path)
    }catch(err){
        console.error("There is not %s",path.resolve(_path))
        throw new Error("Failed on cheking path")
    }
}

module.exports = {
    init : init
}