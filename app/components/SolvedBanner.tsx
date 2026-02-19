"use client";

type SolvedBannerProps = {
  visible: boolean;
  message: string;
};

export function SolvedBanner({ visible, message }: SolvedBannerProps) {
  if (!visible) {
    return null;
  }

  return (
    <section className="w-full rounded-2xl border border-lime-300/70 bg-lime-200/90 p-4 text-center text-sm font-bold text-lime-950 shadow-xl">
      🎉 PUZZLE SOLVED: {message}
    </section>
  );
}
