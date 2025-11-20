const express = require('express');
const router = express.Router();
const {asynchandler} = require('../middlewares/errorHandler');

const items = [
    {
        id : 1,
        name : 'item1'
    },
    {
        id : 2,
        name : 'item2'
    },
    {
        id : 3,
        name : 'item3'
    },
    {
        id : 4,
        name : 'item4'
    }
];

router.get('/items' ,asynchandler(async (req , res)=>{
    res.json(items);
})
);

module.exports = router;