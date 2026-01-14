import { DataTypes } from "sequelize";
import sequelize from "../config/database.js";

const EmailVerification = sequelize.define("EmailVerification", {
  codeHash: {
    type: DataTypes.STRING,
    allowNull: false,
  },
  expiresAt: {
    type: DataTypes.DATE,
    allowNull: false,
  },
});

export default EmailVerification;
