// Flu.folder - Directory listing with FluentUI components
const fs = require("fs")
const path = require("path")
const example = fs.readFileSync(`${__dirname}/index.html`,{encoding:"utf-8"}).toString()

// FluentUI icon map by file extension
const ICON_MAP = {
    folder: "folder-20-regular",
    parent: "arrow-up-20-regular",
    file: "file-20-regular",
    // Code
    js: "document-code-20-regular",
    ts: "document-code-20-regular",
    json: "document-code-20-regular",
    html: "document-code-20-regular",
    css: "document-code-20-regular",
    py: "document-code-20-regular",
    // Images
    png: "image-20-regular",
    jpg: "image-20-regular",
    jpeg: "image-20-regular",
    gif: "image-20-regular",
    svg: "image-20-regular",
    webp: "image-20-regular",
    // Documents
    pdf: "document-pdf-20-regular",
    doc: "document-20-regular",
    docx: "document-20-regular",
    txt: "document-text-20-regular",
    md: "document-text-20-regular",
    // Audio/Video
    mp3: "music-note-20-regular",
    wav: "music-note-20-regular",
    mp4: "video-20-regular",
    mov: "video-20-regular",
    // Archives
    zip: "archive-20-regular",
    rar: "archive-20-regular",
    "7z": "archive-20-regular"
}

function getIconName(name, isDir){
    if (isDir) return ICON_MAP.folder
    const ext = path.extname(name).slice(1).toLowerCase()
    return ICON_MAP[ext] || ICON_MAP.file
}

function formatSize(bytes){
    if (bytes === 0) return "—"
    const units = ["B", "KB", "MB", "GB"]
    const i = Math.floor(Math.log(bytes) / Math.log(1024))
    if (i >= units.length) return (bytes / Math.pow(1024, units.length - 1)).toFixed(1) + " TB"
    return (bytes / Math.pow(1024, i)).toFixed(i > 0 ? 1 : 0) + " " + units[i]
}

function gen(data){
    try{
        // 读取目录，过滤 liset 配置
        const entries = fs.readdirSync(data.FullPath,{withFileTypes:true})
            .filter(item => item.name !== ".liset.yaml" && item.name !== ".liset.yml")

        // 分离目录和文件，目录优先
        const dirs = entries.filter(e => e.isDirectory()).sort((a,b) => a.name.localeCompare(b.name))
        const files = entries.filter(e => e.isFile()).sort((a,b) => a.name.localeCompare(b.name))

        // 生成面包屑
        const crumbs = path.relative(data.Root, data.FullPath).split(path.sep).filter(Boolean)
        let breadcrumbHtml = `<a class="crumb" href="../">Home</a>`
        crumbs.forEach((c, i) => {
            const href = "../".repeat(crumbs.length - i)
            breadcrumbHtml += `<span class="crumb-sep">›</span><a class="crumb" href="${href}">${c}</a>`
        })

        // 生成父目录条目
        let rows = `<a class="item-row item-parent" href="../">
            <span class="item-icon" aria-hidden="true"><fluent-icon icon="${ICON_MAP.parent}" /></span>
            <span class="item-name">..</span>
            <span class="item-meta">Parent Directory</span>
            <span class="item-size">—</span>
        </a>`

        // 目录行
        dirs.forEach(d => {
            rows += `<a class="item-row item-dir" href="${encodeURIComponent(d.name)}/">
                <span class="item-icon" aria-hidden="true"><fluent-icon icon="${getIconName(d.name, true)}" /></span>
                <span class="item-name">${d.name}</span>
                <span class="item-meta">Folder</span>
                <span class="item-size">—</span>
            </a>`
        })

        // 文件行
        files.forEach(f => {
            const stat = fs.statSync(path.join(data.FullPath, f.name))
            rows += `<a class="item-row item-file" href="${encodeURIComponent(f.name)}">
                <span class="item-icon" aria-hidden="true"><fluent-icon icon="${getIconName(f.name, false)}" /></span>
                <span class="item-name">${f.name}</span>
                <span class="item-meta">${path.extname(f.name).slice(1).toUpperCase() || "File"}</span>
                <span class="item-size">${formatSize(stat.size)}</span>
            </a>`
        })

        return example
            .replaceAll("{{Title}}", path.relative(data.Root, data.FullPath) || "Home")
            .replaceAll("{{Breadcrumb}}", breadcrumbHtml)
            .replaceAll("{{Rows}}", rows)
            .replaceAll("{{FolderCount}}", dirs.length)
            .replaceAll("{{FileCount}}", files.length)
            .replaceAll("{{TotalCount}}", entries.length)
    }catch(err){
        console.error("[Flu] gen error:", err)
        return `<pre>Error: ${err.message}</pre>`
    }
}

module.exports = {
    gen : gen
}
