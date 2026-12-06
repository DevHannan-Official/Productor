"use client";

import { useEffect, useState } from "react";
import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import { FlagIcon } from "@hugeicons/core-free-icons";

type IconModule = Record<string, IconSvgElement>;

let cachedModule: IconModule | null = null;
let modulePromise: Promise<IconModule> | null = null;

function loadIconModule(): Promise<IconModule> {
  if (cachedModule) return Promise.resolve(cachedModule);
  if (!modulePromise) {
    modulePromise = import("@hugeicons/core-free-icons").then((mod) => {
      cachedModule = mod as unknown as IconModule;
      return cachedModule;
    });
  }
  return modulePromise;
}

interface DynamicHugeIconProps {
  name: string;
  size?: number;
  strokeWidth?: number;
  className?: string;
}

export function DynamicHugeIcon({
  name,
  size = 20,
  strokeWidth = 1.5,
  className,
}: DynamicHugeIconProps) {
  // Store [resolvedName, iconData] so changing `name` derives loading state without sync setState
  const [resolved, setResolved] = useState<{
    name: string;
    data: IconSvgElement;
  } | null>(() =>
    cachedModule?.[name] ? { name, data: cachedModule[name] } : null,
  );

  useEffect(() => {
    if (!name || cachedModule?.[name]) return;

    let cancelled = false;

    loadIconModule()
      .then((mod) => {
        if (!cancelled) {
          setResolved({
            name,
            data: mod[name] ?? FlagIcon,
          });
        }
      })
      .catch(() => {
        if (!cancelled) {
          setResolved({ name, data: FlagIcon });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [name]);

  const iconData =
    cachedModule?.[name] ??
    (resolved?.name === name ? resolved.data : FlagIcon);

  return (
    <HugeiconsIcon
      icon={iconData}
      size={size}
      strokeWidth={strokeWidth}
      className={className}
    />
  );
}
