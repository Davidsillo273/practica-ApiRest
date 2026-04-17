/*
Campos:
    name
    lastName
    birthdate
    email
    phone
    password
    isVerified
    loginAttempts
    timeOut
*/

import { Schema, model } from "mongoose";

const customerSchema = new Schema(
  {
    name: { type: String },
    lastName: { type: String },
    birthdate: { type: Date },
    email: { type: String },
    password: { type: String },
    phone: {type: String},
    address: {type: String},
    isVerified: { type: Boolean },
    loginAttemps: { type: Number },
    timeOut: { type: Date },
  },
  {
    timestamps: true,
    strict: false,
  },
);

export default model("Customers", customerSchema);
