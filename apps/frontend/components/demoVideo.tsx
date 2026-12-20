export function DemoVideo() {
  return (
    <video
      src="/auth-video.mp4"
      autoPlay
      loop
      muted
      playsInline
      className="w-full rounded-lg border border-zinc-800"
    />
  );
}