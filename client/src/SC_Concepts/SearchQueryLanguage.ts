// Small domain-specific language for product search

// Converts structured tokens into a search query format
// Acts like a mini language for searching
// Keeps search logic clean and readable
// AND ------> &&
// OR  ----->||
// Makes backend filtering easier
// Can later connect to database queries


export type SearchToken =
  | { type: "KEYWORD"; value: string }
  | { type: "AND" }
  | { type: "OR" };

export function buildSearchQuery(tokens: SearchToken[]) {
  return tokens.map(t => {
    if (t.type === "KEYWORD") return t.value;
    if (t.type === "AND") return "&&";
    if (t.type === "OR") return "||";
  }).join(" ");
}
