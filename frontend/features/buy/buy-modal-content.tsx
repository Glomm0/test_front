import { Button } from "@/shared/components/button";

export const BuyPointsModal = () => {
  return (
    <div className="flex flex-col gap-5 text-white font-display">
      <div>
        <div className="rounded-xl bg-[#15202B] px-5 py-4 flex items-center justify-between">
          <button className="text-xl text-font-secondary">−</button>

          <div className="text-center">
            <div className="text-2xl font-semibold tracking-wider">
              2.000,75
            </div>
          </div>

          <button className="text-xl text-font-secondary">+</button>
        </div>
        <div className="text-xs text-font-secondary mt-1 text-center">
          You must buy at least 100 points
        </div>
      </div>
      <div>
        <p className="text-xs text-font-secondary mb-2">
          Set expiration date and time
        </p>

        <div className="flex gap-3">
          <select className="h-12 rounded-xl bg-[#15202B] px-4 text-sm outline-none">
            <option>TON</option>
          </select>

          <input
            type="text"
            placeholder="200.7500"
            className="flex-1 h-12 rounded-xl bg-[#15202B] px-4 text-sm outline-none"
          />
        </div>
      </div>
      <Button label="Buy" variant="primary" />
    </div>
  );
};
