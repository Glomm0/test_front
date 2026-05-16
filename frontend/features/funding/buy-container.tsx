import { WrappedText } from "@/shared/components/text";
import { Avatar } from "../user/avatar";
import { Button } from "@/shared/components/button";
import { useUnit } from "effector-react";
import { openModal } from "@/shared/components/modal";
import { BuyPointsModal } from "../buy/buy-modal-content";

export interface BuyContainerProps {
  price: number;
  image: string;
  onClick?: () => void;
  memberCount: number;
  purchasedCount: number;
}
const text = "Drop Points price:";
export const BuyContainer = ({
  price,
  image,
  onClick,
  memberCount,
  purchasedCount,
}: BuyContainerProps) => {
  const memberAndPurchuasedText = `${memberCount} members & ${purchasedCount} purchased`;
  return (
    <div className="bg-[#253341] py-3 px-2 rounded-2xl">
      <div className="flex justify-between">
        <div className="flex items-center gap-[10px]">
          <Avatar url={image} />
          <div>
            <WrappedText
              content={text}
              color="text-font-secondary/45"
              size="text-[12px]"
            />
            <WrappedText content={price + " TON"} size="text-[16px]" />
          </div>
        </div>
        <div className="min-w-16">
          <Button
            label="Buy"
            variant="secondary"
            onClick={() => {
              console.log(123);
              openModal(<BuyPointsModal />);
            }}
          />
        </div>
      </div>
      <hr className="border-t border-white/10 my-4" />
      <div>
        {"🔥 "}
        <WrappedText
          content={memberAndPurchuasedText}
          color="text-font-secondary/75"
          classes="inline"
        />
      </div>
    </div>
  );
};
