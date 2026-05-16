import { Button } from "@/shared/components/button"
import { WrappedText } from "@/shared/components/text"

export interface TextContainerProps{
    content: string
}

export const TextContainer = ({content}:TextContainerProps) => {
    return <div className="flex flex-col gap-[10px] mb-4">
        <WrappedText content={content} color="text-font-secondary" size="text-[16px]"/>
        <Button label="Read More" variant="secondary"/>
    </div>
}