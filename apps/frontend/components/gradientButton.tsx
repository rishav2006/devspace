import { Button } from "./ui/button";

export function GradientButton({ children }: { children: React.ReactNode }) {
  return (
    <Button
      type="button"
      className="rounded-xl  font-semibold text-white transition-[background-position,transform] duration-500 ease-out hover:scale-[1.02] active:scale-[0.98]"
      style={{
        backgroundImage:
          "linear-gradient(120deg, #7c3aed, #ec4899, #f97316)",
        backgroundSize: "220% 100%",
        backgroundPosition: "100% 0%",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.backgroundPosition = "0% 0%";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.backgroundPosition = "100% 0%";
      }}
    >
      {children}
    </Button>
  );
}