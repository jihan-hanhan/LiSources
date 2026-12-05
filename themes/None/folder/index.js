// None.folder
const fs = require("fs")
const path = require("path")
const example = fs.readFileSync(`${__dirname}/index.html`,{encoding:"utf-8"}).toString()
const link = "<a href={{href}}>{{name}}</a><br> \n"

function gen(data){
    try{
        var dir = fs.readdirSync(data.FullPath).filter(item => item !== ".liset.yaml" && item !== ".liset.yml") //读取 忽略liset
        // 生成超链接
        var all_links="<a href=..>..</a><br> \n<a href=.>.</a><br>" //提前添加两个特殊目录
        dir.forEach(item =>{
            all_links = all_links + link.replaceAll("{{href}}",item).replaceAll("{{name}}",item)
        })
        // 填充结果
        return example.replaceAll("{{List}}",all_links).replaceAll("{{Title}}",path.relative(data.Root,data.FullPath))
    }catch(err){
        console.log("%s" , err)
    }
}

module.exports = {
    gen : gen
}