import { createAvatar } from "@dicebear/core";
import { botttsNeutral, initials } from "@dicebear/collection";
import { useMemo } from "react";

import { cn } from "@/lib/utils";

import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface GeneratedAvatarProps {
  seed: string;
  className?: string;
  variant?: "botttsNeutral" | "initials";
}

export const GeneratedAvatar = ({ 
    seed,
    className,
    variant = "initials",
}: GeneratedAvatarProps) => {
  const avatar = useMemo(
    () =>
      variant === "botttsNeutral"
        ? createAvatar(botttsNeutral, { seed })
        : createAvatar(initials, {
            seed,
            fontWeight: 400,
            fontSize: 50,
          }),
    [seed, variant],
  );
  
    return (
        <Avatar className={cn("w-10 h-10", className)}>
            <AvatarImage src={avatar.toDataUri()} alt="Generated Avatar" />
            <AvatarFallback>?</AvatarFallback>
        </Avatar>  
    )
};


