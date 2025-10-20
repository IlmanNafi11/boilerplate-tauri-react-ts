"use client";

import * as React from "react";
import { format } from "date-fns";
import { Calendar as CalendarIcon } from "lucide-react";

import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

export interface DatePickerProps {
  value?: Date;
  onValueChange: (date: Date | undefined) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
  triggerClassName?: string;
  dateFormat?: string;
}

export const DatePicker = React.forwardRef<HTMLButtonElement, DatePickerProps>(
  (
    {
      value,
      onValueChange,
      placeholder = "Pilih tanggal...",
      disabled = false,
      className,
      triggerClassName,
      dateFormat = "PPP",
    },
    ref,
  ) => {
    const [open, setOpen] = React.useState(false);

    const formattedDate = React.useMemo(
      () => (value ? format(value, dateFormat) : null),
      [value, dateFormat],
    );

    const handleSelect = React.useCallback(
      (selectedDate: Date | undefined) => {
        onValueChange(selectedDate);
        setOpen(false);
      },
      [onValueChange],
    );

    return (
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger asChild>
          <Button
            ref={ref}
            variant="outline"
            disabled={disabled}
            className={cn(
              "w-full justify-start text-left font-normal",
              !value && "text-muted-foreground",
              triggerClassName,
            )}
          >
            <CalendarIcon className="mr-2 h-4 w-4" />
            {formattedDate || placeholder}
          </Button>
        </PopoverTrigger>
        <PopoverContent className={cn("w-auto p-0", className)} align="start">
          <Calendar
            mode="single"
            selected={value}
            onSelect={handleSelect}
            initialFocus
          />
        </PopoverContent>
      </Popover>
    );
  },
);

DatePicker.displayName = "DatePicker";
