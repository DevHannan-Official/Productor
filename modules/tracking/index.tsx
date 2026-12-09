"use client";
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
import {
  FlagIcon,
  Loader,
  PlayCircleIcon,
  PlusIcon,
  StopIcon,
} from "@hugeicons/core-free-icons";
import { HugeiconsIcon } from "@hugeicons/react";
import { DynamicHugeIcon } from "@/components/utils/dynamic-huge-icon";
import { useEffect, useState } from "react";
import { fetchAllProjects } from "./actions/projects";
import {
  fetchActiveTracking,
  startTracking,
  stopTracking,
} from "./actions/activity";
import { formatDuration } from "./utils/time";
import { differenceInSeconds } from "date-fns";

const TrackerPage = () => {
  const [project, setProjects] = useState<
    | {
        id: string;
        title: string;
        icon: string;
        createdAt: Date;
        updatedAt: Date;
      }[]
    | null
  >(null);

  const [activityData, setActivityData] = useState({
    title: "",
    projectId: "",
  });

  useEffect(() => {
    const fetchProjects = async () => {
      const projects = await fetchAllProjects();
      setProjects(projects);
    };
    fetchProjects();
  }, []);

  const [activeActivity, setActiveActivity] = useState<{
    id: string;
    title: string;
    userId: string;
    projectId: string;
    startTime: Date;
    endTime: Date | null;
    duration: number | null;
    createdAt: Date;
    updatedAt: Date;
  } | null>(null);

  const [elapsed, setElapsed] = useState("00:00:00");
  const [loading, setLoading] = useState(false);

  async function handleStart() {
    try {
      setLoading(true);
      const activity = await startTracking(
        activityData.title,
        activityData.projectId,
      );
      console.log(activity);
      setActiveActivity(activity);
    } finally {
      setLoading(false);
    }
  }
  async function handleStop() {
    if (!activeActivity) return null;
    try {
      setLoading(true);
      await stopTracking(activeActivity?.id as string);

      setActiveActivity(null);
      setElapsed("00:00:00");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const fetchActivity = async () => {
      const activity = await fetchActiveTracking();
      setActiveActivity(activity);
    };

    if (!activeActivity) {
      fetchActivity();
    }
  }, [activeActivity]);

  useEffect(() => {
    setTimeout(() => {
      setElapsed(
        formatDuration(
          differenceInSeconds(new Date(), activeActivity?.startTime as Date) ||
            0,
        ),
      );
    }, 1000);
  });
  return (
    <div className="p-4">
      <div className="bg-linear-30 from-chart-2 to-chart-1 flex items-center justify-between p-4 rounded-xl">
        <div className="flex-1 max-w-lg">
          <Input
            className="h-10"
            placeholder="What are you working on?"
            value={activeActivity?.title || activityData.title}
            onChange={(e) =>
              setActivityData({ ...activityData, title: e.target.value })
            }
          />
        </div>
        <div className="flex items-center gap-6">
          <Select
            value={activeActivity?.projectId || activityData.projectId}
            onValueChange={(v) =>
              setActivityData({ ...activityData, projectId: v })
            }
          >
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
                {project?.map((project) => (
                  <SelectItem value={project.id} key={project.title}>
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
          <span className="text-lg font-bold font-heading flex items-center gap-1.5">
            {loading && (
              <HugeiconsIcon icon={Loader} className="animate-spin" size={18} />
            )}
            {elapsed || "00:00:00"}
          </span>
          {activeActivity?.id ? (
            <Button onClick={handleStop}>
              <HugeiconsIcon icon={StopIcon} /> Stop
            </Button>
          ) : (
            <Button onClick={handleStart}>
              <HugeiconsIcon icon={PlayCircleIcon} />
              Start
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TrackerPage;
