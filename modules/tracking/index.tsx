import CreateCategoryDialog from "@/modules/tracking/components/create-category";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Separator } from "@/components/ui/separator";
import { FlagIcon, PlayCircleIcon, PlusIcon } from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { prisma } from "@/lib/prisma";
import { DynamicHugeIcon } from "@/components/utils/dynamic-huge-icon";

const TrackerPage = async () => {
  const projects = await prisma.activityCategory.findMany({});

  return (
    <div className="p-4">
      <div className="bg-linear-30 from-chart-2 to-chart-1 flex items-center justify-between p-4 rounded-xl">
        <div className="flex-1 max-w-lg">
          <Input className="h-10" placeholder="What are you working on?" />
        </div>
        <div className="flex items-center gap-6">
          <Select>
            <SelectTrigger className="w-[180px]">
              <SelectValue placeholder="Projects" />
            </SelectTrigger>
            <SelectContent className="p-2">
              <SelectGroup>
                <CreateCategoryDialog>
                  <Button size={"sm"} className="w-full" variant={"ghost"}>
                    <HugeiconsIcon icon={PlusIcon} /> Create New
                  </Button>
                </CreateCategoryDialog>
              </SelectGroup>
              <Separator className="my-2" />
              <SelectGroup>
                {projects.map((project) => (
                  <SelectItem value={project.title} key={project.title}>
                    <DynamicHugeIcon name={project.icon} /> {project.title}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
          <Separator orientation="vertical" className="bg-primary" />
          <Button variant={"ghost"} size={"icon"}>
            <HugeiconsIcon icon={FlagIcon} />
          </Button>
          <Separator orientation="vertical" className="bg-primary" />
          <span className="text-lg font-bold font-heading">00:00:00</span>
          <Button>
            <HugeiconsIcon icon={PlayCircleIcon} /> Start
          </Button>
        </div>
      </div>
    </div>
  );
};

export default TrackerPage;
