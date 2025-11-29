import { FaFacebookF, FaInstagram, FaYoutube } from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import Logo from "../../public/LSQ.png"
import SocialLink from "../components/SocialLink";

/* Static Data */
const LINKS = [
    {
        link: "#",
        text: "Student Login"
    },
    {
        link: "#",
        text: "Parents Login"
    },
    {
        link: "#",
        text: "Staff Login"
    }
]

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

const PAGES = [
    {
        link: "#",
        title: "Home",
        subLinks: [],
        isClickable: true
    },
    {
        link: "#",
        title: "About Us",
        subLinks: [
            {
                title: "History",
                link: "#"
            },
            {
                title: "Mission & Vission",
                link: "#"
            },
        ],
        isClickable: true
    },
    {
        link: "#",
        title: "Departments",
        subLinks: [
            {
                title: "D 1",
                link: "#"
            },
            {
                title: "D 2",
                link: "#"
            },
        ],
        isClickable: false
    },
    {
        link: "#",
        title: "Parents",
        subLinks: [
            {
                title: "P 1",
                link: "#"
            },
            {
                title: "P 2",
                link: "#"
            },
            {
                title: "P 3",
                link: "#"
            },
        ],
        isClickable: false
    },
]

/* Components */
const Link = ({ link, text, index, lastIndex }) => {
    return index === lastIndex
        ? <a className="text-white text-[.6rem]" href={link}>{text}</a>
        : <a className="text-white text-[.6rem] border-r pr-1 border-white border-solid" href={link}>{text}</a>
}

const PageLink = ({ item }) => {
    return item.isClickable
    ? <a className="page-link relative text-black" href={item.link}>
        <span className="duration-300 hover:text-primary">{item.title}</span>
        <ul className="hidden flex-col absolute left-0 bottom-0 translate-y-full bg-white min-w-[100px]">
            {item.subLinks.map((e, i) => <a className="py-2 px-1 duration-300 hover:text-primary text-[.8rem]" href={e.link} key={i}>{e.title}</a>)}
        </ul>
    </a>
    : <div className="page-link relative text-black">
        <span className="duration-300 hover:text-primary">{item.title}</span> 
        <ul className="hidden flex-col absolute left-0 bottom-0 translate-y-full bg-white min-w-[100px]">
            {item.subLinks.map((e, i) => <a className="py-2 px-1 duration-300 hover:text-primary text-[.8rem]" href={e.link} key={i}>{e.title}</a>)}
        </ul>
    </div>
}


const Header = () => {
    return (
        <header className="shadow shadow-gray-b bg-white">
            <div className="bg-primary">
                <div className="container mx-auto flex justify-end items-center gap-2">
                    <div className="flex gap-1">{LINKS.map((e, i) => <Link key={i} link={e.link} text={e.text} index={i} lastIndex={LINKS.length - 1}/>)}</div>
                    <div className="flex">{SOCIALS.map((e, i) => <SocialLink key={i} link={e.link} icon={e.icon} color={e.color} index={i} lastIndex={SOCIALS.length - 1}/>)}</div>
                </div>
            </div>
            <div className="bg-white py-2 container mx-auto flex justify-between">
                <div className="w-[60px] overflow-hidden">
                    <img src={Logo} alt="LSQ Logo" />
                </div>
                <div className="flex gap-2 items-center">
                    {PAGES.map((item, i) => <PageLink item={item} key={i}/>)}
                </div>
            </div>
        </header>
    )
}

export default Header