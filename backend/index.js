const express = require('express');
const cors = require('cors');
require("dotenv").config();

const connectDB = require("./db");
const routes = require("./routes");

const app = express();

app.use(express.json());
app.use(cors());

app.use("/api", routes);

connectDB().then(() => {
    const PORT = process.env.PORT || 5000;
    app.listen(PORT, () => {
        console.log(`Server is running on port ${PORT}`);
    });
}).catch((error) => {
    console.error("Failed to connect to the database:", error);
});