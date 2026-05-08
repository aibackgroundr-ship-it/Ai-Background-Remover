import { Gift, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { type SharePlatform, BONUS_PER_SHARE } from "@/lib/useDailyLimit";

const SHARE_URL = "https://aibackgroundremover.site";
const SHARE_TEXT =
  "Remove image backgrounds instantly for free — no signup, no watermark, runs 100% in your browser! 🎨✂️";

function whatsappUrl() {
  return `https://wa.me/?text=${encodeURIComponent(SHARE_TEXT + "\n" + SHARE_URL)}`;
}

function twitterUrl() {
  return `https://twitter.com/intent/tweet?text=${encodeURIComponent(SHARE_TEXT)}&url=${encodeURIComponent(SHARE_URL)}`;
}

interface Props {
  bonusGranted: Partial<Record<SharePlatform, boolean>>;
  onShare: (platform: SharePlatform) => boolean;
  compact?: boolean;
}

export default function ShareToUnlock({ bonusGranted, onShare, compact = false }: Props) {
  const { toast } = useToast();

  const handleShare = (platform: SharePlatform, url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
    const granted = onShare(platform);
    if (granted) {
      toast({
        title: `+${BONUS_PER_SHARE} bonus removals unlocked! 🎉`,
        description: `Thanks for sharing on ${platform === "whatsapp" ? "WhatsApp" : "Twitter/X"}. Your extra credits are ready.`,
      });
    }
  };

  const whatsappDone = !!bonusGranted.whatsapp;
  const twitterDone = !!bonusGranted.twitter;
  const allDone = whatsappDone && twitterDone;

  if (allDone && compact) return null;

  return (
    <div className={compact ? "" : "rounded-xl border border-dashed border-purple-300 bg-purple-50/60 p-5"}>
      {!compact && (
        <div className="flex items-center gap-2 mb-1">
          <Gift className="h-4 w-4 text-purple-600" />
          <span className="text-sm font-semibold text-purple-800">
            Or earn free removals by sharing
          </span>
        </div>
      )}
      {compact && (
        <p className="text-xs text-muted-foreground mb-2 font-medium">
          Share to earn +{BONUS_PER_SHARE} free removals per platform:
        </p>
      )}
      {!compact && (
        <p className="text-xs text-purple-700 mb-4">
          Share this tool and get <span className="font-bold">+{BONUS_PER_SHARE} removals</span> per platform — up to{" "}
          <span className="font-bold">+6 total</span> today. No signup needed.
        </p>
      )}

      <div className="flex flex-wrap gap-2">
        <Button
          size={compact ? "sm" : "default"}
          variant={whatsappDone ? "outline" : "default"}
          className={
            whatsappDone
              ? "border-green-400 text-green-700 bg-green-50"
              : "bg-[#25D366] hover:bg-[#1ebe5d] text-white border-0"
          }
          onClick={() => !whatsappDone && handleShare("whatsapp", whatsappUrl())}
          disabled={whatsappDone}
        >
          {whatsappDone ? (
            <Check className="h-4 w-4 mr-1.5" />
          ) : (
            <WhatsAppIcon className="h-4 w-4 mr-1.5" />
          )}
          {whatsappDone ? `+${BONUS_PER_SHARE} earned` : `Share on WhatsApp (+${BONUS_PER_SHARE})`}
        </Button>

        <Button
          size={compact ? "sm" : "default"}
          variant={twitterDone ? "outline" : "default"}
          className={
            twitterDone
              ? "border-green-400 text-green-700 bg-green-50"
              : "bg-[#1d9bf0] hover:bg-[#1a8cd8] text-white border-0"
          }
          onClick={() => !twitterDone && handleShare("twitter", twitterUrl())}
          disabled={twitterDone}
        >
          {twitterDone ? (
            <Check className="h-4 w-4 mr-1.5" />
          ) : (
            <XIcon className="h-4 w-4 mr-1.5" />
          )}
          {twitterDone ? `+${BONUS_PER_SHARE} earned` : `Share on X (+${BONUS_PER_SHARE})`}
        </Button>
      </div>

      {!compact && !allDone && (
        <p className="text-[11px] text-purple-500 mt-3">
          Clicking "Share" opens the platform — your bonus is credited immediately.
        </p>
      )}
    </div>
  );
}

function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function XIcon({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.748l7.73-8.835L1.254 2.25H8.08l4.264 5.638 5.9-5.638Zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}
