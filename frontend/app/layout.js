import "./globals.css";
import { AuthProvider } from "./AuthProvider";
import { GameSocketProvider } from "./GameSocketProvider";

export const metadata = {
  title: "Deep Dive",
  description: "A counting-fish diving game",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <GameSocketProvider>{children}</GameSocketProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
