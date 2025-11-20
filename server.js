const express = require('express');
const app = express();
require('dotenv').config();
const  {configureCors} = require('./config/corsConfig');
const { requestLogger, addTimeStamp } = require('./middlewares/customMiddleware');
const { globalErrorHandler } = require('./middlewares/errorHandler');
const { createBasicLimiter } = require('./rate_Limiter');
const { urlVersion } = require('./urlVersioning');
const itemsRoutes = require('./routes/itemRoutes');

const PORT = process.env.PORT || PORT;

app.use(requestLogger);
app.use(addTimeStamp);
app.use(globalErrorHandler); 

app.use(urlVersion('v1'));
app.use('/api/v1',itemsRoutes);
app.use(createBasicLimiter);   
app.use(express.json());            
app.use(configureCors());   

app.listen(PORT , ()=>{
    console.log(`Server is listening on the ${PORT}`);
})


