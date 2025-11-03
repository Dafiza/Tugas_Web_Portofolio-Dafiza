import "bootstrap/dist/css/bootstrap.min.css";
import "bootstrap-icons/font/bootstrap-icons.css";
import "animate.css";
import "./globals.css";

import BootstrapClient from "./BootstrapClient";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <title>Dafiza Portfolio</title>
        <meta
          name="description"
          content="Portofolio Dafiza Mutakin - Mahasiswa Informatika yang suka desain dan pemrograman"
        />
      </head>
      <body>
        <BootstrapClient />
        {children}
      </body>
    </html>
  );
}
