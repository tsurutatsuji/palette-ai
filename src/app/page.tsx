"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Palette {
  name: string;
  colors: string[];
  mood: string;
}

const PALETTE_DB: Record<string, Palette[]> = {
  "サイバーパンク": [
    { name: "ネオン・シティ", colors: ["#0a0a0a", "#1a1a2e", "#22d3ee", "#a855f7", "#ec4899"], mood: "未来的・電脳" },
    { name: "マトリックス", colors: ["#000000", "#0d1117", "#00ff41", "#22c55e", "#064e3b"], mood: "ハッカー・暗号" },
  ],
  "ナチュラル": [
    { name: "フォレスト", colors: ["#1a2f1a", "#2d5a2d", "#4ade80", "#86efac", "#f0fdf4"], mood: "森・自然" },
    { name: "サンセット", colors: ["#1c0a00", "#7c2d12", "#f97316", "#fbbf24", "#fef3c7"], mood: "夕焼け・温かみ" },
  ],
  "モダン": [
    { name: "ミニマル", colors: ["#ffffff", "#f5f5f5", "#a3a3a3", "#525252", "#171717"], mood: "シンプル・洗練" },
    { name: "パステル", colors: ["#fdf2f8", "#ddd6fe", "#bfdbfe", "#a7f3d0", "#fef08a"], mood: "柔らかい・優しい" },
  ],
  "ダーク": [
    { name: "ミッドナイト", colors: ["#020617", "#0f172a", "#1e293b", "#3b82f6", "#60a5fa"], mood: "深夜・静寂" },
    { name: "ヴァンパイア", colors: ["#0a0000", "#1a0000", "#450a0a", "#dc2626", "#fca5a5"], mood: "ダーク・神秘" },
  ],
  "ビジネス": [
    { name: "コーポレート", colors: ["#ffffff", "#f8fafc", "#1e40af", "#3b82f6", "#1e293b"], mood: "信頼・堅実" },
    { name: "スタートアップ", colors: ["#0f172a", "#1e293b", "#8b5cf6", "#c084fc", "#f5f3ff"], mood: "革新・成長" },
  ],
  "和風": [
    { name: "桜", colors: ["#fdf2f8", "#fbcfe8", "#f9a8d4", "#be185d", "#1c1917"], mood: "春・日本" },
    { name: "藍", colors: ["#0c0a09", "#1c1917", "#1e3a5f", "#2563eb", "#dbeafe"], mood: "伝統・静謐" },
  ],
};

const THEMES = Object.keys(PALETTE_DB);

function ColorSwatch({ color, index }: { color: string; index: number }) {
  const [copied, setCopied] = useState(false);
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      onClick={() => { navigator.clipboard.writeText(color); setCopied(true); setTimeout(() => setCopied(false), 1500); }}
      className="flex-1 h-32 relative group cursor-pointer transition-transform hover:scale-105 active:scale-95"
      style={{ backgroundColor: color, boxShadow: `0 0 30px ${color}30` }}
    >
      <div className="absolute inset-0 flex items-end justify-center pb-3 opacity-0 group-hover:opacity-100 transition-opacity">
        <span className="text-xs px-2 py-1 bg-black/70 text-white backdrop-blur">{copied ? "コピー！" : color}</span>
      </div>
    </motion.button>
  );
}

export default function PaletteAI() {
  const [selectedTheme, setSelectedTheme] = useState<string | null>(null);
  const [palettes, setPalettes] = useState<Palette[]>([]);

  const handleSelect = (theme: string) => {
    setSelectedTheme(theme);
    setPalettes(PALETTE_DB[theme] || []);
  };

  return (
    <div className="min-h-screen">
      <header className="px-6 py-5 border-b border-[#1a1a2e]/50">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-2xl font-light tracking-wider">
            <span className="bg-gradient-to-r from-[#ec4899] via-[#a855f7] to-[#3b82f6] bg-clip-text text-transparent">Palette</span>
            <span className="text-white">AI</span>
          </h1>
          <p className="text-[#555] text-xs mt-1">テーマを選ぶだけで、プロ品質のカラーパレットを瞬時に生成</p>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-6 py-8">
        {/* テーマ選択 */}
        <p className="text-[#888] text-xs mb-3">テーマを選んでください</p>
        <div className="grid grid-cols-3 gap-3 mb-8">
          {THEMES.map((theme) => (
            <motion.button
              key={theme}
              onClick={() => handleSelect(theme)}
              whileTap={{ scale: 0.97 }}
              className={`py-4 border text-sm transition-all ${
                selectedTheme === theme
                  ? "border-[#a855f7] text-[#a855f7] bg-[#a855f708]"
                  : "border-[#1a1a2e] text-[#888] hover:text-white hover:border-[#333]"
              }`}
              style={selectedTheme === theme ? { boxShadow: "0 0 20px #a855f715" } : {}}
            >
              {theme}
            </motion.button>
          ))}
        </div>

        {/* 生成結果 */}
        <AnimatePresence mode="wait">
          {palettes.length > 0 && (
            <motion.div key={selectedTheme} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} className="space-y-6">
              {palettes.map((palette, pi) => (
                <motion.div
                  key={palette.name}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: pi * 0.2 }}
                  className="border border-[#1a1a2e] bg-[#0a0a12] overflow-hidden"
                >
                  <div className="flex gap-0">
                    {palette.colors.map((c, i) => (
                      <ColorSwatch key={i} color={c} index={i} />
                    ))}
                  </div>
                  <div className="px-5 py-4 flex items-center justify-between">
                    <div>
                      <p className="text-white text-sm">{palette.name}</p>
                      <p className="text-[#555] text-xs">{palette.mood}</p>
                    </div>
                    <div className="flex gap-2">
                      {palette.colors.map((c, i) => (
                        <span key={i} className="text-[0.55rem] text-[#555]">{c}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        {!selectedTheme && (
          <div className="text-center py-16">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#ec4899] via-[#a855f7] to-[#3b82f6] opacity-20" />
            <p className="text-[#444] text-sm">上からテーマを選ぶとカラーパレットが生成されます</p>
            <p className="text-[#333] text-xs mt-1">色をクリックするとカラーコードをコピーできます</p>
          </div>
        )}
      </div>
    </div>
  );
}
