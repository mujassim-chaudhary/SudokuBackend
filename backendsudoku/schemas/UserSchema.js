// import mongoose from "mongoose";
// import bcrypt from "bcryptjs";

// let userSchema = new mongoose.Schema({
//    username: {
//     type: String, 
//     required: true, 
//     unique: true 
//    },
//    password: {
//     type: String,
//     required: true
//    }
// });



// // Hash password before saving
// userSchema.pre("save", async function (next) {
//   if (!this.isModified("password")) return next();
//   try {
//     const salt = await bcrypt.genSalt(10);
//     this.password = await bcrypt.hash(this.password, salt);
//     next();
//   } catch (err) {
//     next(err);
//   }
// });

// // Method to compare password during login
// userSchema.methods.comparePassword = async function (password) {
//   return bcrypt.compare(password, this.password);
// };

// export default userSchema;

import mongoose from "mongoose";
import bcrypt from "bcryptjs";

let userSchema = new mongoose.Schema({
   username: {
    type: String, 
    required: true, 
    unique: true 
   },
   password: {
    type: String,
    required: true
   }
});

// FIXED pre-save hook
userSchema.pre("save", async function () {
  if (!this.isModified("password")) return;

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// compare method
userSchema.methods.comparePassword = async function (password) {
  return bcrypt.compare(password, this.password);
};

export default userSchema;
