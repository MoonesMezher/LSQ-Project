const SocialLink = ({ link, icon, color, index, lastIndex, addedStyle }) => {
    return index === lastIndex
    ? <a className={`text-white py-1 duration-300 text-[1rem] px-1 ${color} ${addedStyle}`} href={link}>{icon}</a>
    : <a className={`text-white py-1 duration-300 border-r px-1 border-white border-solid text-[1rem] ${color} ${addedStyle}`} href={link}>{icon}</a>
}

export default SocialLink;