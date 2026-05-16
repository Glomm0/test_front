import { WrappedText } from "@/shared/components/text";

export interface RaisedBarProps {
  raisedAmount: number;
  totalAmount: number;
}
const text = "💎 Total funds raised ";
const goalText = "First round goal";
export const RaisedBar = ({ raisedAmount, totalAmount }: RaisedBarProps) => {
  const percent = (raisedAmount / totalAmount) * 100 + "%";
  return (
    <div className="flex flex-col gap-[15px] font-display text-font-secondary/75">
      <WrappedText
        content={text + raisedAmount + " TON"}
        color="text-font-secondary/75"
      />
      <div className="relative w-full flex justify-center items-center bg-bg-secondary/10 rounded-[10px] min-h-5">
        <div className="z-10 text-font-primary text-[10px] font-thin">
          {percent}
        </div>
        <div
          className="absolute z-0 left-0 bg-blue-600 h-4 rounded-full min-h-5"
          style={{ width: percent }}
        ></div>
      </div>
      <div className="text-[10px]">{goalText + " " + totalAmount + " TON"}</div>
    </div>
  );
};
