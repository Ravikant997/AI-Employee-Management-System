
exports.recommendation = async(req,res)=>{
  const employee = req.body;

  res.json({
    promotion:"Promotion Recommended",
    training:["Leadership","AWS"],
    feedback:"Excellent Performance"
  });
}
