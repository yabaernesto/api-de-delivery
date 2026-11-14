import { env } from "@/env";

export const authJwt = {
  jwt: {
    secret: env.JWT_SECRET,
    expiresIn: "1d",
  },
};
