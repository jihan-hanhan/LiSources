// None.mainpage
const fs = require("fs")
const path = require("path")
const matter = require("gray-matter")
const _sd = require("showdown")
const converter = new _sd.Converter()
const folder = require(path.join(__dirname,"../folder/index"))
const mainpage = ["mainpage.md"] // 定义基本文件
const index = fs.readFileSync(`${__dirname}/index.html`).toString()
// 我说依赖乱如麻

function gen(_data){
    var file = fs.readdirSync(_data.FullPath).filter(item => mainpage.includes(item)) // 读取基本文件
    var result = index

    // 理论上应该只有一个file   //  过于粗暴的实现
    file.forEach(f =>{
        var { data , content } = matter(fs.readFileSync(path.join(_data.FullPath,f)))
        // 读取 title
        if("Title" in data){
            result = result.replaceAll("{{Title}}",data["Title"])
        }
        else if ("Title" in _data){
            result = result.replaceAll("{{Title}}",_data["Title"])
        }

        // 读取正文
        result = result.replaceAll("{{Msg}}",converter.makeHtml(content))

        // 获取list
        result = result.replaceAll("{{List}}",folder.get_list(_data,mainpage))
    })

    return result
}

module.exports = {
    gen : gen
}