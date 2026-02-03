import express from "express";
import bodyParser from "body-parser";
import user from "./router/user.mjs";
import assignmentsRouter from "./router/assignments.mjs";


const app = express();
const port = 4000;

app.use(bodyParser.json());

app.get("/", (req, res) => {
  return res.send("Hello Teacher!!");
});

app.use("/user", user);
app.use("/assignments", assignmentsRouter);




app.listen(port, () => {
  console.log(`Server is running at the port ${port}`);
});
