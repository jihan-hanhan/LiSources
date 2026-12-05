fs.readdir(_path,(err,data)=>{
    if (err) throw err
    //检查文件,寻找目录与.liset
    data.forEach(d =>{
        var f = path.join(_path,d)

        fs.stat(f,(err , stats) => {
            if(err) throw err
            //遍历
            if (stats.isDirectory()){
                result.push.apply(result,walk(f))
            }
            
            if (stats.isFile()){
                if (LISET.indexOf(d) > -1){ // 读取配置文件
                    result.push(read_settings(f))
                }
            }
        })
    })
})