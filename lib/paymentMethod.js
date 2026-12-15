// KashFlow payment method (GET /paymentmethods/{type}, type = 'invoice' | 'purchase').
// Invoice and purchase PaymentLines store only the method's Id in `Method`;
// this is where its name comes from. Type records which list it came from.
const fields = {
  Id: Number,
  Name: String,
  IsDefault: Boolean,
  Type: String,
};

const indexes = [
  { fields: { Type: 1, Id: 1 }, options: { unique: true, sparse: true } },
];

export default { collection: 'paymentmethods', fields, indexes };
