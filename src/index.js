import app from "./app.js";
import sequelize from "./config/database.js";
import "dotenv/config";
await sequelize.sync();

app.listen(process.env.PORT, () =>
  console.log(`Server running on port ${process.env.PORT}`)
);
