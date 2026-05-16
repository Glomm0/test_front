export interface ButtonProps{
    
    label:string,
    onClick?:()=>void
    disabled?:boolean
    variant:'primary'|'secondary'
    isSelected?:boolean
    classes?:string
    textSize?:string
}

export const Button = ({label,onClick,disabled = false,isSelected =false,variant,classes='', textSize='text-sm'}:ButtonProps) => {
    const buttonColor = variant === 'primary' ? 'bg-bg-primary hover:bg-bg-primary-hover active:bg-bg-primary-clicked' : 'bg-bg-secondary/10 hover:bg-bg-secondary-hover/20 active:bg-bg-secondary-clicked'
    const selectedClass = isSelected ? "bg-white" : buttonColor
    const textColor = isSelected ? "text-gray-600" : "text-font-primary"
    return (
        <button disabled={disabled} className={`${textColor} ${textSize} flex w-full min-w-max justify-center items-center text-center py-[10px] px-3 rounded-[14px] ${selectedClass} ${classes}`} onClick={onClick}>
            {label}
        </button>
    )
}