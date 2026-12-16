import { create } from "zustand"
import { persist } from "zustand/middleware"
import Favourite from "../Favourite"
const Add = create(
    persist(
        (set) => ({
            favourites: [],

            toggleFavourite: (product) =>
                set((state) => {
                    const exists = state.favourites.some(
                        (item) => item.id === product.id
                    )
                    return {
                        favourites: exists
                            ? state.favourites.filter(
                                (item) => item.id !== product.id
                            )
                            : [...state.favourites, product]
                    }
                })
        }), {
        name: "favourites-storage"
    }
    )
)
export default Add