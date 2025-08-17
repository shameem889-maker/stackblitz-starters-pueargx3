export const metadata = {
  title: "Smokey Republic — where smoke rules",
  description: "Smoked grills, burgers, wings & more in South Woodford, London.",
};

import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
