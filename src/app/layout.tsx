import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "PaletteAI — キーワードから配色を自動生成", description: "気分やテーマを入力するだけで、プロ品質のカラーパレットを瞬時に生成" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="ja"><body>{children}</body></html>;
}
