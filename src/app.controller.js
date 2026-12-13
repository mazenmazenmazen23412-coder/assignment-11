import { globalErrorHandler, NotFoundException } from "../utils/response/error.response.js";
import { connection } from "./db/connection.js";
import { authRouter,messageRouter,userRouter } from "./modules/index.js";
const bootstrap = async (app, express) => {
    app.use(express.json())
    app.get('/', (req, res) => {
        console.log("welcome");
    })
    await connection()
    app.use("/api/v1/auth",authRouter)
    app.use("/api/v1/message",messageRouter)
    app.use("/api/v1/user",userRouter)
app.use(globalErrorHandler)
app.all("/{*any}", (req, res) => {
res.status(404).json({
    message: "Not Found"
});
});
}
export default bootstrap