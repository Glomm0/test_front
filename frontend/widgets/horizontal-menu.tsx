import { Button } from "@/shared/components/button"

export const HorizontalMenu = ()=>{
    return <div className="flex w-full gap-2 max-h-[30px] overflow-x-auto snap-x scroll-smooth touch-pan-x scrollbar-hide mb-2">
        <Button classes="snap-start" variant='secondary' textSize="text-[12px]" label="Holders leaderboard" isSelected/>
        <Button variant='secondary' textSize="text-[12px]" label="Latest transfers"/>
        <Button variant='secondary' textSize="text-[12px]" label="TOP users"/>
        <Button variant='secondary' textSize="text-[12px]" label="TOP users"/>
        <Button classes="snap-end" variant='secondary' textSize="text-[12px]" label="TOP users"/>
    </div>
}