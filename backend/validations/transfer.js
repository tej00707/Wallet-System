const { z } = require("zod");

const transferSchema = z.object({
  to: z.string().min(1, "Recipient username is required"),
  amount: z.number().positive("Amount must be greater than zero")
});

module.exports = {
  transferSchema
};
