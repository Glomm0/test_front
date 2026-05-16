export interface PointsProps{
    pointsAmount?:number;
}

export const Points= ({pointsAmount}:PointsProps)=>{
    const formattedPoints = pointsAmount?.toLocaleString('en-US', {style:'decimal'})
    return (
        <div className="max-h-10 text-font-primary border-white/20 relative flex items-center justify-center px-6 py-1 rounded-[10px] border">
            <div className='text-sm font-normal font-display leading-tight'>{formattedPoints ?? 0}</div>
            <div className='bg-bg text-[10px] font-normal font-display leading-tight absolute -bottom-[10px] flex justify-center py-[2px] px-3'>Points</div>
        </div>
        
    )
}