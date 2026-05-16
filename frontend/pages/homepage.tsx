import { FundingContainer } from "@/widgets/funding-container"
import { HorizontalMenu } from "@/widgets/horizontal-menu"
import { Leaderboard } from "@/widgets/leaderboard"
import { TextContainer } from "@/widgets/text-conatainer"
import { UserCard } from "@/widgets/user-card"

const text = "Create sustained impact. Support verified projects. Get regular updates. Save tax. Use web3."
export const HomePage = ()=>{
    return <div className="h-full">
        <UserCard/>
        <TextContainer content={text}/>
        <FundingContainer/>
        <HorizontalMenu/>
        <Leaderboard/>
    </div>
}