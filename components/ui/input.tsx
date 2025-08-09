import * as React from "react";

import { cn } from "@/lib/utils";

interface InputProps extends React.ComponentProps<"input"> {
  label?: string;
}

function Input({ className, type, label, ...props }: InputProps) {
  return (
    <div className="flex flex-col gap-2 text-[#F5E0C8]">
      {label ? <label className="text-xl">{label}</label> : null}
      <input
        type={type}
        data-slot="input"
        className={cn(
          " p-2 bg-[#6b2e14] border rounded-lg w-[206px] h-[44px] focus:shadow-[0_0_10px_#F5E0C8] outline-none border-[#F5E0C8]",
          className
        )}
        {...props}
      />
    </div>
  );
}

export { Input };
