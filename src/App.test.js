import { render, screen } from "@testing-library/react";
import App from "./App";

test("identifies the drawing activity", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: "DoodleNet ML5 Demo" })).toBeInTheDocument();
});
