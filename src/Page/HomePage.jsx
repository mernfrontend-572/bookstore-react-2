import React from 'react'
import Nabvar from "../Components/Shared/Nabvar"
import HomeBanner from '../Components/HomePage/HomeBanner'
import HomeCategory from '../Components/HomePage/HomeCategory'
import BestAndRecomandedBooks from '../Components/HomePage/BestAndRecomandedBooks'

const HomePage = () => {
    return (
        <div>
            <Nabvar />
            <HomeBanner />
            <div className="mx-auto mt-20 max-w-container px-4 xl:px-0">
                <hr className="border-line" />
            </div>
            <HomeCategory />
            <BestAndRecomandedBooks />
        </div>
    )
}

export default HomePage