const BookCard = ({ book }) => {

  return (
    <article class="flex gap-5 rounded-md border border-line p-[10px]">
      <img
        src={book.image}
        alt="Making Things Happen"
        class="h-[237px] w-[160px] shrink-0 rounded object-cover"
      />
      <div class="flex flex-col pt-6">
        <h3 class="font-serif text-lg leading-8">{book.title}</h3>
        <p class="mt-3 text-base">{book.category}</p>
        <p class="mt-5 font-serif text-lg text-primary">${book.price}</p>
        <div class="mt-5 flex items-center gap-6">
          <a
            href="#"
            class="inline-flex h-9 items-center rounded-full bg-navy px-[15px] font-semibold text-white hover:bg-primary"
          >
            Buy Now
          </a>
          <button
            id="bookButton"
            class="text-heart hover:text-red-500"
            aria-label="Add to wishlist"
          >
            <svg
              class="h-[18px] w-[18px]"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35 10.55 20C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
};

export default BookCard;
