const jwt = require("jsonwebtoken");
const { JWT_SECRET } = require("../config");

const authMiddleware = (req , res , next) => {
    const authHeader = req.headers.authorization;


    if(!authHeader){
        return res.status(401).json({
            message : "Authorization header missing"
        })
    }

    const token = authHeader.split(" ")[1];

    try{
        const decoded = jwt.verify(token , JWT_SECRET);
        req.userId = decoded.userId;
        next();
    }
    catch(error){
        return res.status(401).json({
            message : "Invalid token"
        })
    }
}

module.exports = authMiddleware;