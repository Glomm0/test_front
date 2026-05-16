"use client";
import { $user } from "@/shared/auth/model";
import { Avatar } from "@/features/user/avatar";
import { Points } from "@/features/user/points";
import { $transactions, $usersSortedByPoints } from "@/shared/api/get-transactions";
import { useUnit } from "effector-react";
import { WrappedText } from "@/shared/components/text";

export const UserCard = () => {
  const user = useUnit($user);
  const sortedUsers = useUnit($usersSortedByPoints)
  const transactions = useUnit($transactions);
  const userPoints = transactions?.find((item) => item?.user?.tgId == user?.id)
    ?.user?.points;
  const rank = sortedUsers.findIndex((item) => item?.tgId == user?.id) + 1;
  const strRank = rank == -1 ? 'N/A' : rank.toString();
  return (
    <div className="flex flex-row justify-between align-middle mb-5">
      <div className="flex gap-3">
        <Avatar url={user?.photo_url} />
        <div className="flex flex-col align-top items-center gap-y-1">
          <WrappedText content={user?.nickname} size="text-[16px]"/>
          <WrappedText content={"Your rank #"+strRank} size="text-[10px]" color="text-font-secondary/45"/>
        </div>
      </div>
      <Points pointsAmount={userPoints} />
    </div>
  );
};
