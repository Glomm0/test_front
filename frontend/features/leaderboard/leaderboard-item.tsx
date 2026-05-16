import { WrappedText } from "@/shared/components/text";
import { Avatar } from "../user/avatar";

export interface LeaderboardItemProps {
  image: string;
  username: string;
  place: number;
  coinAmount: number;
}

export const LeaderboardItem = ({
  image,
  username,
  place,
  coinAmount,
}: LeaderboardItemProps) => {
  return (
    <div className="flex justify-between w-full">
      <div className="flex gap-2">
        <Avatar url={image} variant="big" />
        <div className="flex flex-col gap-1 items-center justify-center">
          <WrappedText content={username} size="text-[16px]" />
          <WrappedText
            content={coinAmount + " TON"}
            color="text-font-secondary/45"
            size="text-[16px]"
          />
        </div>
      </div>
      <div className="flex justify-center items-center">
        <WrappedText
          content={"#" + (place + 1)}
          color="text-font-secondary/45"
          size="text-[16px]"
        />
      </div>
    </div>
  );
};
