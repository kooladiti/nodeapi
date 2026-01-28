const database=require('../Database/db')
const { ObjectId } = require("mongodb");

const getstudentdata=async(req,res)=>
{
const db = await database.connectDB();
const result = await db.collection("student").find({}).toArray()
res.send({
    "status": 200,
    "message": result
})
}

const poststudentdata=async(req,res) => {
    try{
        const db=await database.connectDB();
        const result = await db.collection("student").insertOne(req.body);
        if(result.acknowledged==true)
        {
        res.send({
            "status": 400,
             "message": req.body
        })
    }

    else{
            res.send({
            "status":200,
            "message":"post error try again"
        })
    }
}
    catch(err){
        res.send({
            "status":500,
            "message":"Something went wrong"+err
        })
    }
}

const putstudentdata= async(req,res)=>{
    try{
        const db=await database.connectDB();
        const result = await db.collection("student").updateOne({id: new ObjectId(req.params.id)},{$set: req.body});
        if(result.acknowledged==true && result.matchedCount>0)
        {
           res.send({
            "status":400,
            "message": req.query.id,
            "body" : req.body
           })
    }
    else{
           res.send({
            "status":200,
            "message":"tuci tension na loo paji, update bhi kr dangey"
           })
    }
}
    catch(err){
        res.send({
            "message":"Record not found, please try again with different name"
        })
    }
}


const deletestudentdata = async (req, res) => {
  try {
    const db = await database.connectDB();

    const result = await db
      .collection("student").deleteOne({id:parseInt(req.params.id)});

    if (result.deletedCount === 1) {
      return res.send({
        status: 200,
        message: "Deleted permanently",
      });
    } else {
      return res.status(404).send({
        status: 404,
        message: "Student not found",
      });
    }
  } catch (err) {
    res.status(500).send({
      status: 500,
      message: "Delete failed: " + err,
    });
  }
};


module.exports={getstudentdata,poststudentdata,putstudentdata,deletestudentdata}