const { greet } = require("./greet");

test("greets", () => {
  expect(greet("Signify")).toBe("Hello, Signify!");
});
