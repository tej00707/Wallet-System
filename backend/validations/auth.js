const { z } = require("zod");

const signupSchema = z.object({
  username: z.string().min(1, "Username cannot be empty"),
  password: z.string().min(6, "Password must be at least 6 characters")
});

const signinSchema = z.object({
  username: z.string().min(1, "Username cannot be empty"),
  password: z.string().min(1, "Password cannot be empty")
});

module.exports = {
  signupSchema,
  signinSchema
};
