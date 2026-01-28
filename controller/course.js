const database=require('../Database/db')
const express=require("express");
const { connect } = require('../Router');
const router=express();

const getcoursedata=async(req,res)=>
{
    const db= await  database.connectDB();
    const result =await db.collection("course").find({}).toArray()
res.send({
    "status": 200,
    "message": result
})
}

const postcoursedata=async(req,res) => {
    try{
        const db=await database.connectDB();
        const result = await db.collection("course").insertOne(req.body);
        if(result.acknowledged==true)
        {
        res.send({
            "status": 400,
             "message": result
        })
    }
        else{
            res.send({
                "status":200,
                "message":"post error try again"
            })
        }
}
    catch{
            res.send({
            "status":200,
            "message":"post error try again"
        })
    }
}

const putcoursedata=async(req,res)=>{
    try{
        const db= await database.connectDB();
        const result = await db.collection("course").updateOne({"name":req.params.name},{$set: req.body});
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
                "message":result
            })
        }
}
    catch{
           res.send({
            "status":200,
            "message":"tuci tension na loo paji, update bhi kr dangey"
           })
    }
}

const deletecoursedata=async(req,res)=> {
    try{
        const db= await database.connectDB();
            const result = await db
      .collection("student").deleteOne({id:parseInt(req.params.id)});
        if(result.acknowledged==true && result.deletedCount>0)
        {
        res.send({
            "status":200,
            "message": "done"
        })
    }
      else { 
        req.send({
           "message": " delete mai error" 
        })
    }  
}
    catch(err){
        req.send({
           "message": " delete mai error" 
        })
        console.log(err)
    }
}

module.exports={getcoursedata,postcoursedata,putcoursedata,deletecoursedata}