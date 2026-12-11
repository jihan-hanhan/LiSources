const init = require("./src/init")
const deploy = require("./src/deploy")
const log = require("./src/log")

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
deploy : Generate dist
init   : Initialize div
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
        break;
    default:
        console.log(HELP)
}
