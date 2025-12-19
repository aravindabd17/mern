const multer=require("multer");
const path=require("path");

const storage=multer.diskStorage({
    destination:(req,file,cb)=>{
        cb(null,"uploads")
    },
    filename:(req,file,cb)=>{
        cb(null,Date.now()+path.extname(file.originalname));
    }
})
const fileFilter=(req,file,cb)=>{
    if(file.mimetype==="image/jpeg" || file.mimetype==="image/jpg" || file.mimetype==="image/png" || file.mimetype==="image/webp")
    {
        cb(null,true);
    }
    else 
        cb("Invalid File Type",false);
}
const upload=multer({storage,fileFilter});
module.exports=upload;