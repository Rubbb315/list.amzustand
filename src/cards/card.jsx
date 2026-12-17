import Add from "../store/favouriteStore";
import Products from "../products";

function Card({ start, end }) {
    const allProducts = Products();
    const toggleFavourite = Add((state) => state.toggleFavourite);
    const favourites = Add((state) => state.favourites);

    console.log("Ընդհանուր քանակ:", allProducts.length);

    return (
        <div className="flex gap-[20px]">
            {allProducts.slice(start, end).map((product) => {
                console.log("Նկարվում է:", product.id, product.title);

                const isFavourite = favourites.some(
                    (item) => item.id === product.id
                );

                return (
                    <div key={product.id} className="relative w-[210px] flex flex-col gap-[10px]">
                        <img
                            className="w-full h-[180px] object-cover rounded-[10px]"
                            src={product.image}
                            alt=""
                        />

                        <button
                            onClick={() => toggleFavourite(product)}
                            className="absolute top-[15px] right-[15px] bg-white w-[35px] h-[35px] rounded-full flex items-center justify-center"
                        >
                            <i className={`fa fa-heart ${isFavourite ? "text-red-500" : "text-black"}`}></i>
                        </button>

                        <p className={`${product.id > 5 ? "text-black" : "text-white"} text-[20px]`}>
                            <b>{product.price}</b>
                        </p>

                        <p className={`${product.id > 5 ? "text-black" : "text-white"} text-[15px] hover:underline`}>
                            <b>{product.title}</b>
                        </p>
                    </div>
                );
            })}
        </div>
    );
}

export default Card;