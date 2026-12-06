import React from 'react'
import icon1 from "../../assest/extracted/icon-1.jpg";
import icon2 from "../../assest/extracted/icon-2.jpg";
import icon3 from "../../assest/extracted/icon-3.jpg";
import icon4 from "../../assest/extracted/icon-4.jpg";

const HomeCategory = () => {
    return (
        <section className="relative mx-auto mt-[60px] container px-4 xl:px-0">
            <div id="categoryTrack" className="no-scrollbar flex snap-x gap-[27px] overflow-x-auto scroll-smooth">
                <a href="#"
                    className="flex h-[239px] w-[264px] shrink-0 snap-start flex-col items-center rounded-md border border-line pt-10 text-center transition hover:shadow-arrow">
                    <img src={icon1} alt="" className="h-[66px] w-[66px]" />
                    <h3 className="mt-[42px] font-serif text-xl">Business &amp; Finance</h3>
                    <p className="mt-3 text-base text-body">Books about Business World</p>
                </a>
                <a href="#"
                    className="flex h-[239px] w-[264px] shrink-0 snap-start flex-col items-center rounded-md border border-line pt-10 text-center transition hover:shadow-arrow">
                    <img src={icon2} alt="" className="h-[66px] w-[66px]" />
                    <h3 className="mt-[42px] font-serif text-xl">Self Improvement</h3>
                    <p className="mt-3 text-base text-body">Books for Motivate Yourself</p>
                </a>
                <a href="#"
                    className="flex h-[239px] w-[264px] shrink-0 snap-start flex-col items-center rounded-md border border-line pt-10 text-center transition hover:shadow-arrow">
                    <img src={icon3} alt="" className="h-[66px] w-[66px]" />
                    <h3 className="mt-[42px] font-serif text-xl">Novel Telenovela</h3>
                    <p className="mt-3 text-base text-body">Books about Great Story</p>
                </a>
                <a href="#"
                    className="flex h-[239px] w-[264px] shrink-0 snap-start flex-col items-center rounded-md border border-line pt-10 text-center transition hover:shadow-arrow">
                    <img src={icon4} alt="" className="h-[66px] w-[66px]" />
                    <h3 className="mt-[42px] font-serif text-xl">Skill in Future</h3>
                    <p className="mt-3 text-base text-body">Books for Self Preparation</p>
                </a>
            </div>
            <button data-scroll="categoryTrack" data-dir="1" aria-label="Next categories"
                className="absolute right-2 top-[90px] flex h-14 w-14 items-center justify-center rounded-full bg-white text-navy shadow-arrow hover:text-primary xl:-right-7">
                <svg className="h-5 w-5" fill="none" stroke="currentColor" stroke-width="2.5" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M5 12h14M13 6l6 6-6 6" />
                </svg>
            </button>
        </section>
    )
}

export default HomeCategory