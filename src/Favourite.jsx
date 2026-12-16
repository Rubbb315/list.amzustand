function Favourite() {
    return (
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
    )
}

export default Favourite