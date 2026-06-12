import "./globals.css";

export const metadata = {
  title: "AI Study Helper",
  description: "Generate clear school study notes, questions, MCQs, and revision summaries with AI."
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
