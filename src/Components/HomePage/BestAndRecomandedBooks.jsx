import React, { useRef, useState } from 'react'
import formatTitle from '../../utils/formetTitle';
import Bitmap from "../../assest/Bitmap.png"
import BookCard from './BookCard';

const inputItems = [
    {
        labelName: "Book Title",
        inputType: "text",
        inputName: "bookTitle",
        placeholder: "Enter Book Title",
    },
    {
        labelName: "Book Category",
        inputType: "text",
        inputName: "bookCategory",
        placeholder: "Enter Book Category",
    },
    {
        labelName: "Book Price",
        inputType: "number",
        inputName: "bookPrice",
        placeholder: "Enter Book Price",
    },
]

const BestAndRecomandedBooks = () => {
    const inputRef = useRef(null);

    const [recommendedBooks, setRecommendedBooks] = useState([
        { image: Bitmap, title: "The World of\nAbstract Art", category: "Art & Design", price: 25.0 },
        { image: "assest/Bitmap (1).png", title: "Educated :\na Memoir", category: "Education", price: 28.0 },
        { image: "assest/Bitmap (3).png", title: "The Blue\nFlowers Ray...", category: "Novel", price: 19.5 },
        { image: "assest/Bitmap (4).png", title: "There There :\na Novel by TO", category: "Novel", price: 20.0 },
        { image: "assest/Bitmap (6).png", title: "WMNDFL :\nThe Inspiration", category: "Business", price: 23.0 },
        { image: "assest/Bitmap (7).png", title: "Making\nThings Happen", category: "Motivation", price: 23.0 },
        { image: "assest/Bitmap (9).png", title: "Bangla\nBhhot er golpo", category: "Horror", price: 1 },
    ])

    const handleSubmit = (e) => {
        e.preventDefault();

        const form = e.target

        const newBook = {
            image: Bitmap,
            title: form?.bookTitle?.value,
            category: form?.bookCategory?.value,
            price: form?.bookPrice?.value
        }

        setRecommendedBooks([...recommendedBooks, newBook])

        console.log(newBook)
    }

    const handleFocus = () => {
        inputRef.current.focus();
    }

    return (
        <section
            class="mx-auto mt-24 grid container gap-[33px] px-4 lg:mt-[150px] grid-cols-1 lg:grid-cols-[748px_359px] xl:px-0">
            {/* RecomandedBooks  */}
            <div>
                <h2 class="font-serif text-[30px] font-semibold leading-10">Recommended Books</h2>
                <button onClick={handleFocus}>Notun boi add koro</button>
                <div class="mt-9 grid gap-[33px] grid-cols-1 lg:grid-cols-2">
                    {
                        recommendedBooks.map((book) => (
                            <BookCard book={book} />
                        ))
                    }

                </div>

                <a href="#"
                    class="mt-[27px] flex h-[72px] items-center justify-center rounded-lg bg-[#E8F0FB] font-serif text-sm font-bold uppercase tracking-wide text-primary transition hover:bg-[#d8e6fa]">More
                    Recommendations</a>
            </div>

            {/* Best Month  */}
            <div>
                <h2 class="font-serif text-[30px] font-semibold leading-10">Add New Books</h2>
                <form className='space-y-5' onSubmit={handleSubmit}>
                    <input ref={inputRef} className='border border-gray-600 py-2 px-4 w-full' type="text" name="in" placeholder="amay focus koro" />
                    {
                        inputItems?.map((item) => (
                            <div className='flex flex-col gap-2'>
                                <label>{item.labelName}</label>
                                <input className='border border-gray-600 py-2 px-4 w-full' type={item.inputType} name={item.inputName} placeholder={item.placeholder} />
                            </div>
                        ))
                    }
                    <button className='py-2 px-4 text-white bg-green-700'>Add Book</button>
                </form>

            </div>
        </section>
    )
}

export default BestAndRecomandedBooks