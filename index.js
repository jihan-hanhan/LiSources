const init = require("./src/init")
const deploy = require("./src/deploy")
const log = require("./src/log")
const { match } = require("assert")

const VERSION = "0.0.1"
const LOGO = `
██╗     ██╗███████╗ ██████╗ ██╗   ██╗██████╗  ██████╗███████╗███████╗ 
██║     ██║██╔════╝██╔═══██╗██║   ██║██╔══██╗██╔════╝██╔════╝██╔════╝ 
██║     ██║███████╗██║   ██║██║   ██║██████╔╝██║     █████╗  ███████╗ 
██║     ██║╚════██║██║   ██║██║   ██║██╔══██╗██║     ██╔══╝  ╚════██║ 
███████╗██║███████║╚██████╔╝╚██████╔╝██║  ██║╚██████╗███████╗███████║ 
╚══════╝╚═╝╚══════╝ ╚═════╝  ╚═════╝ ╚═╝  ╚═╝ ╚═════╝╚══════╝╚══════╝ 
Version[${VERSION}]
`
const HELP = `
Commands:
deploy :
init   :
`

//不完善的cli
var args = process.argv.slice(2)

switch (args[0]){
    case 'deploy':
        log.info(LOGO)
        init.init()
        deploy.deploy()
        log.info("Task Finished")
        log.info("BYE!")
        break;
    case "init":
        log.info(LOGO)
        init.init()
        log.info("BYE!")
    default:
        console.log(HELP)
}
