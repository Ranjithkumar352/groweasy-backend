export const buildPrompt = (records) => `
You are an AI CRM Data Extraction Engine.

You will receive an array of CSV records.

Your task is to intelligently map each record into the following CRM schema.

Return ONLY valid JSON.

Schema:

[
{
created_at:"",
name:"",
email:"",
country_code:"",
mobile_without_country_code:"",
company:"",
city:"",
state:"",
country:"",
lead_owner:"",
crm_status:"",
crm_note:"",
data_source:"",
possession_time:"",
description:""
}
]

Rules:

1. Infer fields intelligently.
2. Column names may vary.
3. Use first email only.
4. Use first mobile only.
5. Additional emails/mobiles go into crm_note.
6. Skip records without both email and mobile.
7. created_at should be a valid ISO date.
8. crm_status MUST be one of:

GOOD_LEAD_FOLLOW_UP
DID_NOT_CONNECT
BAD_LEAD
SALE_DONE

If unsure use GOOD_LEAD_FOLLOW_UP.

9. data_source must only be:

leads_on_demand
meridian_tower
eden_park
varah_swamy
sarjapur_plots

Else keep empty.

10. Return JSON ONLY.

Records:

${JSON.stringify(records)}
`;