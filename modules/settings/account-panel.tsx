"use client";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useSession } from "@/lib/auth-client";

const AccountPanel = () => {
  const { data } = useSession();
  return (
    <div className="flex items-center flex-col gap-4">
      <Avatar className="size-22">
        <AvatarImage src={data?.user.image ?? undefined} />
        <AvatarFallback>{data?.user.name[0]}</AvatarFallback>
      </Avatar>
      <div className="w-full max-w-96 flex flex-col gap-4">
        <div>
          <Label htmlFor="inp-name">Name</Label>
          <Input
            id="inp-name"
            value={data?.user.name}
            contentEditable={false}
          />
        </div>
        <div>
          <Label htmlFor="inp-email">Email</Label>
          <Input
            id="inp-email"
            value={data?.user.email}
            contentEditable={false}
          />
        </div>
      </div>
    </div>
  );
};

export default AccountPanel;
