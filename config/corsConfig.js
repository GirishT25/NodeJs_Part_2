const cors = require('cors');

const configureCors = ()=>{
    return cors({
        origin : (origin , callback) =>{
            const allowedOrigin = [
                'http://localhost:3000',
                'http://localhost:3000'
            ]
            if(!origin || allowedOrigin.indexOf(origin) !== -1){
                callback(null , true);
            }
            else{
                callback(new Error('Not allowed cors'));
            }
        },
        methods: ['PUT' , 'DELETE' , 'POST' , 'GET'],
        allowedHeaders : [
            'Content-type',
            'Authorization',
            'Accept-Version'
        ],
        exposedHeaders : ['X Total Count' , 'Total Range'],
        credentials : true,
        preflightcontinue  : false ,
        maxAge : 600,
        optionSuccessStatus : 204
    })
}

module.exports = {
    configureCors
}