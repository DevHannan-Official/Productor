"use client";

import { useState, useEffect, ReactNode } from "react";
import { HugeiconsIcon } from "@hugeicons/react";
import {
  Book02Icon,
  CodeIcon,
  Dumbbell01Icon,
  Folder03Icon,
  Gamepad01Icon,
  Mortarboard01Icon,
  SearchIcon,
} from "@hugeicons/core-free-icons";
import { DynamicHugeIcon } from "../../../components/utils/dynamic-huge-icon";
import { createCategory } from "@/modules/tracking/actions/category";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Separator } from "@/components/ui/separator";

const FEATURED_ICONS = [
  { name: "Folder03Icon", data: Folder03Icon },
  { name: "CodeIcon", data: CodeIcon },
  { name: "Dumbbell01Icon", data: Dumbbell01Icon },
  { name: "Gamepad01Icon", data: Gamepad01Icon },
  { name: "Mortarboard01Icon", data: Mortarboard01Icon },
  { name: "Book02Icon", data: Book02Icon },
];

export default function CreateCategoryDialog({
  children,
}: {
  children: ReactNode;
}) {
  const [open, setOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [selectedIcon, setSelectedIcon] = useState("Folder03Icon");
  const [search, setSearch] = useState("");
  const [searchResults, setSearchResults] = useState<string[]>([]);
  const [isSaving, setIsSaving] = useState(false);

  function handleSearchChange(value: string) {
    setSearch(value);
    if (!value.trim()) {
      setSearchResults([]);
    }
  }

  useEffect(() => {
    const query = search.trim();
    if (!query) return;

    let ignore = false;
    const timer = setTimeout(async () => {
      try {
        const res = await fetch(`/api/icons?q=${encodeURIComponent(query)}`);
        const data = await res.json();

        if (!ignore) {
          const rawList = Array.isArray(data)
            ? data
            : Array.isArray(data?.icons)
              ? data.icons
              : Array.isArray(data?.results)
                ? data.results
                : [];

          const normalizedNames = rawList
            .map((item: unknown) =>
              typeof item === "string"
                ? item
                : typeof item === "object" && item !== null && "name" in item
                  ? String((item as { name: unknown }).name)
                  : "",
            )
            .filter(Boolean);

          setSearchResults(normalizedNames);
        }
      } catch {
        if (!ignore) {
          setSearchResults([]);
        }
      }
    }, 250);

    return () => {
      ignore = true;
      clearTimeout(timer);
    };
  }, [search]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim() || isSaving) return;

    setIsSaving(true);
    try {
      await createCategory({
        title: title.trim(),
        icon: selectedIcon,
      });
      setTitle("");
      setSelectedIcon("FlagIcon");
      setSearch("");
      setSearchResults([]);
      setOpen(false);
    } finally {
      setIsSaving(false);
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>

      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>New Project</DialogTitle>
          <DialogDescription>
            Create a new project for your activities.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="flex items-center gap-2">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-xl border bg-muted/50">
              <DynamicHugeIcon name={selectedIcon} size={20} />
            </div>
            <Input
              placeholder="Category title (e.g., Fitness, Coding)"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
            />
          </div>

          <Separator className="mt-2 mb-6" />
          <div className="space-y-2">
            <div className="relative flex items-center">
              <HugeiconsIcon
                icon={SearchIcon}
                className="pointer-events-none absolute left-3 text-muted-foreground"
                size={18}
              />
              <Input
                placeholder="Search 6,000+ icons (e.g., dumbbell, code, book)..."
                value={search}
                className="pl-9"
                onChange={(e) => handleSearchChange(e.target.value)}
              />
            </div>

            <div className="grid max-h-52 grid-cols-[repeat(auto-fill,minmax(2.5rem,1fr))] justify-items-center gap-2 overflow-y-auto rounded-md border p-2">
              {!search.trim() ? (
                FEATURED_ICONS.map((item) => {
                  const isSelected = selectedIcon === item.name;
                  return (
                    <Button
                      key={item.name}
                      type="button"
                      variant={isSelected ? "chart" : "ghost"}
                      size="icon"
                      title={item.name}
                      onClick={() => setSelectedIcon(item.name)}
                      className={cn("size-10")}
                    >
                      <HugeiconsIcon icon={item.data} size={20} />
                    </Button>
                  );
                })
              ) : searchResults.length > 0 ? (
                searchResults.map((iconName) => {
                  const isSelected = selectedIcon === iconName;
                  return (
                    <Button
                      key={iconName}
                      type="button"
                      variant={isSelected ? "chart" : "ghost"}
                      size="icon"
                      title={iconName}
                      onClick={() => setSelectedIcon(iconName)}
                      className={cn("size-10")}
                    >
                      <DynamicHugeIcon name={iconName} size={20} />
                    </Button>
                  );
                })
              ) : (
                <p className="col-span-full py-6 text-center text-sm text-muted-foreground">
                  No icons found for &ldquo;{search}&rdquo;
                </p>
              )}
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="ghost"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSaving || !title.trim()}>
              {isSaving ? "Saving..." : "Save Project"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
