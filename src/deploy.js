const fs = require("fs")
const path = require("path")
const yml = require("js-yaml")
const log = require("./log")

const LISET = [".liset.yml",".liset.yaml"]
const THEME_INDEX = "index.js"

// 独立walk方法
// 检查.liset.yml && .liset.yaml
function walk(root,_path){
    var result = []
    //同步检查文件
    try{
        var data = fs.readdirSync(_path,{withFileTypes:true})
        data.forEach(d => {
            var f = path.join(_path,d.name)
            //递归遍历
            if (d.isDirectory()){
                result.push.apply(result,walk(root,f)) //合并遍历结果 传递root
            }// 读取配置文件
            if (d.isFile() && LISET.includes(d.name)){
                log.info("Found setting at %s",_path)
                result.push(read_settings(root,f))
            }
        })
    }catch(err){
        throw err
    }
    return result
}

function read_settings(root,_path){
    var data = yml.load(fs.readFileSync(_path,"utf-8").toString())
    //检查
    if(Object.keys(data).indexOf("Theme") == -1){
        log.warn("Can not find Theme in %s , Using None",_path)
        data["Theme"] = "None"
    }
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
            const index = require(path.resolve(path.join(themes,d.Theme,THEME_INDEX))) //?
            var result = index.gen(d) //发送数据 => html
            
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