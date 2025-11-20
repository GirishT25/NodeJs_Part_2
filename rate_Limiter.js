const {rateLimit} = require('express-rate-limit');

const createBasicLimiter = (message , time)=>{
    return rateLimit({
        max : message,
        windowMs : time,
        message : "Too many requests",
        standardHeaders : true,
        legacyHeaders : false
    })
}

module.exports = {
    createBasicLimiter
}