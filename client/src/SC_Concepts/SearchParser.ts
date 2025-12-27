// Simple recursive parser for search expressions
// It reads search queries

// Converts them into a tree structure
// Supports logical searches like:

// food AND medicine
// clothes OR shoes

type Node =
  | { type: "WORD"; value: string }
  | { type: "AND"; left: Node; right: Node }
  | { type: "OR"; left: Node; right: Node };

export function parseExpression(tokens: string[]): Node {
  let token = tokens.shift();

  if (!token) {
    throw new Error("Invalid search query");
  }

  if (token === "AND" || token === "OR") {
    const left = parseExpression(tokens);
    const right = parseExpression(tokens);
    return { type: token, left, right };
  }

  return { type: "WORD", value: token };
}
