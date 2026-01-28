const express=require("express")
const router=express.Router();

const tc=require('../controller/teacher')

const st=require('../controller/student')

const cr=require('../controller/course')

router.get("/getdata",st.getstudentdata)
router.post("/postdata",st.poststudentdata)
router.put("/putdata/:id",st.putstudentdata)
router.delete("/deletedata/:id",st.deletestudentdata)

router.get("/gettcdata",tc.getteacherdata)
router.post("/posttcdata",tc.postteacherdata)
router.put("/puttcdata/:name",tc.putteacherdata)
router.delete("/deletetcdata/:name",tc.deleteteacherdata)

router.get("/getcrdata",cr.getcoursedata)
router.post("/postcrdata",cr.postcoursedata)
router.put("/putcrdata/:name",cr.putcoursedata)
router.delete("/deletecrdata/:name",cr.deletecoursedata)


module.exports=router