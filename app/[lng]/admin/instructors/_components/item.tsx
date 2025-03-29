"use client";
import { sendNotification } from "@/actions/notification.action";
import { updateUser } from "@/actions/user.action";
import { IUser } from "@/app.types";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { TableCell, TableRow } from "@/components/ui/table";
import { MoreHorizontal } from "lucide-react";
import { usePathname } from "next/navigation";
import React from "react";
import { toast } from "sonner";

interface Props {
  item: IUser;
}

const Item = ({ item }: Props) => {
  const pathname = usePathname();

  const onRoleChange = () => {
    const msg = item.role === "instructor" ? "disapprove" : "approve";
    const isConfirm = confirm(`Are you sure you want to ${msg} this user?`);

    if (isConfirm) {
      const upd = updateUser({
        clerkId: item.clerkId,
        updatedData: { role: item.role === "user" ? "instructor" : "user" },
        path: pathname,
      });

      const not = sendNotification(
        item.clerkId,
        `messageRoleChanged ${item.role === "user" ? "instructor" : "user"}`,
      );

      const promise = Promise.all([upd, not]);

      toast.promise(promise, {
        loading: "Loading...",
        success: `${msg} successfully.`,
        error: "Something went wrong. Please try again.",
      });
    }
  };

  const onAdmin = () => {
    const isConfirm = confirm(`Are you sure you want to user an admin?`);

    if (isConfirm) {
      const upd = updateUser({
        clerkId: item.clerkId,
        updatedData: { isAdmin: true },
        path: pathname,
      });

      const not = sendNotification(
        item.clerkId,
        item.isAdmin ? "messageYoureNotAdmin" : "messageYoureAdmin",
      );

      const promise = Promise.all([upd, not]);

      toast.promise(promise, {
        loading: "Loading...",
        success: `Successfully.`,
        error: "Something went wrong. Please try again.",
      });
    }
  };

  const onDelete = () => {
    const isConfirm = confirm(
      `Are you sure you want to delete this instructor?`,
    );

    if (isConfirm) {
      const upd = updateUser({
        clerkId: item.clerkId,
        updatedData: { approvedInstructor: false, role: "user" },
        path: pathname,
      });

      const not = sendNotification(item.clerkId, "messageDeletedInstructor");
      const promise = Promise.all([upd, not]);

      toast.promise(promise, {
        loading: "Loading...",
        success: `Successfully.`,
        error: "Something went wrong. Please try again.",
      });
    }
  };

  return (
    <TableRow>
      <TableCell className="capitalize">
        {item.isAdmin ? "Admin/" : ""}
        {item.role}
      </TableCell>
      <TableCell>{item.email}</TableCell>
      <TableCell
        className="cursor-pointer text-primary hover:underline"
        onClick={() => window.open(item.website, "_blank")}
      >
        {item.website.replace(/^https?:\/\//, "")}
      </TableCell>
      <TableCell
        className="cursor-pointer text-xs text-primary hover:underline"
        onClick={() => window.open(item.youtube, "_blank")}
      >
        {item.youtube.replace(
          /^https?:\/\/(www\.)?youtube\.com\/(channel\/|user\/|c\/)?/,
          "",
        )}
      </TableCell>
      <TableCell
        className="cursor-pointer text-xs text-primary hover:underline"
        onClick={() => window.open(item.github, "_blank")}
      >
        {item.github
          .replace(/^https?:\/\/(www\.)?github\.com/, "")
          .replace(/\//g, "")}
      </TableCell>
      <TableCell className="text-xs">{item.job}</TableCell>
      <TableCell className="text-right">
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button size={"icon"} variant={"ghost"}>
              <MoreHorizontal className="size-6" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent>
            <DropdownMenuLabel>Manage</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem onClick={onRoleChange}>
              {item.role === "instructor" ? "Disapprove" : "Approve"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onAdmin}>
              {item.isAdmin ? "Remove Admin" : "Make Admin"}
            </DropdownMenuItem>
            <DropdownMenuItem onClick={onDelete}>Delete</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </TableCell>
    </TableRow>
  );
};

export default Item;
