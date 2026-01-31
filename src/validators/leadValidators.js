const { z } = require("zod");

const ProductType = z.enum([
  "Personal_Loan",
  "Business_Loan",
  "Home_Loan",
  "Property_Loan",
  "Overdraft_Limit",
  "New_Car_Loan",
  "Used_Car_Loan",
  "Machinery_Loan",
  "Education_Loan",
  "Credit_Card",
]);

const LeadStatus = z.enum([
  "New",
  "In_Process",
  "Approved",
  "Rejected",
  "Disbursed",
]);

const LeadType = z.enum(["Self", "Referral"]);

exports.createLeadSchema = z.object({
  body: z
    .object({
      type: LeadType.optional(),
      name: z.string().min(2, "name is required"),

      referredBy: z.string().optional().nullable(),
      amount: z.number().optional().nullable(),
      product: ProductType.optional().nullable(),
      status: LeadStatus.optional(),

      contactPhone: z.string().optional().nullable(),
      contactEmail: z.string().email("invalid email").optional().nullable(),
    })
    .refine(
      (data) =>
        data.type !== "Referral" || data.contactPhone || data.contactEmail,
      {
        message: "Referral lead must have contactPhone or contactEmail",
        path: ["contactPhone"],
      },
    ),

  query: z.any().optional(),
  params: z.any().optional(),
});

exports.updateLeadStatusSchema = z.object({
  body: z.object({
    status: LeadStatus,
  }),
  params: z.object({
    id: z.string().min(5),
  }),
  query: z.any().optional(),
});
