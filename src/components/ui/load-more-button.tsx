import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

type LoadMoreButtonProps = {
  label: string;
  loading: boolean;
  onClick: () => void;
  retry?: boolean;
  disabled?: boolean;
};

export default function LoadMoreButton({
  label,
  loading,
  onClick,
  retry = false,
  disabled = false,
}: LoadMoreButtonProps) {
  return (
    <Button
      type="button"
      onClick={onClick}
      disabled={loading || disabled}
      aria-busy={loading}
      className="h-11 min-w-48 cursor-pointer rounded-full border border-primary bg-bg-creamy px-6 text-sm font-semibold text-chocolate shadow-sm hover:border-secondary hover:bg-secondary hover:text-white focus-visible:ring-secondary/40 disabled:opacity-80"
    >
      {loading && <LoaderCircle aria-hidden className="animate-spin" />}
      {loading ? "Loading…" : retry ? "Try again" : `Load More ${label}`}
    </Button>
  );
}
