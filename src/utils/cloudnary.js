import {v2 as cloudinary} from "cloudinary"
import fs from "fs"

cloudinary.config({
    cloud_name:process.env.ClOUDINARY_CLOUD_NAME,
    api_key:process.env.ClOUDINARY_API_KEY,
    api_secret:process.env.ClOUDINARY_API_SECRET
})

const uploadOnCloudinary= async(localFilePath)=>{
    try {
        if(!localFilePath) return null

        const responce =await cloudinary.uploader.upload(localFilePath, {
            resource_type:"auto"
        })
        // console.log("file is uploaded on cloudinary",responce.url)
        fs.unlinkSync(localFilePath)
        return responce;
    } catch (error) {
        fs.unlinkSync(localFilePath)// remove the locally saved temparory file as the upload operation got failed
        return null;
    }
}

export{uploadOnCloudinary}