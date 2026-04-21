const jwt = require('jsonwebtoken');

const authenticate = (req,res,next) =>{
    const token = req.header("Authorization")?.replace('Bearer','');
    if(!token){
        return res.status(401).send({message: "no token available"})
    }
    try{
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        req.userId = decoded.id;
        next();
    }catch(e){
        res.status(400).send({message: e.message});
    }
}

module.exports = authenticate; //for connect to MongoDB jab id. Jomnam user login