"use client";
import { LeaderboardItem } from "@/features/leaderboard/leaderboard-item";
import { $usersSortedByPoints } from "@/shared/api/get-transactions";
import { useUnit } from "effector-react";

export const Leaderboard = () => {
  const sortedUsers = useUnit($usersSortedByPoints);
  return (
    <div className="flex flex-row p-3 gap-6 border rounded-2xl border-white/10 flex-wrap overflow-auto max-h-96">
      {sortedUsers.map((user, i) => {
        return (
          <div key={user.tgId} className="w-full">
            <LeaderboardItem
              image={user.photoUrl ?? ""}
              place={i}
              username={user.username}
              coinAmount={user.points}
            />
            {i < sortedUsers.length - 1 && (
              <hr className="border-white/10 m-2" />
            )}
          </div>
        );
      })}
    </div>
  );
};
