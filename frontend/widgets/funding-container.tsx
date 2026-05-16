"use client"
import { BuyContainer } from "@/features/funding/buy-container";
import { RaisedBar } from "@/features/funding/raised-bar";
import { $stats } from "@/shared/api/get-stats";
import { Button } from "@/shared/components/button";
import { useUnit } from "effector-react";

export const FundingContainer = () => {
    const stats =useUnit($stats);
    const totalRaised = stats?.totalRaised ?? 0;
    const goal = stats?.goal ?? 0;
    const dropPointImage = stats?.dropPointImage ?? "";
    const dropPointPrice = stats?.wallet.tonToPointsRate ?? 0;
    const memberCount = stats?.membersCount ?? 0;
    const purchasedCount = stats?.purchasedCount ?? 0;
    return (
    <div className="flex flex-col border rounded-2xl border-white/20 pt-4 pb-3 px-3 gap-3 mb-5">
      <RaisedBar raisedAmount={totalRaised} totalAmount={goal}/>
      <BuyContainer image={dropPointImage} price={dropPointPrice} memberCount={memberCount} purchasedCount={purchasedCount}/>
      <Button label="Get Drop points!" variant="primary"/>
    </div>
  );
};
