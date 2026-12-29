// The input of the assess_case action, described once for the page's action and the bridge's action.
// Today's date is never an input: the site's clock is used, so a model cannot get it wrong.
export const CASE_SCHEMA = {
  type: "object",
  additionalProperties: false,
  required: ["txnDate", "amountInr", "bankType", "scenario"],
  properties: {
    txnDate: { type: "string", format: "date", description: "The date the money left the account, YYYY-MM-DD. Ask the visitor; never guess it." },
    amountInr: { type: "number", minimum: 1, description: "The amount lost in rupees. Ask the visitor." },
    bankType: { type: "string", enum: ["commercial", "small_finance", "payments", "regional_rural", "local_area", "cooperative", "unsure"], description: "The kind of bank. 'commercial' means a public or private sector bank, including SBI." },
    scenario: { type: "string", enum: ["coerced", "stolen_credentials", "bank_fault", "voluntary", "unsure"], description: "coerced: pressured or scared into sending it, such as a fake police call. stolen_credentials: someone used the visitor's card, UPI or login without approval. bank_fault: the bank's own mistake. voluntary: the visitor paid willingly for something fake. unsure: they do not know." },
    accountKind: { type: "string", enum: ["savings", "ppi", "current_msme", "current_individual_small", "current_other", "credit_card_upto_5l", "credit_card_above_5l"], description: "The account or card type. Optional." },
    reportedToBankOn: { type: "string", format: "date", description: "The date the visitor reported to the bank, if they did. Optional." },
    reportedTo1930On: { type: "string", format: "date", description: "The date the visitor reported to 1930 or cybercrime.gov.in, if they did. Optional." },
    alertReceivedOn: { type: "string", format: "date", description: "Only for transactions before 2027-01-01: the date the visitor received the bank's message about it. Optional." },
    recoveredInr: { type: "number", minimum: 0, description: "Money already recovered, in rupees. Optional." },
    isIndividual: { type: "boolean", description: "True for an individual or sole proprietor. Defaults to true." },
    priorCompensation: { type: "boolean", description: "True if the visitor already received the small-value compensation from any bank." },
  },
};
