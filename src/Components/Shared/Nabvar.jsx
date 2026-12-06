import { NavLink } from "react-router"

const Nabvar = () => {
    return (
        <header className="mx-auto container px-4 xl:px-0">
            <nav className="flex h-[100px] items-center justify-between">
                <a href="#" className="flex items-center gap-2">
                    <span className="relative block h-[22px] w-[34px]">
                        <span
                            className="absolute left-0 top-0 h-[22px] w-[22px] rounded-full bg-[#88B6F5] shadow-[0_4px_8px_rgba(21,101,216,0.25)]"></span>
                        <span
                            className="absolute right-0 top-0 h-[22px] w-[22px] rounded-full bg-[#5C9BF0]/80 shadow-[0_4px_8px_rgba(21,101,216,0.25)]"></span>
                    </span>
                    <span className="leading-none">
                        <span className="block pl-1 text-[10px] font-bold text-black">LOGO</span>
                        <span className="block text-[3.5px] text-black/70">Lorem ipsum dolor sit amet</span>
                    </span>
                </a>

                <ul className="hidden items-center gap-10 text-base text-navy lg:flex">
                    <li><NavLink to="/" className="hover:text-primary">Home</NavLink></li>
                    <li><NavLink to="/about" className="hover:text-primary">About</NavLink></li>


                    <li>
                        <a href="#"
                            className="inline-flex h-12 w-[130px] items-center justify-center rounded-md border-2 border-primary font-bold text-primary transition hover:bg-primary hover:text-white">Get
                            it now</a>
                    </li>
                </ul>

                <button id="menuBtn" className="lg:hidden" aria-label="Open menu">
                    <svg className="h-7 w-7" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24">
                        <path stroke-linecap="round" d="M4 7h16M4 12h16M4 17h16" />
                    </svg>
                </button>
            </nav>

            <ul id="mobileMenu" className="hidden flex-col gap-4 pb-6 text-navy lg:hidden">
                <li><a href="/#">Home</a></li>
                <li><a href="/about">About</a></li>
                <li><a href="#"
                    className="inline-flex h-11 items-center rounded-md border-2 border-primary px-6 font-bold text-primary">Get it
                    now</a></li>
            </ul>
        </header>
    )
}

export default Nabvar