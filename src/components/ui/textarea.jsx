import * as React from "react";
import { cn } from "../../lib/utils";

const Textarea = React.forwardRef(({ className, ...props }, ref) => (
  <textarea
    ref={ref}
    className={cn(
      "flex w-full rounded-md border border-slate-300 bg-white px-3 py-2 text-sm",
      className
    )}
    {...props}
  />
));

Textarea.displayName = "Textarea";
export { Textarea };
