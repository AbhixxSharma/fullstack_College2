
// Part1 Create an HTTp srever using only NOdes js core modules (no express ,no npm packages).
// the server must run 

// GEt 
const http=require(http);
const fs=require(fs);
const url=require(url);
const path=require(path);
const visitorlog=path.join(__dirname,"visitor.log");
const backuplog=path.join(__dirname,"backup.log");
const server=http.createServer((req,res)=>{
    const parsedUrl=url.parse(req.url,true);
    const pathname=parsedUrl.pathname;
    if(pathname==="/updateuser"){
        const logentry=`${new Date().toString}`
        fs.appendFile(visitorlog,logentry,(err)=>{
            if(err){
                
                return res.end("error found")
            }
            res.end("logged succesfully")
        }
        )
    }
    if(pathname==="/savelog"){
        fs.readFile(visitorlog,(err,data)=>{
            if(err){
                return res.end("error found")
            }
            return data;

        })

    }
    if(pathame==="/backuplog"){
        fs.writeFile(backuplog,visitorlog,(err)=>{
            if(err){
                return res.end("error found");
            }
             res.end("backup succesfully")
        })
    }
    if(pathname==="/clearlog"){
        fs.writeFile(visitorlog,'',(err)=>{
            if(err){
                return res.end("error found")
            }
            res.end("logged clear succesfully")
        })
    }
server.listen(3000,()=>{
    console.log("sever running succesfully at http://localhost:3000/")
})

})


