import Image from "next/image"
import CardLayout from "../../Common/CardLayout"

const ExpertiseCard = ({ data }) => {
    return (
        <CardLayout>
            <div className="h-full space-y-2 p-8 card_stylings flex flex-col items-center justify-center">
                <div className=" text-Snow">{data.title}</div>
                <Image src={data.image} alt={data.title} width={100} height={100} className="object-fill w-full h-[200px] rounded-lg"/>
            </div>
        </CardLayout>
    )
}

export default ExpertiseCard