interface PreviewBannerProps {
  toolColor?: string;
}

export function PreviewBanner({ toolColor = "#555" }: PreviewBannerProps) {
  return (
    <div
      className="glass-static px-5 py-3 text-[13px] text-[#8a8f98] leading-relaxed"
      style={{ borderLeft: `3px solid ${toolColor}` }}
    >
      This feature is under development. The interface below shows a design
      preview with sample data.
    </div>
  );
}
