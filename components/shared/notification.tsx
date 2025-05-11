"use client";

import { useEffect, useState } from "react";
import { Button } from "../ui/button";
import { Bell } from "lucide-react";
import Link from "next/link";
import { getCount } from "@/actions/notification.action";
import { useAuth } from "@clerk/nextjs";

function Notification() {
  const [count, setCount] = useState(0);

  const { userId } = useAuth();

  useEffect(() => {
    const fetchCount = async () => {
      try {
        const data = await getCount(userId!);
        setCount(data);
      } catch (error) {
        setCount(0);
      }
    };

    userId && fetchCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <Button
      size={"icon"}
      variant={count === 0 ? "ghost" : "secondary"}
      asChild
      className="relative"
      aria-label="Notification"
    >
      <Link href="/profile/notifications">
        <Bell />
        {count > 0 ? (
          <div className="absolute -right-2 -top-2 flex size-6 items-center justify-center rounded-full bg-destructive">
            {count}
          </div>
        ) : null}
      </Link>
    </Button>
  );
}

export default Notification;
