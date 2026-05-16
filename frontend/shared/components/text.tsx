export interface WrappedTextProps{
    content:string;
    size?:string;
    color?:string;
    classes?:string
}

export const WrappedText = ({content, size = "text-[12px]", color = "text-font-primary",classes = ''}:WrappedTextProps) =>{
    return <div className={`w-full font-display text-left leading-tight ${color} ${size} ${classes}`}>
            {content}
          </div>
}