import express from "express";

import cookieParser from "cookie-parser";
import customerRoutes from "./src/routes/customersRoute.js";
import registerCustomer from "./src/routes/auth/registerCustomersRoute.js";
import loginCustomerRoutes from "./src/routes/auth/loginCustomersRoute.js";
import logoutRoutes from "./src/routes/auth/logoutCustomersRoute.js";

//Ejecutar express
const app = express();

app.use(cookieParser());

app.use(express.json());

app.use("/api/customers", customerRoutes);
app.use("/api/registerCustomers", registerCustomer);
app.use("/api/loginCustomers", loginCustomerRoutes);
app.use("/api/logout", logoutRoutes);

export default app;