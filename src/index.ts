import express, { Express } from "express";
import { PORT } from "./secrets";
import rootRouter from "./routes";
import { PrismaClient } from "./generated";
import { errorMiddleware } from "./middlewares/errors";

const app: Express = express();

app.use(express.json());
app.use("/api", rootRouter);

export const prismaClient= new PrismaClient({
    log: ['query']
}).$extends({
  result: {
    address: {
      formattedAddress: {
        needs: {
          lineOne: true,
          lineTwo: true,
          city: true,
          country: true,
          pincode: true
        },
        compute: (address)=>{
          return `${address.lineOne}, ${address.lineTwo}, ${address.city}, ${address.country} - ${address.pincode}`;
        }
      }
    }
  }
});

app.use(errorMiddleware);

app.listen(PORT, () => {
  console.log("App is running at http://localhost:3000");
});
