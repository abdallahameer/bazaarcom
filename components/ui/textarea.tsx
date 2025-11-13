import * as React from "react";

import { cn } from "@/lib/utils";

function Textarea({ className, ...props }: React.ComponentProps<"textarea">) {
  return (
    <textarea
      data-slot="textarea"
      className={cn(
        " p-2 min-h-2.5 bg-[#6b2e14] border rounded-lg w-[206px] h-[44px] focus:shadow-[0_0_10px_#F5E0C8] outline-none border-[#F5E0C8]",
        className
      )}
      {...props}
    />
  );
}

export { Textarea };
