import { Link } from "react-router-dom";
import Card from "./cards/card";

function Glxavor() {
    return (
        <>
            <header className="bg-black w-full h-[5.5vh] flex justify-center gap-[200px]">
                <div className="text-white flex h-full text-[13px] gap-[30px] items-center justify-center">
                    <p className="bg-gray-600 p-[3px] w-[180px] text-center rounded-[30px]"><b>Ստեղծել Ձեր խանութը</b></p>
                    <p>Նույնականացում</p>
                    <p>List Առաքում</p>
                    <p>List Գովազդ</p>
                    <button className="bg-red-400 w-[40px] p-[3px] uppercase rounded-[30px]">Նոր</button>
                </div>
                <div className="text-white flex gap-[30px] text-[13px] h-full items-center justify-center">
                    <p>Տեղեկանք</p>
                    <p>Հետադարձ կապ</p>
                </div>
                <div className="flex items-center">
                    <img src="https://www.list.am/img/redesign/icons/flags/flag-arm.svg" alt="" />
                </div>
            </header>
            <br />
            <main className="flex flex-col justify-center items-center w-full">
                <div className="flex justify-around w-full items-center">
                    <div className="flex gap-[10px] justify-start">
                        <img className="w-[70px] rounded-[60px]" src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTlZpPuH2-DjzYjNqNBKu-dKUs6dI3PkhiiDNixAckyDg&s=10" alt="" />
                        <h1 className="text-[40px]">list</h1>
                    </div>
                    <div className="flex gap-[30px] items-center justify-end">
                        <Link className="flex text-[20px] gap-[5px] transition-all duration-1000 hover:underline hover:decoration-orange-500" to="/Favourite">
                            <img src="https://www.list.am/img/redesign/icons/header/cart.svg" alt="" />
                            Favourites
                        </Link>
                        <button className="border border-blue-500 text-blue-500 rounded-[30px] w-[100px] p-[7px]"><b>Մուտք</b></button>
                        <button className="bg-blue-500 text-white p-[7px] rounded-[30px] w-[300px]"><b>Տեղադրել հայտարարություն</b></button>
                    </div>
                </div>
                <br />
                <div className="flex gap-[10px] justify-center">
                    <button className="bg-gray-200 text-blue-500 flex gap-[10px] items-center p-[15px] rounded-[10px]">
                        <i className="fa fa-reorder"></i>
                        Բաժիններ
                    </button>
                    <input className="bg-gray-200 w-[70vw] p-[15px] rounded-[10px] border border-gray-200" type="text" placeholder="Որոնում" />
                </div>
                <br /><br />
                <div className="flex justify-center items-center w-full h-full gap-[50px]">
                    <div className="flex flex-col gap-[30px]">
                        <div>
                            <h1 className="text-[20px]"><b>Բիզնես էջեր</b></h1>
                        </div>
                        <div className="w-[80px] flex gap-[10px]">
                            <img className="rounded-[10px]" src="https://upa.list.am/11522.jpg" alt="" />
                            <img className="rounded-[10px]" src="https://upa.list.am/27028.jpg" alt="" />
                            <img className="rounded-[10px]" src="https://upa.list.am/26841.jpg" alt="" />
                            <img className="rounded-[10px]" src="https://upa.list.am/25971.jpg" alt="" />
                            <img className="rounded-[10px]" src="https://upa.list.am/25099.jpg" alt="" />
                            <img className="rounded-[10px]" src="https://upa.list.am/16176.jpg" alt="" />
                            <img className="rounded-[10px]" src="https://upa.list.am/5574.jpg" alt="" />
                            <img className="rounded-[10px]" src="https://upa.list.am/22452.jpg" alt="" />
                        </div>
                        <div className="flex gap-[20px]">
                            <div className="relative">
                                <img className="w-[130px] border-[3px] border-blue-500 rounded-[10px]" src="https://sa.list.am/product-stories/4_card_1797150652_44911756.webp" alt="" />
                                <p className="text-[14px] text-center font-bold absolute top-0 left-[15%]">Ձեր <br /> անվտանգութ</p>
                            </div>
                            <div className="relative">
                                <img className="w-[130px] border-[3px] border-blue-500 rounded-[10px]" src="https://sa.list.am/product-stories/9_card_1797150718_49127868.webp" alt="" />
                                <p className="text-center left-[15%] text-[14px] font-bold absolute top-0">Որտե՞ղ նշել <br /> Ամանորը</p>
                            </div>
                            <div className="relative">
                                <img className="w-[130px] border-[3px] border-blue-500 rounded-[10px]" src="https://sa.list.am/product-stories/3_card_1797150662_97362836.webp" alt="" />
                                <p className="text-[14px] text-center font-bold absolute top-0 left-[15%]">Նույնականա...</p>
                            </div>
                            <div className="relative">
                                <img className="w-[130px] border-[3px] border-blue-500 rounded-[10px]" src="https://sa.list.am/product-stories/10_card_1797150699_72150372.webp" alt="" />
                                <p className="text-[14px] left-[15%] text-center font-bold absolute top-0">Ամանորյա <br /> ապրանքներ</p>
                            </div>
                            <div className="relative">
                                <img className="w-[130px] border-[3px] border-blue-500 rounded-[10px]" src="https://sa.list.am/product-stories/7_card_1797150674_73757119.webp" alt="" />
                                <p className="text-center left-[20%] text-[14px] font-bold absolute top-0">Ինչպես <br /> վաճառել...</p>
                            </div>
                            <div className="relative">
                                <img className="w-[130px] border-[3px] border-blue-500 rounded-[10px]" src="https://sa.list.am/product-stories/11_card_1797434808_24546393.webp" alt="" />
                                <p className="text-center left-[20%] text-[14px] font-bold absolute top-0">Ամանորյա <br /> հրաշքներ</p>
                            </div>
                        </div>
                    </div>
                    <div>
                        <img className="w-full object-contain h-[350px] rounded-[10px]" src="https://upa.list.am/listcamp_35.jpg?v=1792580554" alt="" />
                    </div>
                </div>
                <br /><br />
                <div className="bg-[#3d3d46] w-[80vw] h-[60vh] rounded-[10px]">
                    <div className="flex justify-between p-[20px]">
                        <h1 className="text-white text-[30px]"><b>Գնել առաքումով</b></h1>
                        <button className="text-white text-[20px] bg-gray-500 w-[180px] p-[10px] rounded-[30px] hover:bg-white hover:text-black transition duration-300">Տեսնել բոլորը</button>
                    </div>
                    <div className="flex flex-col gap-[10px]">
                        <p className="text-white text-center">List-ի վաճառողներից՝ առաքմամբ մինչև ձեր դուռ։</p>
                        <div className="flex gap-[10px] justify-center">
                            <div className="flex gap-[20px]">
                                <Card start={0} end={5} />
                            </div>
                        </div>
                    </div>
                </div>
                <br /><br />
                <div>
                    <h1 className="text-[30px] text-bold">Վազքով մեքենաներ</h1>
                </div>
                <br />
                <div className="flex flex-col gap-[30px] justify-center w-full items-center h-full">
                    <div className="flex gap-[20px]">
                        <Card start={5} end={10} />
                    </div>
                    <div className="flex gap-[20px]">
                        <Card start={10} end={15} />
                    </div>
                    <div className="flex gap-[20px]">
                        <Card start={15} end={20} />
                    </div>
                </div>
                <br />
                <div>
                    <h1 className="text-[30px] text-bold">Նոր մեքենաներ</h1>
                </div>
                <br />
                <div className="flex flex-col gap-[30px] justify-center w-full items-center h-full">
                    <div className="flex gap-[20px]">
                        <Card start={20} end={24} />
                    </div>
                </div>
                <br />
                <div>
                    <h1 className="text-[30px] text-bold">Ֆինանսներ և հաշվապահություն</h1>
                </div>
                <br />
                <div className="flex flex-col gap-[30px] justify-center w-full items-center h-full">
                    <div className="flex gap-[20px]">
                        <Card start={24} end={28} />
                    </div>
                </div>
                <br />
                <div>
                    <h1 className="text-[30px] text-bold">Մեխանիկական վերանորոգում</h1>
                </div>
                <br />
                <div className="flex flex-col gap-[30px] justify-center w-full items-center h-full">
                    <div className="flex gap-[20px]">
                        <Card start={28} end={32} />
                    </div>
                </div>
                <br />
                <div>
                    <h1 className="text-[30px] text-bold">Բնակարանների երկարաժամկետ վարձակալություն</h1>
                </div>
                <br />
                <div className="flex flex-col gap-[30px] justify-center w-full items-center h-full">
                    <div className="flex gap-[20px]">
                        <Card start={32} end={37} />
                    </div>
                </div>
            </main>
        </>
    )
}

export default Glxavor