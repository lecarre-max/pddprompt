"use client";

import * as React from "react";
import { Button, Card, CardContent, CardHeader, Divider, Input, Label, Pill, Select, Textarea } from "@/components/ui";

type Result = {
  chinese_keywords: string;
  english_translation: string;
  notes?: string;
};

const CLOTHING_CATEGORIES = [
  "t-shirt",
  "dress",
  "skirt",
  "jeans",
  "trousers",
  "jacket",
  "coat",
  "sweater",
  "cardigan",
  "hoodie",
  "underwear",
  "lingerie",
  "socks",
  "shoes",
  "bag",
  "jewelry",
  "swimwear",
  "pajamas",
];

const HOME_OBJECTS = [
  "bedroom",
  "bathroom",
  "kitchen",
  "living room",
  "office",
  "storage",
  "decor",
  "lighting",
  "bedding",
  "towels",
  "tableware",
  "organization",
];

const INSPO_CHARACTERS = [
  "Marie Antoinette",
  "Disney princess",
  "Pixar character",
  "Sanrio (Hello Kitty, Kuromi, My Melody, Cinnamoroll)",
  "coquette",
  "balletcore",
  "old money",
  "quiet luxury",
  "y2k",
  "streetwear",
  "kawaii",
  "goth",
];

function safeCopy(text: string) {
  return navigator.clipboard.writeText(text);
}

function buildHistoryItem(inputs: any, result: Result) {
  return { id: crypto.randomUUID(), ts: Date.now(), inputs, result };
}

export default function Page() {
  const [gender, setGender] = React.useState("women");
  const [domain, setDomain] = React.useState<"clothing" | "home">("clothing");
  const [category, setCategory] = React.useState(CLOTHING_CATEGORIES[0]);
  const [homeObject, setHomeObject] = React.useState(HOME_OBJECTS[0]);
  const [inspo, setInspo] = React.useState(INSPO_CHARACTERS[0]);
  const [colors, setColors] = React.useState("");
  const [materials, setMaterials] = React.useState("");
  const [extra, setExtra] = React.useState("");

  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<Result | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  const [history, setHistory] = React.useState<any[]>([]);

  React.useEffect(() => {
    try {
      const raw = localStorage.getItem("ppg_history");
      if (raw) setHistory(JSON.parse(raw));
    } catch {}
  }, []);

  React.useEffect(() => {
    try {
      localStorage.setItem("ppg_history", JSON.stringify(history.slice(0, 25)));
    } catch {}
  }, [history]);

  async function onGenerate() {
    setLoading(true);
    setError(null);
    setResult(null);

    const payload = {
      gender,
      domain,
      category: domain === "clothing" ? category : undefined,
      object: domain === "home" ? homeObject : undefined,
      inspo,
      colors,
      materials,
      extra,
    };

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data?.error || "Request failed");

      setResult(data as Result);
      setHistory((h) => [buildHistoryItem(payload, data as Result), ...h].slice(0, 25));
    } catch (e: any) {
      setError(e?.message ?? "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  const headerSubtitle = "Tell me the vibe. I will give you Chinese search keywords for Pinduoduo, plus an English translation to keep it understandable.";

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <div className="text-sm text-ink-500">Pinduoduo Prompt Giver</div>
          <h1 className="text-4xl font-semibold tracking-tight">Marie Antoinette shopping assistant</h1>
          <div className="mt-2 flex flex-wrap gap-2">
            <Pill>Cream</Pill>
            <Pill>Toile de jouy</Pill>
            <Pill>Copy to Pinduoduo</Pill>
          </div>
        </div>
      </div>

      <Card>
        <CardHeader title="Generate search keywords" subtitle={headerSubtitle} />
        <CardContent>
          <div className="grid gap-5 md:grid-cols-2">
            <div className="space-y-2">
              <Label>Women or Men</Label>
              <Select value={gender} onChange={(e) => setGender(e.target.value)}>
                <option value="women">Women</option>
                <option value="men">Men</option>
                <option value="unisex">Unisex</option>
              </Select>
            </div>

            <div className="space-y-2">
              <Label>Shopping for</Label>
              <Select value={domain} onChange={(e) => setDomain(e.target.value as any)}>
                <option value="clothing">Clothing and accessories</option>
                <option value="home">Home and objects</option>
              </Select>
            </div>

            {domain === "clothing" ? (
              <div className="space-y-2">
                <Label>Clothing category</Label>
                <Select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CLOTHING_CATEGORIES.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Select>
              </div>
            ) : (
              <div className="space-y-2">
                <Label>Room or object category</Label>
                <Select value={homeObject} onChange={(e) => setHomeObject(e.target.value)}>
                  {HOME_OBJECTS.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </Select>
              </div>
            )}

            <div className="space-y-2">
              <Label>Inspiration vibe or character</Label>
              <Input value={inspo} onChange={(e) => setInspo(e.target.value)} placeholder="Example: Kuromi coquette, Cinderella, balletcore..." />
              <div className="flex flex-wrap gap-2">
                {INSPO_CHARACTERS.slice(0, 6).map((x) => (
                  <button
                    key={x}
                    onClick={() => setInspo(x)}
                    className="text-xs underline underline-offset-4 text-ink-500 hover:text-ink-700"
                    type="button"
                  >
                    {x}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label>Colors</Label>
              <Input value={colors} onChange={(e) => setColors(e.target.value)} placeholder="Example: cream, pastel pink, baby blue, black..." />
            </div>

            <div className="space-y-2">
              <Label>Materials or details</Label>
              <Input value={materials} onChange={(e) => setMaterials(e.target.value)} placeholder="Example: lace, satin, bows, pearls, oversized..." />
            </div>

            <div className="space-y-2 md:col-span-2">
              <Label>Extra details</Label>
              <Textarea value={extra} onChange={(e) => setExtra(e.target.value)} placeholder="Anything else: size, season, pattern, fit, budget vibe, brand, or a specific object you saw on Pinterest..." />
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <Button onClick={onGenerate} disabled={loading}>
              {loading ? "Generating..." : "Generate keywords"}
            </Button>
            <Button
              variant="ghost"
              onClick={() => {
                setResult(null);
                setError(null);
                setExtra("");
              }}
              type="button"
            >
              Clear
            </Button>
          </div>

          {(error || result) && <Divider />}

          {error && (
            <div className="rounded-2xl border border-cream-200 bg-cream-100/50 p-4 text-sm text-ink-700">
              <div className="font-semibold">Error</div>
              <div className="mt-1">{error}</div>
              <div className="mt-2 text-ink-500">
                Tip: add your ANTHROPIC_API_KEY in Vercel and locally in .env.local.
              </div>
            </div>
          )}

          {result && (
            <div className="space-y-4">
              <div className="rounded-2xl border border-cream-200 bg-cream-50/70 p-4">
                <div className="text-sm font-semibold">Chinese keywords (copy this into Pinduoduo)</div>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <div className="text-lg leading-snug">{result.chinese_keywords}</div>
                  <Button
                    variant="ghost"
                    onClick={() => safeCopy(result.chinese_keywords)}
                    type="button"
                  >
                    Copy
                  </Button>
                </div>
              </div>

              <div className="rounded-2xl border border-cream-200 bg-cream-50/70 p-4">
                <div className="text-sm font-semibold">English translation</div>
                <div className="mt-2 flex items-start justify-between gap-3">
                  <div className="text-sm text-ink-700">{result.english_translation}</div>
                  <Button
                    variant="ghost"
                    onClick={() => safeCopy(result.english_translation)}
                    type="button"
                  >
                    Copy
                  </Button>
                </div>
              </div>

              {result.notes ? (
                <div className="text-xs text-ink-500">
                  Note: {result.notes}
                </div>
              ) : null}
            </div>
          )}

          {history.length > 0 && (
            <>
              <Divider />
              <div className="flex items-center justify-between">
                <div className="text-sm font-semibold">Recent generations</div>
                <Button
                  variant="ghost"
                  onClick={() => setHistory([])}
                  type="button"
                >
                  Clear history
                </Button>
              </div>

              <div className="mt-3 space-y-3">
                {history.slice(0, 8).map((h) => (
                  <div key={h.id} className="rounded-2xl border border-cream-200 bg-cream-50/60 p-4">
                    <div className="text-xs text-ink-500">
                      {new Date(h.ts).toLocaleString()}
                    </div>
                    <div className="mt-1 text-sm">
                      <span className="font-semibold">Vibe:</span> {h.inputs?.inspo || "-"}
                      <span className="mx-2 text-ink-500">•</span>
                      <span className="font-semibold">Category:</span>{" "}
                      {h.inputs?.domain === "home" ? h.inputs?.object : h.inputs?.category}
                    </div>
                    <div className="mt-3 grid gap-2 md:grid-cols-2">
                      <div className="rounded-2xl border border-cream-200 bg-cream-50/70 p-3">
                        <div className="text-xs font-semibold">CN</div>
                        <div className="mt-1 text-sm">{h.result?.chinese_keywords}</div>
                      </div>
                      <div className="rounded-2xl border border-cream-200 bg-cream-50/70 p-3">
                        <div className="text-xs font-semibold">EN</div>
                        <div className="mt-1 text-sm text-ink-700">{h.result?.english_translation}</div>
                      </div>
                    </div>
                    <div className="mt-3 flex gap-2">
                      <Button variant="ghost" onClick={() => safeCopy(h.result?.chinese_keywords || "")} type="button">
                        Copy CN
                      </Button>
                      <Button variant="ghost" onClick={() => safeCopy(h.result?.english_translation || "")} type="button">
                        Copy EN
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </>
          )}
        </CardContent>
      </Card>

      <div className="mt-6 text-xs text-ink-500">
        Disclaimer: product listings and trademarks belong to their owners. This app only helps you craft search keywords.
      </div>
    </main>
  );
}
