import express from "express";
// import { router } from "./routes.js";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());// permitindo que o express entenda requisições com json
//app.use(router);

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

export default app;
