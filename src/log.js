const util = require("util")
const pc = require("picocolors")
const moment = require("moment")

function time(){
    const time = pc.magenta(moment().format("hh:mm").toString())
    return `[${time}]:`
}
function formator(...data){
    var str = util.format(...data)

    // if (!(str.slice(-2)=="\n")){
    //     str = str + "\n"
    // }
    
    return str
}

function info(...data){
    console.log(time()+formator(...data))
}

function warn(...data){
    console.warn(time()+pc.yellowBright(formator(...data)))
}

function error(...data){
    console.error(time()+pc.redBright(formator(...data)))
}

module.exports = {
    info : info,
    warn : warn,
    error : error
}