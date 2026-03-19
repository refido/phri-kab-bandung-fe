"use client";

import * as React from "react";

import { cn } from "@/lib/utils";

type InputOTPProps = {
  length?: number;
  name?: string;
  disabled?: boolean;
  className?: string;
  containerClassName?: string;
};

export function InputOTP({
  length = 6,
  name,
  disabled,
  className,
  containerClassName,
}: InputOTPProps) {
  const [value, setValue] = React.useState<string[]>(() =>
    Array.from({ length }, () => ""),
  );
  const inputRefs = React.useRef<Array<HTMLInputElement | null>>([]);

  const updateValue = (nextValue: string[]) => {
    setValue(nextValue.slice(0, length));
  };

  const handleChange = (index: number, nextChar: string) => {
    const normalized = nextChar.replace(/\D/g, "").slice(-1);
    const nextValue = [...value];
    nextValue[index] = normalized;
    updateValue(nextValue);

    if (normalized && index < length - 1) {
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    event: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (event.key === "Backspace" && !value[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault();
      inputRefs.current[index - 1]?.focus();
    }

    if (event.key === "ArrowRight" && index < length - 1) {
      event.preventDefault();
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (event: React.ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault();
    const pasted = event.clipboardData
      .getData("text")
      .replace(/\D/g, "")
      .slice(0, length)
      .split("");

    if (!pasted.length) {
      return;
    }

    const nextValue = Array.from({ length }, (_, index) => pasted[index] ?? "");
    updateValue(nextValue);
    inputRefs.current[Math.min(pasted.length - 1, length - 1)]?.focus();
  };

  return (
    <div className={cn("w-full", className)}>
      <input type="hidden" name={name} value={value.join("")} />
      <div
        className={cn(
          "flex items-center justify-center gap-0 has-disabled:opacity-50",
          containerClassName,
        )}
      >
        {Array.from({ length }, (_, index) => (
          <input
            key={index}
            ref={(node) => {
              inputRefs.current[index] = node;
            }}
            type="text"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9]*"
            maxLength={1}
            disabled={disabled}
            value={value[index]}
            onChange={(event) => handleChange(index, event.target.value)}
            onKeyDown={(event) => handleKeyDown(index, event)}
            onPaste={handlePaste}
            className={cn(
              "border-input dark:bg-input/30 focus-visible:border-ring focus-visible:ring-ring/50 relative flex h-10 w-10 items-center justify-center border-y border-r text-center text-sm shadow-xs outline-none transition-all first:rounded-l-md first:border-l last:rounded-r-md focus-visible:z-10 focus-visible:ring-[3px]",
            )}
          />
        ))}
      </div>
    </div>
  );
}
