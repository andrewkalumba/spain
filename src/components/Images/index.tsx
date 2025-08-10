interface ImageProp {
    image:string
    text:string
}
const Images = ({image, text}:ImageProp) => {
    return (
        <div>
            <img src={image} alt={text} width={500} height={500}/>
        </div>
    )
}
export default Images