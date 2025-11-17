import { Printer } from "lucide-react";
import { Button } from "./Button";

interface PrintButtonProps {
  onPrint: () => void;
  className?: string;
  variant?: "primary" | "secondary" | "outline";
}

export const PrintButton = ({
  onPrint,
  className = "",
  variant = "outline",
}: PrintButtonProps) => {
  return (
    <Button
      onClick={onPrint}
      variant={variant}
      className={`flex items-center gap-2 ${className}`}
    >
      <Printer size={18} />
      Print
    </Button>
  );
};

