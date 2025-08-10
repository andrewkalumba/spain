type ContainerProp = {
    image: string
    text: string
}

const ReusableContainer = ({ image, text }: ContainerProp) => {
    return (
        <div>
            <div>{text}</div>
            <img src={image} alt="image" />
        </div>
    )
}
export default ReusableContainer 