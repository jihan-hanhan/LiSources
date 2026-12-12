// None.folder
const fs = require("fs")
const path = require("path")
const example = fs.readFileSync(`${__dirname}/index.html`,{encoding:"utf-8"}).toString()
const link = "<a href={{href}}>{{name}}</a><br> \n"

function gen(data){
    return example
        .replaceAll("{{List}}",get_list(data))
        .replaceAll("{{Title}}",path.relative(data.Root,data.FullPath))
}

// 独立化list
function get_list(data,ignores=[]){
    try{
        var dir = fs.readdirSync(data.FullPath).filter(item => item !== ".liset.yaml" && item !== ".liset.yml") //读取 忽略liset
        // 生成超链接
        var all_links="<a href=..>..</a><br> \n<a href=.>.</a><br>" //提前添加两个特殊目录
        dir.forEach(item =>{
            if(ignores.includes(item)){
                return  // 忽略
            }
            all_links = all_links + link.replaceAll("{{href}}",item).replaceAll("{{name}}",item)
        })
        // 填充结果
        return all_links
    }catch(err){
        console.log("%s" , err)
    }
}

module.exports = {
    gen : gen,
    get_list : get_list
}