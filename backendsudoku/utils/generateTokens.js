// import jwt from "jsonwebtoken";
// import { jwtConfig } from "../config/jwt.js";

// const generateTokens = (id) => {

//   ACCESS_SECRET=access_secret_123456
// JWT_REFRESH_SECRET=refresh_secret_123456

//   const accessToken = jwt.sign({ id }, process.env.JWT_SECRET, {
//     expiresIn: jwtConfig.accessTokenExpiry,
//   });

//   const refreshToken = jwt.sign({ id }, process.env.JWT_REFRESH_SECRET, {
//     expiresIn: jwtConfig.refreshTokenExpiry,
//   });

//   return { accessToken, refreshToken };
// };

// export default generateTokens;


import jwt from "jsonwebtoken";

const generateTokens = (userId) => {
  if (!process.env.ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET) {
    throw new Error("JWT secrets are missing");
  }

  const accessToken = jwt.sign(
    { id: userId },
    process.env.ACCESS_SECRET,
    { expiresIn: "15m" }
  );

  const refreshToken = jwt.sign(
    { id: userId },
    process.env.JWT_REFRESH_SECRET,
    { expiresIn: "7d" }
  );

  return { accessToken, refreshToken };
};

export default generateTokens;

