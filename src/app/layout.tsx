import "./globals.css";
import Nav from "./(NavigationBar)/nav";

export const metadata = {
  title: "배당의 민족",
  description: "대한민국 배당투자자들에게 정보를 제공하는 웹사이트입니다.",
};  

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html>
      <body>
        <Nav />
        {children}
      </body>
    </html>
  );
}
