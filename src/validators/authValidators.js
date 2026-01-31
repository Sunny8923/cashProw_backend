const { z } = require("zod");

exports.loginSchema = z.object({
  body: z.object({
    identifier: z.string().min(3, "identifier is required"),
    password: z.string().min(4, "password must be at least 4 characters"),
  }),
  query: z.any().optional(),
  params: z.any().optional(),
});
