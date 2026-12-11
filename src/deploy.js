const fs = require("fs")
const path = require("path")
const yml = require("js-yaml")
const log = require("./log")

const LISET = [".liset.yml",".liset.yaml"]
const THEME_INDEX = "index.js"
const RELAYS = ["Theme"]
const NORMAL_RELAYS = {"Theme":"None"}

// 独立walk方法
// 检查.liset.yml && .liset.yaml

function walk(root,_path,relays={},depth=0,aim_depth=-1,callback){
    var result = []
    if (depth == aim_depth){
        callback
        return result
    }
    //同步检查文件
    try{
        var dir = fs.readdirSync(_path,{withFileTypes:true})
        var data = []

        dir.forEach(f => {
            if (f.isFile() && LISET.includes(f.name)){
                var settings = read_settings(root,path.join(_path,f.name))
                // 配置继承
                RELAYS.forEach(v => {
                    if(v in settings){
                        relays[v] = settings[v]
                    }
                    else{

                        // if(_path == root){
                        //     throw new Error(`There is no ${v} in root path ${_path}`)
                        // }
                        if(depth == 0){
                            log.error("There is not %s in first setting %s , using normal : %s",v,_path,NORMAL_RELAYS[v])
                            relays[v] = NORMAL_RELAYS[v]
                        }

                        settings[v] = relays[v]  // NOTE:不完善的判断
                    }
                })
                depth += 1 // Notice: 当查找到配置文件时才增加depth
                // 加入结果
                result.push(settings)
            } //判断配置文件
        })

        dir.forEach(f => {
            if (f.isDirectory()){
                var dir_path = path.join(_path,f.name)
                result.push.apply(result,walk(root,dir_path,relays,depth,aim_depth))
            }
        })
    }catch(err){
        throw err
    }
    callback
    return result
}

function read_settings(root,_path){
    /** @type {Record<string, any>} */
    var data = yml.load(fs.readFileSync(_path,"utf-8").toString()) || {}
    //检查(废弃,由继承处理,位于walk中)
    // if(Object.keys(data).indexOf("Theme") == -1){
    //     log.warn("Can not find Theme in %s , Using None",_path)
    //     data["Theme"] = "None"
    // }
    //组装
    data["FullPath"] = path.resolve(path.dirname(_path))
    data["Path"] = path.relative(root,path.dirname(_path)) //拼接基于source的相对路径,方便dist生成
    data["Root"] = path.resolve(root)

    return data
}
function write_html(root,_path,data){ //根路径+source相对路径
    try{
        var file_path = path.join(root,_path)
        fs.mkdirSync(file_path,{recursive:true})
        fs.writeFileSync(path.join(file_path,"/index.html"),data,{encoding:"utf-8",flag:"w"})
        log.info("Writed html at %s",file_path)
    }catch(err){
        log.error("Failed in generating dist : %s",err)
    }
}
function copy_files(dist,data){
    var file_path = path.join(dist,data.Path)
    try{
        fs.readdirSync(data.FullPath,{withFileTypes:true}).forEach(file =>{
            // 过滤LISET
            if(file.isFile()&&LISET.includes(file.name)){
                return
            }
            // 过滤文件夹
            if(file.isDirectory()){
                return
            }
            // 复制
            fs.mkdirSync(file_path,{recursive:true})
            fs.copyFileSync(path.join(data.FullPath,file.name),path.join(file_path,file.name))
            log.info("Copied %s => %s",path.join(data.FullPath,file.name),path.join(file_path,file.name))
        })
    }catch(err){
        log.error("Failed in copying files : %s",err)
    }
}
// deploy
function deploy(root="./",sources="./sources",dist="./dist",themes="./themes") {
    //获取目录信息
    var data = walk(sources,sources)
    // console.log(data)

    //获取主题列表
    // var theme_list = fs.readdirSync(themes,{withFileTypes:true})
    //     .filter(item => item.isDirectory())
    //     .map(item => item.name)
    // console.log(theme_list)

    //处理
    data.forEach(d =>{
        //尝试加载theme
        try{
            var result
            if(fs.existsSync(path.resolve(path.join(themes,d.Theme)))){ //优先检查Theme
                const index = require(path.resolve(path.join(themes,d.Theme,THEME_INDEX)))
                var result = index.gen(d) //发送数据 => html
            }
            else{
                const index = require(`lisources-${d.Theme}`)   //真的会有这个吗
                var result = index.gen(d) //发送数据 => html
            }
            
            // 生成dist
            write_html(path.resolve(dist),d.Path,result)
            // 复制文件
            copy_files(path.resolve(dist),d)
        }catch(err){
            log.warn("Ignored path [ %s ] : %s",d.Path,err)
            return
        }
    })
}

module.exports = {
    deploy : deploy
}