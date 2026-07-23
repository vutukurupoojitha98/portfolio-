import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Poojitha Vutukuru | Senior Software Engineer",
  description:
    "Personal Portfolio of Poojitha Vutukuru, a Senior Software Engineer. Explore my enterprise backend microservices projects, technical skills, and professional journey.",
  openGraph: {
    type: "website",
    title: "Poojitha Vutukuru | Senior Software Engineer",
    description:
      "Personal Portfolio of Poojitha Vutukuru, a Senior Software Engineer. Explore my enterprise backend microservices projects, technical skills, and professional journey.",
    images: [
      {
        url: "https://raw.githubusercontent.com/arshbibhaw/DevHQ-Personal-Portfolio-Website/main/portfolio_assests/DevHQ_Favicon.jpg",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Inter Google Font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
        {/* FontAwesome CDN for vector icons */}
        <link
          rel="stylesheet"
          href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css"
          crossOrigin="anonymous"
          referrerPolicy="no-referrer"
        />
        {/* Devicon CDN for tech logos */}
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/devicon.min.css"
        />
        {/* Favicon */}
        <link
          rel="icon"
          href="/portfolio_assests/DevHQ_Favicon.jpg"
          type="image/jpeg"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
