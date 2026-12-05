// ---------------------------------------------------------------------------
// Public case-study / reference data.
//
// Model (JSDoc for future entries):
// {
//   id: string;              // stable identifier
//   city: string;            // city key from src/data/cities.js
//   service: string;         // service key from src/data/services.js
//   propertyType: string;    // e.g. 'kerrostalo', 'omakotitalo', 'rivitalo'
//   scope: string;           // short scope summary
//   summary: string;         // public, non-identifying case summary
//   verified: boolean;       // customer consent + factual check done
//   public: boolean;         // show on /referenssit
//   publishedAt?: string;    // ISO date
// }
//
// The array is intentionally empty for now: we do NOT fabricate customer
// testimonials or case studies. Entries are added only when real, verified
// cases exist and the customer has given permission.
// ---------------------------------------------------------------------------

/** @type {Array<{ id: string; city: string; service: string; propertyType: string; scope: string; summary: string; verified: boolean; public: boolean; publishedAt?: string }>} */
export const cases = [];

/** Public, verified cases only. */
export const publicCases = cases.filter((c) => c.public && c.verified);
