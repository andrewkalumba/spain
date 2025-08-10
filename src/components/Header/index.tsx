import Link from "next/link"
import Logo from "../Logo"

type HeaderProp = {
    title: string
}

const navItems = [
    { name: "Home", href: "/" },
    { name: "Hotel", href: "/hotel" },
    { name: "Andrew & Lynett", href: "/andrew" },
    { name: "Spanish Food", href: "/spanishFood" }
]

const Header = ({ title }: HeaderProp) => {
    // const Pathname = usePathname()
    // const isSpanishFood = Pathname === "/spanishFood"

    return (
        <div className="flex justify-between bg-[#006E90]">
            <Logo />
            <h1 className=" p-[16px] m-0 text-3xl text-center">{title}</h1>
            <div className="flex justify-center items-center p-3">
                {navItems.map((item, index) =>
                    <Link className="p-3" key={index} href={item.href}>{item.name}</Link>)}
                  {/* {isSpanishFood && <Cart />}  */}
            </div>

        </div>
    )
}
export default Header