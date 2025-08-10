interface SubTitleProp {
    title: string
}

const SubTitle = ({title}:SubTitleProp) => {
    return (
        <div>{title}</div>

    )
}
export default SubTitle