import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa"
import { IoMdMail } from "react-icons/io"
import SocialLink from "../components/SocialLink"

const SOCIALS = [
    {
        icon: <FaFacebookF/>,
        link: "#",
        color: "hover:bg-blue-500"
    },
    {
        icon: <FaYoutube />,
        link: "#",
        color: "hover:bg-red-500"
    },
    {
        icon: <FaInstagram />,
        link: "#",
        color: "hover:bg-orange-500"
    },
    {
        icon: <IoMdMail />,
        link: "#",
        color: "hover:bg-yellow-500"
    }
]


const Footer = () => {
    const date = new Date().getFullYear();

    return (
        <footer className="bg-gray-a">
            <div className="py-2 flex justify-between items-center container mx-auto">
                <p className="text-white text-[.6rem]">Designed and Implemented by VALOORES - &copy; Copyright {date} - Lebanese School of Qatar</p>
                <div className="flex gap-2 items-center">
                    {SOCIALS.map((e, i) => <SocialLink key={i} link={e.link} icon={e.icon} color={e.color} index={i} lastIndex={SOCIALS.length - 1} addedStyle={"rounded-full !border-none"}/>)}
                </div>
            </div>
        </footer>
    )
}

export default Footer