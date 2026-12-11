import { render, screen } from '@testing-library/react';
import App from './App';

test("renders the developer name", () => {
  render(<App />);
  expect(screen.getByRole("heading", { name: /Abiodun Oladoyin/i })).toBeInTheDocument();
});
