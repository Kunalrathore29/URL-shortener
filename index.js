import express from 'express';
import urlRoute from './routes/url.js';
import {connectToMongoDB} from './connect.js';
import URL from './models/url.js';
const app = express();
const PORT = 8000;


connectToMongoDB("mongodb://localhost:27017/short-url")
.then(()=>{
    console.log("database connected")
})
app.use(express.json())
app.use('/url',urlRoute);

app.get('/:shortId',async (req,res)=>{
    const shortId = req.params.shortId;
   const entry= await URL.findOneAndUpdate({
        shortId,
    },{$push:{
            visitedHistory:{
                timestamp:Date.now(),
            },
    }});
    res.redirect(entry.redirectURL);
})

app.get('/',(req,res)=>{
    res.send("hello from server");
})
app.listen(PORT,()=>{
    console.log(`server started at port ${PORT}`);
});


