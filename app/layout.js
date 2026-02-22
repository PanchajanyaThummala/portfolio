import "./globals.css";

export const metadata = {
  title: "Panchajanya Thummala — Python Developer & AI Engineer",
  description:
    "Portfolio of Panchajanya Thummala — Python Developer specializing in AI/ML, multi-agent systems, distributed pipelines, and cloud-native applications.",
  keywords: [
    "Python Developer",
    "AI Engineer",
    "GenAI",
    "LangChain",
    "CrewAI",
    "FastAPI",
    "PySpark",
    "Portfolio",
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body suppressHydrationWarning>{children}</body>
    </html>
  );
}
