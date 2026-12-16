import Add from "../store/favouriteStore";

function Card() {
    const product = {
        id: 1,
        image: "https://img.list.am/r/063/101922063.webp",
        price: "3,100֏",
        title: "Ջրահեռացման առվակ պլաստիկե ցանցով"
    };

    const toggleFavourite = Add(
        (state) => state.toggleFavourite
    );

    const favourites = Add(
        (state) => state.favourites
    );

    const isFavourite = favourites.some(
        (item) => item.id === product.id
    );

    return (
        <div className="relative w-[210px] flex flex-col gap-[10px]">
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

            <p className="text-white text-[20px]">
                <b>{product.price}</b>
            </p>

            <p className="text-white text-[15px] hover:underline">
                <b>{product.title}</b>
            </p>
        </div>
    );
}

export default Card;