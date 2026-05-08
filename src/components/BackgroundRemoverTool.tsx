import { useCallback, useEffect, useRef, useState } from "react";
import { removeBackground, preload, type Config } from "@imgly/background-removal";
import {
  Upload,
  Download,
  RotateCcw,
  Image as ImageIcon,
  Loader2,
  Sparkles,
  X,
  Palette,
  Clipboard,
  Zap,
  Wand2,
  Lock,
  Crown,
  Gift,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { useToast } from "@/hooks/use-toast";
import { refineEdges } from "@/lib/refineEdges";
import { useDailyLimit, type SharePlatform } from "@/lib/useDailyLimit";
import ShareToUnlock from "@/components/ShareToUnlock";
import { useStats } from "@/hooks/useStats";
import { Link } from "wouter";

const PRESET_COLORS = [
  { name: "Transparent", value: "transparent" },
  { name: "White", value: "#ffffff" },
  { name: "Black", value: "#0a0a0a" },
  { name: "Brand", value: "#a855f7" },
  { name: "Sky", value: "#0ea5e9" },
  { name: "Pink", value: "#ec4899" },
  { name: "Mint", value: "#10b981" },
  { name: "Sand", value: "#fcd34d" },
];

const SAMPLE_IMAGES = [
  { src: `${import.meta.env.BASE_URL}samples/sample-1.png`, label: "Portrait" },
  { src: `${import.meta.env.BASE_URL}samples/sample-2.png`, label: "Product" },
  { src: `${import.meta.env.BASE_URL}samples/sample-3.png`, label: "Pet" },
  { src: `${import.meta.env.BASE_URL}samples/sample-4.png`, label: "Fashion" },
];

type Stage = "idle" | "ready" | "processing" | "done" | "error";
type SpeedMode = "fast" | "best";

const MODEL_FOR: Record<SpeedMode, "isnet_quint8" | "isnet_fp16"> = {
  fast: "isnet_quint8",
  best: "isnet_fp16",
};

let preloadStarted = false;

interface LimitWallProps {
  bonusGranted: Partial<Record<SharePlatform, boolean>>;
  onShare: (platform: SharePlatform) => boolean;
}

function LimitReachedWall({ bonusGranted, onShare }: LimitWallProps) {
  const allShared = !!bonusGranted.whatsapp && !!bonusGranted.twitter;

  return (
    <div className="relative p-8 sm:p-14 text-center bg-gradient-to-br from-purple-50/70 via-white to-sky-50/70 dark:from-purple-950/20 dark:via-card dark:to-sky-950/20">
      <div className="mx-auto max-w-lg">
        <div className="mb-6 flex justify-center">
          <div className="relative">
            <div className="absolute inset-0 gradient-bg blur-2xl opacity-40 rounded-full" />
            <div className="relative gradient-bg rounded-full p-4 shadow-xl">
              <Lock className="h-9 w-9 text-white" />
            </div>
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold mb-3">
          Daily free limit reached
        </h2>
        <p className="text-muted-foreground mb-8 text-sm sm:text-base">
          You have used all your free removals for today.
          Your quota resets at midnight PKT. Upgrade for unlimited processing or earn more credits below.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-10">
          <Link href="/pricing">
            <Button
              size="lg"
              className="gradient-bg text-white border-0 px-8 gap-2 shadow-lg hover:shadow-xl transition-all"
            >
              <Crown className="h-5 w-5" />
              Upgrade to Pro
            </Button>
          </Link>
          <Link href="/pricing">
            <Button size="lg" variant="outline" className="px-8">
              View Plans
            </Button>
          </Link>
        </div>

        {!allShared && (
          <div className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-border" />
              <span className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold px-2">
                Bonus Credits
              </span>
              <div className="flex-1 h-px bg-border" />
            </div>

            <div className="flex justify-center">
              <ShareToUnlock bonusGranted={bonusGranted} onShare={onShare} />
            </div>
          </div>
        )}

        {allShared && (
          <div className="bg-emerald-50 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800 rounded-xl px-6 py-4 inline-block">
            <p className="text-sm text-emerald-700 dark:text-emerald-400 font-medium">
              You've earned all available bonus removals today. See you tomorrow!
            </p>
          </div>
        )}

        <div className="mt-10 pt-6 border-t border-dashed flex items-center justify-center gap-4 text-[10px] text-muted-foreground uppercase tracking-widest font-semibold">
           <span>Secured by Lemon Squeezy</span>
           <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
           <span>PCI-DSS Compliant</span>
           <span className="h-1 w-1 rounded-full bg-muted-foreground/30" />
           <span>24/7 Support</span>
        </div>
      </div>
    </div>
  );
}

export default function BackgroundRemoverTool({
  variant = "full",
}: {
  variant?: "full" | "compact";
}) {
  const [stage, setStage] = useState<Stage>("idle");
  const [originalUrl, setOriginalUrl] = useState<string | null>(null);
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [progressLabel, setProgressLabel] = useState("");
  const [bgColor, setBgColor] = useState<string>("transparent");
  const [error, setError] = useState<string | null>(null);
  const [dragActive, setDragActive] = useState(false);
  const [speedMode, setSpeedMode] = useState<SpeedMode>("fast");
  const [refine, setRefine] = useState(true);
  const [elapsedMs, setElapsedMs] = useState<number | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { remaining, isLimitReached, limit, bonusGranted, increment, grantBonus } = useDailyLimit();
  const { increment: incrementStats } = useStats();

  useEffect(() => {
    if (preloadStarted) return;
    preloadStarted = true;
    const start = () => {
      preload({ model: MODEL_FOR.fast }).catch(() => {});
    };
    const w = window as Window & {
      requestIdleCallback?: (cb: () => void) => number;
    };
    if (typeof w.requestIdleCallback === "function") {
      w.requestIdleCallback(start);
    } else {
      setTimeout(start, 1500);
    }
  }, []);

  const reset = useCallback(() => {
    if (originalUrl) URL.revokeObjectURL(originalUrl);
    if (resultUrl) URL.revokeObjectURL(resultUrl);
    setOriginalUrl(null);
    setResultUrl(null);
    setStage("idle");
    setProgress(0);
    setProgressLabel("");
    setBgColor("transparent");
    setError(null);
    setElapsedMs(null);
  }, [originalUrl, resultUrl]);

  const processImage = useCallback(
    async (source: Blob | string, mode: SpeedMode, refineEnabled: boolean) => {
      const started = performance.now();
      try {
        setStage("processing");
        setProgress(0);
        setProgressLabel("Loading AI model…");
        setError(null);
        setElapsedMs(null);

        const config: Config = {
          model: MODEL_FOR[mode],
          output: { format: "image/png", quality: 1 },
          progress: (key, current, total) => {
            const pct = total > 0 ? Math.round((current / total) * 100) : 0;
            setProgress(pct);
            if (key.startsWith("fetch")) {
              setProgressLabel(`Loading AI model… ${pct}%`);
            } else if (key.startsWith("compute")) {
              setProgressLabel(`Removing background… ${pct}%`);
            } else {
              setProgressLabel(`Working… ${pct}%`);
            }
          },
        };

        let blob = await removeBackground(source, config);

        if (refineEnabled) {
          setProgressLabel("Refining edges…");
          try {
            blob = await refineEdges(blob);
          } catch {
            // fall back to unrefined output
          }
        }

        const url = URL.createObjectURL(blob);
        setResultUrl((prev) => {
          if (prev) URL.revokeObjectURL(prev);
          return url;
        });
        setStage("done");
        setProgress(100);
        setProgressLabel("Done");
        setElapsedMs(performance.now() - started);
        increment();
        incrementStats();
        toast({
          title: "Background removed",
          description: "Your transparent PNG is ready to download.",
        });
      } catch (e) {
        const msg =
          e instanceof Error ? e.message : "Failed to process image";
        setError(msg);
        setStage("error");
        toast({
          title: "Processing failed",
          description: msg,
          variant: "destructive",
        });
      }
    },
    [toast, increment, incrementStats],
  );

  const handleFile = useCallback(
    (file: File | Blob) => {
      if (!file) return;
      if (isLimitReached) {
        toast({
          title: "Daily limit reached",
          description: "Share the tool to earn free credits, or upgrade to Pro.",
          variant: "destructive",
        });
        return;
      }
      if (file.size > 12 * 1024 * 1024) {
        toast({
          title: "File too large",
          description: "Please use an image under 12 MB.",
          variant: "destructive",
        });
        return;
      }
      const url = URL.createObjectURL(file);
      setOriginalUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      setResultUrl(null);
      setBgColor("transparent");
      setStage("ready");
      processImage(file, speedMode, refine);
    },
    [processImage, speedMode, refine, toast, isLimitReached],
  );

  const onDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragActive(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const onPaste = useCallback(
    (e: ClipboardEvent) => {
      const items = e.clipboardData?.items;
      if (!items) return;
      for (const item of items) {
        if (item.type.startsWith("image/")) {
          const file = item.getAsFile();
          if (file) {
            handleFile(file);
            return;
          }
        }
      }
    },
    [handleFile],
  );

  useEffect(() => {
    document.addEventListener("paste", onPaste);
    return () => document.removeEventListener("paste", onPaste);
  }, [onPaste]);

  const tryDemo = async (src: string) => {
    if (isLimitReached) {
      toast({
        title: "Daily limit reached",
        description: "Share the tool to earn free credits, or upgrade to Pro.",
        variant: "destructive",
      });
      return;
    }
    try {
      setStage("processing");
      setProgressLabel("Loading sample…");
      const res = await fetch(src);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      setOriginalUrl((prev) => {
        if (prev) URL.revokeObjectURL(prev);
        return url;
      });
      processImage(blob, speedMode, refine);
    } catch {
      toast({
        title: "Could not load sample",
        description: "Please try uploading your own image.",
        variant: "destructive",
      });
      setStage("idle");
    }
  };

  const downloadResult = async () => {
    if (!resultUrl) return;

    if (bgColor === "transparent") {
      const a = document.createElement("a");
      a.href = resultUrl;
      a.download = "background-removed.png";
      a.click();
      return;
    }

    const img = new Image();
    img.crossOrigin = "anonymous";
    img.onload = () => {
      const canvas = document.createElement("canvas");
      canvas.width = img.width;
      canvas.height = img.height;
      const ctx = canvas.getContext("2d");
      if (!ctx) return;
      ctx.fillStyle = bgColor;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);
      canvas.toBlob((blob) => {
        if (!blob) return;
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = "background-removed.png";
        a.click();
        setTimeout(() => URL.revokeObjectURL(url), 1000);
      }, "image/png");
    };
    img.src = resultUrl;
  };

  const hasUnearnedBonus = !bonusGranted.whatsapp || !bonusGranted.twitter;

  return (
    <div className="w-full">
      <Card
        className="relative overflow-hidden border-2 shadow-xl"
        data-testid="bg-remover-tool"
      >
        {stage === "idle" && isLimitReached && (
          <LimitReachedWall bonusGranted={bonusGranted} onShare={grantBonus} />
        )}

        {stage === "idle" && !isLimitReached && (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragActive(true);
            }}
            onDragLeave={() => setDragActive(false)}
            onDrop={onDrop}
            className={`relative p-6 sm:p-12 text-center transition-colors ${
              dragActive
                ? "bg-primary/5 border-primary"
                : "bg-gradient-to-br from-purple-50/50 via-white to-sky-50/50 dark:from-purple-950/20 dark:via-card dark:to-sky-950/20"
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/png,image/jpeg,image/webp"
              className="hidden"
              onChange={(e) => {
                const f = e.target.files?.[0];
                if (f) handleFile(f);
              }}
              data-testid="input-file-upload"
            />

            <div className="mx-auto max-w-2xl">
              <div className="mb-6 flex justify-center">
                <div className="relative">
                  <div className="absolute inset-0 gradient-bg blur-2xl opacity-50 rounded-full" />
                  <div className="relative gradient-bg rounded-full p-4">
                    <Sparkles className="h-10 w-10 text-white" />
                  </div>
                </div>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold mb-2">
                Drop your image to remove the background
              </h2>
              <p className="text-muted-foreground mb-3">
                100% free. Runs in your browser. Your photo never leaves your
                device.
              </p>

              <div className="mb-6 flex flex-wrap items-center justify-center gap-3">
                <span className={`inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-sm font-medium border ${
                  remaining <= 1
                    ? "bg-orange-50 border-orange-200 text-orange-700"
                    : "bg-purple-50 border-purple-200 text-purple-700"
                }`}>
                  <span className="font-bold">{remaining}</span>
                  {" "}free {remaining === 1 ? "removal" : "removals"} remaining today
                  <span className="opacity-40">·</span>
                  <Link href="/pricing" className="underline underline-offset-2 hover:opacity-80">
                    Upgrade for unlimited
                  </Link>
                </span>

                {hasUnearnedBonus && (
                  <button
                    type="button"
                    onClick={() => {
                      const el = document.getElementById("share-to-unlock");
                      el?.scrollIntoView({ behavior: "smooth", block: "center" });
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border border-green-300 bg-green-50 text-green-700 hover:bg-green-100 transition"
                  >
                    <Gift className="h-3.5 w-3.5" />
                    Share to earn +3 more
                  </button>
                )}
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mb-6">
                <Button
                  size="lg"
                  className="gradient-bg text-white border-0 px-8"
                  onClick={() => fileInputRef.current?.click()}
                  data-testid="button-upload-image"
                >
                  <Upload className="mr-2 h-5 w-5" />
                  Upload image
                </Button>
                <span className="text-sm text-muted-foreground">
                  or drop a file here
                </span>
                <span className="hidden sm:inline text-muted-foreground">·</span>
                <span className="text-sm text-muted-foreground inline-flex items-center gap-1">
                  <Clipboard className="h-3.5 w-3.5" /> paste from clipboard
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 mb-8 text-sm">
                <div
                  className="inline-flex rounded-full border bg-card p-1"
                  role="group"
                  aria-label="Processing speed"
                >
                  <button
                    type="button"
                    onClick={() => setSpeedMode("fast")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                      speedMode === "fast"
                        ? "gradient-bg text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid="button-mode-fast"
                  >
                    <Zap className="h-3.5 w-3.5" />
                    Fast
                  </button>
                  <button
                    type="button"
                    onClick={() => setSpeedMode("best")}
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition ${
                      speedMode === "best"
                        ? "gradient-bg text-white"
                        : "text-muted-foreground hover:text-foreground"
                    }`}
                    data-testid="button-mode-best"
                  >
                    <Sparkles className="h-3.5 w-3.5" />
                    Best quality
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setRefine((r) => !r)}
                  className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition ${
                    refine
                      ? "border-primary/40 bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground"
                  }`}
                  aria-pressed={refine}
                  data-testid="button-refine-edges"
                >
                  <Wand2 className="h-3.5 w-3.5" />
                  Refine edges
                </button>
              </div>

              {variant === "full" && (
                <div className="border-t pt-8">
                  <p className="text-xs uppercase tracking-wider text-muted-foreground mb-4">
                    No image? Try a sample
                  </p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-8">
                    {SAMPLE_IMAGES.map((s) => (
                      <button
                        key={s.src}
                        onClick={() => tryDemo(s.src)}
                        className="group relative aspect-square overflow-hidden rounded-lg border bg-muted hover-elevate active-elevate-2"
                        data-testid={`button-sample-${s.label.toLowerCase()}`}
                      >
                        <img
                          src={s.src}
                          alt={`Sample ${s.label} for background removal demo`}
                          className="h-full w-full object-cover transition-transform group-hover:scale-105"
                          loading="lazy"
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-2">
                          <span className="text-xs font-medium text-white">
                            {s.label}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>

                  {hasUnearnedBonus && (
                    <div id="share-to-unlock">
                      <ShareToUnlock bonusGranted={bonusGranted} onShare={grantBonus} />
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        )}

        {(stage === "processing" || stage === "ready") && originalUrl && (
          <div className="p-6 sm:p-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Original
                </p>
                <div className="aspect-square rounded-lg overflow-hidden border bg-muted">
                  <img
                    src={originalUrl}
                    alt="Original image being processed"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Result
                </p>
                <div className="aspect-square rounded-lg overflow-hidden border checker-bg flex items-center justify-center">
                  <div className="text-center p-6">
                    <Loader2 className="h-12 w-12 animate-spin mx-auto text-primary mb-4" />
                    <p className="text-sm font-medium">{progressLabel}</p>
                    <div className="mt-4 max-w-xs mx-auto">
                      <Progress value={progress} />
                    </div>
                    <p className="text-xs text-muted-foreground mt-3">
                      First run downloads the AI model (~25 MB). It's cached
                      after that.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {stage === "done" && originalUrl && resultUrl && (
          <div className="p-6 sm:p-10">
            <div className="flex items-center justify-between mb-4 gap-4">
              <div>
                <h3 className="text-xl font-bold">Your result</h3>
                <p className="text-sm text-muted-foreground">
                  Pick a background or download as transparent PNG.
                  {elapsedMs !== null && (
                    <span className="ml-2 inline-flex items-center gap-1 text-primary">
                      <Zap className="h-3.5 w-3.5" />
                      Done in {(elapsedMs / 1000).toFixed(1)}s
                    </span>
                  )}
                </p>
                {remaining > 0 ? (
                  <p className="text-xs text-muted-foreground mt-1">
                    <span className="font-semibold text-foreground">{remaining}</span>{" "}
                    free {remaining === 1 ? "removal" : "removals"} left today
                    {" · "}
                    <Link href="/pricing" className="underline underline-offset-2 text-purple-600 hover:text-purple-800">
                      Upgrade for unlimited
                    </Link>
                  </p>
                ) : (
                  <p className="text-xs text-orange-600 font-medium mt-1">
                    That was your last free removal today.{" "}
                    <Link href="/pricing" className="underline underline-offset-2">
                      Upgrade
                    </Link>
                    {hasUnearnedBonus && (
                      <> or <span className="underline cursor-pointer" onClick={() => { reset(); }}>share to earn more ↓</span></>
                    )}
                  </p>
                )}
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={reset}
                data-testid="button-reset"
              >
                <X className="h-4 w-4 mr-1" />
                New image
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Original
                </p>
                <div className="aspect-square rounded-lg overflow-hidden border bg-muted">
                  <img
                    src={originalUrl}
                    alt="Original image"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
              <div className="space-y-2">
                <p className="text-sm font-medium text-muted-foreground">
                  Background removed
                </p>
                <div
                  className="aspect-square rounded-lg overflow-hidden border checker-bg"
                  style={
                    bgColor !== "transparent"
                      ? { background: bgColor }
                      : undefined
                  }
                >
                  <img
                    src={resultUrl}
                    alt="Image with background removed"
                    className="h-full w-full object-contain"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <p className="text-sm font-medium mb-2 inline-flex items-center gap-2">
                  <Palette className="h-4 w-4" /> Background
                </p>
                <div className="flex flex-wrap gap-2">
                  {PRESET_COLORS.map((c) => (
                    <button
                      key={c.value}
                      onClick={() => setBgColor(c.value)}
                      className={`h-9 w-9 rounded-full border-2 transition ${
                        bgColor === c.value
                          ? "border-primary scale-110"
                          : "border-border hover:border-foreground/40"
                      }`}
                      style={
                        c.value === "transparent"
                          ? {
                              backgroundImage:
                                "linear-gradient(45deg, #d1d5db 25%, transparent 25%), linear-gradient(-45deg, #d1d5db 25%, transparent 25%), linear-gradient(45deg, transparent 75%, #d1d5db 75%), linear-gradient(-45deg, transparent 75%, #d1d5db 75%)",
                              backgroundSize: "8px 8px",
                              backgroundPosition:
                                "0 0, 0 4px, 4px -4px, -4px 0px",
                            }
                          : { background: c.value }
                      }
                      title={c.name}
                      aria-label={`Set background to ${c.name}`}
                      data-testid={`button-bg-${c.name.toLowerCase()}`}
                    />
                  ))}
                  <label className="h-9 w-9 rounded-full border-2 border-border hover:border-foreground/40 cursor-pointer overflow-hidden relative">
                    <input
                      type="color"
                      onChange={(e) => setBgColor(e.target.value)}
                      className="absolute inset-0 opacity-0 cursor-pointer"
                      aria-label="Custom background color"
                    />
                    <div className="h-full w-full bg-gradient-to-br from-purple-500 via-pink-500 to-orange-500" />
                  </label>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <Button
                  size="lg"
                  className="gradient-bg text-white border-0"
                  onClick={downloadResult}
                  data-testid="button-download"
                >
                  <Download className="mr-2 h-5 w-5" />
                  Download PNG
                </Button>
                {remaining > 0 ? (
                  <Button
                    size="lg"
                    variant="outline"
                    onClick={() => {
                      reset();
                      setTimeout(() => fileInputRef.current?.click(), 50);
                    }}
                  >
                    <ImageIcon className="mr-2 h-5 w-5" />
                    Try another
                  </Button>
                ) : (
                  <Link href="/pricing">
                    <Button size="lg" className="bg-orange-500 hover:bg-orange-600 text-white border-0 gap-2">
                      <Crown className="h-5 w-5" />
                      Upgrade for more
                    </Button>
                  </Link>
                )}
                <Button size="lg" variant="ghost" onClick={reset}>
                  <RotateCcw className="mr-2 h-5 w-5" />
                  Reset
                </Button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                />
              </div>

              {remaining === 0 && hasUnearnedBonus && (
                <div className="pt-2">
                  <ShareToUnlock bonusGranted={bonusGranted} onShare={grantBonus} compact />
                </div>
              )}
            </div>
          </div>
        )}

        {stage === "error" && (
          <div className="p-10 text-center">
            <p className="text-destructive font-medium mb-2">
              Something went wrong
            </p>
            <p className="text-sm text-muted-foreground mb-4">
              {error || "Please try a different image."}
            </p>
            <Button onClick={reset}>Try again</Button>
          </div>
        )}
      </Card>
    </div>
  );
}
