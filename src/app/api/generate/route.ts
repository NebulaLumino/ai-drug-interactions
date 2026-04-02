import { NextRequest, NextResponse } from "next/server";

export async function POST(req: NextRequest) {
  try {
    const { currentMeds, newRx, allergies, age, renalFunction, hepaticFunction, gender } = await req.json();

    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) return NextResponse.json({ error: "OPENAI_API_KEY not configured" }, { status: 500 });

    const { default: OpenAI } = await import("openai");
    const client = new OpenAI({ apiKey, baseURL: "https://api.deepseek.com/v1" });

    const prompt = `You are a clinical pharmacology AI assistant. Generate a comprehensive drug interaction and prescription safety report.

Patient Information:
- Age: ${age || "Not specified"}
- Gender: ${gender || "Not specified"}
- Renal Function: ${renalFunction || "Normal / Not specified"}
- Hepatic Function: ${hepaticFunction || "Normal / Not specified"}
- Known Allergies: ${allergies || "None reported"}

Current Medications:
${currentMeds || "Not specified"}

New Prescription / Proposed Medication:
${newRx || "Not specified"}

Generate a detailed Prescription Safety Report containing ALL of the following sections:

---
## DRUG INTERACTION REPORT
---
For EACH interaction identified, provide:
- Drug Pair
- Severity Level (Major / Moderate / Minor)
- Mechanism of Interaction
- Clinical Significance
- Recommended Action

Format as a clearly structured table.

---
## ALLERGY CROSS-REACTIVITY ALERT
---
List any cross-reactivity risks between the new drug and reported allergies.

---
## AGE-RELATED PRESCRIBING CONCERNS
---
Note any age-specific dosing adjustments or drug choices to avoid (Beers Criteria if applicable).

---
## RENAL/HEPATIC DOSE ADJUSTMENT RECOMMENDATIONS
---
Based on renal/hepatic function provided, recommend dose adjustments or drug alternatives.

---
## CONTRAINDICATION WARNINGS
---
Any absolute or relative contraindications clearly noted.

---
## ALTERNATIVE MEDICATION SUGGESTIONS
---
If interactions or contraindications are found, suggest safer alternatives with rationale.

---
## PRESCRIBING SAFETY SUMMARY
---
Overall risk level (Low / Moderate / High) with key takeaways.

Use FDA-level clinical knowledge. Be thorough and specific. Include drug names, mechanisms, and actionable recommendations. This is a clinical decision support tool — output must be detailed and accurate.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: "You are a clinical pharmacology AI assistant providing drug interaction checking and prescription safety analysis." },
        { role: "user", content: prompt },
      ],
      max_tokens: 2500,
      temperature: 0.3,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: unknown) {
    return NextResponse.json({ error: error instanceof Error ? error.message : "Generation failed" }, { status: 500 });
  }
}
