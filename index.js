import { LMStudioClient } from "@lmstudio/sdk";
import express from "express";
import cors from "cors";
const client = new LMStudioClient();
const model = await client.llm.model("qwen/qwen3-4b-2507");


const app = express()
const port = 3000


app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));


app.get('/', (req, res) => {
  res.send('Hello World!')
})

app.post("/", async (req, res)=>{
    try{
        const data = req.body.params;
    
        if(data && data.search){
            const search = data.search;

            const result = await model.respond(search);
            res.json(
                {
                    success: true, 
                    response: result 
                }
            );
        }
    }
    catch(e) {
        res.status(500).json({ error: "Внутренняя ошибка сервера" });
    }
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})