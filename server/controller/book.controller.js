const {Book}=require("../models/book.model")

const handleBookStoreController= async (req,res)=>{
    try{
        const body=req.body;

        if(!body.BookName || !body.BookTitle || !body.Author || !body.SellingPrice || !body.PublishDate ){
            return res.status(400).json({Message: "All fields are required",Success:false});
        }


        const bookAdd = await Book.insertOne(body);
        if(bookAdd){
            return res.status(201).json({Message: "data created successfully",Success:true,Id:bookAdd?._id});
        }

        console.log("bookadd",bookAdd);

    }
    catch(error){
        return res.status(500).json({Message: error.message,Success:true});
    }
    


};


const handleBookListController = async (req,res)=>{
    try {
        const bookList=await Book.find({});
        return res.status(201).json({Message: "All books fetched successfully" ,Success:true, TotalCount:bookList.length,BookList:bookList});

    } catch (error) {
        return res.status(400).json({Message:error,Success:false});
    }
}

const handleBookDeleteController = async(req,res)=>{
    const body=req.body
    try {
        const deleted = await Book.deleteOne({_id:body.Id})
        console.log(deleted)
        if(deleted.acknowledged){
            return res.json({Message: "Book deleted successfully" ,Success:true});
        }
    } catch (error) {
        return res.status(400).json({Message:error,Success:false});

    }
}

module.exports = {handleBookStoreController,handleBookListController,handleBookDeleteController}
