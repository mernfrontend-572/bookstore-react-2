import bookImage from "../../assest/bookImage.png";

const HomeBanner = () => {
    return (
        <section
            className="mx-auto mt-10 grid container items-center gap-12 px-4 lg:mt-20 lg:grid-cols-[1fr_489px] xl:px-0">
            <div>
                <h1 className="font-serif text-[32px] font-semibold leading-[46px] md:text-[42px] md:leading-[60px]">
                    <span className="text-accent">Design Theory:</span><br />
                    The Psychology of<br className="hidden sm:block" />
                    Graphic Design Pricing
                </h1>
                <p className="mt-8 font-serif text-base uppercase tracking-[0.02em] text-navy">A book by Michael Janda</p>
                <p className="mt-7 max-w-[535px] text-lg leading-8 text-body">
                    After 15 years running my own studio, completing thousands of projects for high profile clients . Now, I am
                    sharing my golden strategies for pricing creative work.
                </p>
                <div className="mt-16 flex flex-wrap gap-6">
                    <a href="#"
                        className="inline-flex h-[58px] w-[209px] items-center justify-center rounded-md bg-primary font-semibold uppercase text-white transition hover:bg-[#0f52b5]">Buy
                        now for $ 15</a>
                    <a href="#"
                        className="inline-flex h-[58px] w-[233px] items-center justify-center rounded-md border-2 border-primary font-semibold uppercase text-primary transition hover:bg-primary hover:text-white">Read
                        free sample</a>
                </div>
            </div>

            <div className="flex h-[460px] items-center justify-center rounded-sm bg-soft md:h-[580px]">
                <img src={bookImage} alt="The Psychology of Graphic Design Pricing book cover"
                    className="w-[200px] shadow-book md:w-[250px]" />
            </div>
        </section>
    )
}

export default HomeBanner