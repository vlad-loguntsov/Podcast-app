import { useTheme } from "@/theme/ThemeProvider";
import { Toaster as Sonner, type ToasterProps } from "sonner";
import {
  CheckCircleIcon,
  InfoIcon,
  WarningIcon,
  XCircleIcon,
  SpinnerGapIcon,
} from "@phosphor-icons/react";

const Toaster = ({ ...props }: ToasterProps) => {
  // The app's own theme (not next-themes, which this app does not mount).
  const { mode } = useTheme();

  return (
    <Sonner
      theme={mode}
      className="toaster group"
      icons={{
        success: <CheckCircleIcon weight="fill" className="size-4" />,
        info: <InfoIcon weight="fill" className="size-4" />,
        warning: <WarningIcon weight="fill" className="size-4" />,
        error: <XCircleIcon weight="fill" className="size-4" />,
        loading: (
          <SpinnerGapIcon weight="bold" className="size-4 animate-spin" />
        ),
      }}
      style={
        {
          "--normal-bg": "var(--popover)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "var(--radius)",
        } as React.CSSProperties
      }
      toastOptions={{
        classNames: {
          toast: "cn-toast",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
