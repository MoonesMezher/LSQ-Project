import { FaUser } from "react-icons/fa"
import { FaEye, FaGraduationCap, FaUsers } from "react-icons/fa6"
import BG from "./assets/botball2-e1537215873209.jpg"

const CARDS = [
  {
    title: "Student Login",
    desc: "I can view my learning resources, assessment results, and daily attendance.",
    link: "#",
    icon: <FaGraduationCap className="text-[3rem] font-bold"/>
  },
  {
    title: "Parents Login",
    desc: "I can view my learning resources, assessment results, and daily attendance. I can view my learning resources, assessment results, and daily attendance.",
    link: "#",
    icon: <FaUsers className="text-[3rem] font-bold"/>
  },
  {
    title: "Staff Login",
    desc: "I can view my learning resources, assessment results, and daily attendance. I can view my learning resources, assessment results, and daily attendance.",
    link: "#",
    icon: <FaUser  className="text-[3rem] font-bold"/>
  },
  {
    title: "Alumini Login",
    desc: "I can view my learning resources, assessment results, and daily attendance. I can view my learning resources, assessment results, and daily attendance.",
    link: "#",
    icon: <FaEye  className="text-[3rem] font-bold"/>
  },
]
const App = () => {
  return (
    <div>
      <section className="bg-primary">
        <div className="container mx-auto">
          <div className="grid grid-cols-4 gap-4 py-5">
            {CARDS.map((e, i) => <div key={i} className="flex flex-col gap-4 items-center text-white">
              {e.icon}
              <h2 className="text-2xl font-bold">{e.title}</h2>
              <p className="text-center min-h-[110px] text-[.8rem]">{e.desc}</p>
              <a className="border-2 border-white border-solid py-1 px-3 rounded-[5px]" href={e.link}>Login</a>
            </div>)}
          </div>
        </div>
      </section>

      <section className="bg-transparent flex flex-col justify-center items-center py-20 relative pb-40">
        <div className="w-full h-full fixed left-0 -z-1 translate-y-[-50%]">
          <img className="grayscale-75" src={BG} alt="Bg Image"/>
        </div>
        <h2 className="font-bold text-2xl mb-2 text-white">lebanese school</h2>
        <p className="max-w-[500px] text-center text-white">I can view my learning resources, assessment results, and daily attendance. I can view my learning resources, assessment results, and daily attendance.</p>
        <div className="w-[130%] rotate-[-5deg] translate-x-[-50%] h-[100px] bg-white absolute left-[50%] bottom-[-50px]"></div>
      </section>
      <div className="w-full h-[100px] bg-white"></div>
    </div>
  )
}

export default App