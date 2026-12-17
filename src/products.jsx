function Products() {
    const products = [
        {
            id: 1,
            image: "https://img.list.am/r/063/101922063.webp",
            price: "3,100֏",
            title: "Ջրահեռացման առվակ պլաստիկե ցանցով"
        },
        {
            id: 2,
            image: "https://img.list.am/f/743/104881743.webp",
            price: "310,000֏",
            title: "HP OMEN 25L խաղային համակարգիչ, Ryzen 7..."
        },
        {
            id: 3,
            image: "https://img.list.am/f/461/98763461.webp",
            price: "850 ֏",
            title: "1m~50m Cable UTP FTP Cat5e Patch Cord"
        },
        {
            id: 4,
            image: "https://img.list.am/f/002/104374002.webp",
            price: "250,000 ֏",
            title: "Շլագբաում (արգելափակոց) վաճառք և տեղադրում"
        },
        {
            id: 5,
            image: "https://img.list.am/f/727/91355727.webp",
            price: "240 ֏",
            title: "Մալուխների լայն տեսականի (կաբել)"
        },
        {
            id: 6,
            image: "https://img.list.am/f/281/104511281.webp",
            price: "$12,500$",
            title: "Kia K5, 1.6 լ, 2020 թ."
        }, {
            id: 7,
            image: "https://img.list.am/f/194/104630194.webp",
            price: "$11,900",
            title: "Mercedes-Benz GL-Class, 5.5 լ, լիաքարշ, 2008 թ., գազ"
        }, {
            id: 8,
            image: "https://img.list.am/f/827/98183827.webp",
            price: "$67,500",
            title: "BMW X6, 3.0 լ, լիաքարշ, 2021 թ."
        }, {
            id: 9,
            image: "https://img.list.am/f/427/104974427.webp",
            price: "$11,800",
            title: "Kia Forte, 2.0 լ, 2020 թ."
        }, {
            id: 10,
            image: "https://img.list.am/f/834/104908834.webp",
            price: "$10,500",
            title: "Lexus ES, 3.5 լ, 2009 թ., գազ"
        }, {
            id: 11,
            image: "https://img.list.am/f/954/104818954.webp",
            price: "$16,950",
            title: "Kia Stinger, 2.0 լ, 2018 թ."
        }, {
            id: 12,
            image: "https://img.list.am/f/325/100071325.webp",
            price: "$51,000",
            title: "Mercedes-Benz GLE-Class, 2.0 լ, լիաքարշ, 2022 թ."
        }, {
            id: 13,
            image: "https://img.list.am/f/077/103734077.webp",
            price: "$10,800",
            title: "Mercedes-Benz C-Class, 1.8 լ, 2012 թ."
        }, {
            id: 14,
            image: "https://img.list.am/f/323/97796323.webp",
            price: "$25,500",
            title: "Buick Envision, 2.0 լ, լիաքարշ, 2023 թ."
        }, {
            id: 15,
            image: "https://img.list.am/f/332/97519332.webp",
            price: "$13,000",
            title: "BMW 5 Series, 2.0 լ, լիաքարշ, 2015 թ."
        }, {
            id: 16,
            image: "https://img.list.am/f/585/104972585.webp",
            price: "$8,000",
            title: "Land Rover Range Rover, 4.4 լ, լիաքարշ, 2003 թ., գազ"
        }, {
            id: 17,
            image: "https://img.list.am/f/070/104947070.webp",
            price: "$43,000",
            title: "Nissan Patrol, 5.6 լ, լիաքարշ, 2016 թ."
        }, {
            id: 18,
            image: "https://img.list.am/f/521/104924521.webp",
            price: "$16,000",
            title: "Hyundai Kona, 1.6 լ, 2022 թ."
        }, {
            id: 19,
            image: "https://img.list.am/f/041/104885041.webp",
            price: "26,500",
            title: "BMW 4 Series կաբրիոլետ, 2.0 լ, 2017 թ."
        }, {
            id: 20,
            image: "https://img.list.am/f/740/104969740.webp",
            price: "11,800",
            title: "Mercedes-Benz C-Class, 1.8 լ, լիաքարշ, 2013 թ."
        }, {
            id: 21,
            image: "https://img.list.am/f/377/104124377.webp",
            price: "29,900,000 ֏",
            title: "Dongfeng M-Hero M817, 1.5 լ, հիբրիդ, լիաքարշ, 2026 թ."
        }, {
            id: 22,
            image: "https://img.list.am/f/462/105021462.webp",
            price: "11,890,000 ֏",
            title: "Changan Qiyuan/Nevo Q07, 1.5 լ, հիբրիդ, 2026 թ."
        }, {
            id: 23,
            image: "https://img.list.am/f/023/103573023.webp",
            price: "48,860,000 ֏",
            title: "LiXiang L9, 1.5 լ, հիբրիդ, լիաքարշ, 2026 թ., շագանակագույն"
        }, {
            id: 24,
            image: "https://img.list.am/f/151/103968151.webp",
            price: "34,000",
            title: "Changan Deepal S07, 1.5 լ, հիբրիդ, 2026 թ., սև"
        }, {
            id: 25,
            image: "https://img.list.am/r/751/84124751.webp",
            title: "ԱՁների և ՍՊԸների հաշվապահություն"
        }, {
            id: 26,
            image: "https://img.list.am/f/417/104927417.webp",
            title: "SMART INVOICE Արագ և վերահսկելի տարբերակով QR կոդեր կցում գրված ցանկացած հաշվի, Emark invoice"
        }, {
            id: 27,
            image: "https://img.list.am/f/224/104597224.webp",
            title: "Հաշվապահ ԱՁ ՍՊԸ անվճար գրանցում անմենամատչելի գներ Бухгалтер Accountant"
        }, {
            id: 28,
            image: "https://img.list.am/f/469/69108469.webp",
            title: "Զովունու Գրավատունը Ломбард Lombard"
        }, {
            id: 29,
            image: "https://img.list.am/f/237/99556237.webp",
            title: "Ռադիատորների լվացում, Հովացման համակարգի ամբողջական լվացում"
        }, {
            id: 30,
            image: "https://img.list.am/f/505/94532505.webp",
            title: "Ամերիկյան ավտոմեքենաների ընթացային մասերի վերանորոգում"
        }, {
            id: 31,
            image: "https://img.list.am/f/234/94490234.webp",
            title: "Բոլոր մոդելի մեքենաների ընթացային մասերի սպասարկում"
        }, {
            id: 32,
            image: "https://img.list.am/f/801/101007801.webp",
            title: "Հիդրավլիկ ղեկի նորոգում, էլեկտրական ղեկի նորոգում, ремонт рульевых.ռուլավոյ կալոնկա վերանորոգում.Гарантия 1 г"
        }, {
            id: 33,
            image: "https://img.list.am/f/300/102304300.webp",
            price: "$2,600 ամսական",
            title: "3 սենյականոց բնակարան նորակառույց շենքում Արամի փողոցում կենտրոնում, 132 քմ, 7/17 հարկ"
        }, {
            id: 34,
            image: "https://img.list.am/f/740/104537740.webp",
            price: "550,000 ֏ ամսական",
            title: "2 սենյականոց բնակարան Չարենցի փողոցում կենտրոնում, 55 քմ, բարձր առաստաղներ, քարե շենք"
        }, {
            id: 35,
            image: "https://img.list.am/f/336/104762336.webp",
            price: "350,000 ֏ ամսական",
            title: "3 սենյականոց բնակարան Արամ Խաչատրյան փողոցում Արաբկիրում, 67 քմ, քարե շենք"
        }, {
            id: 36,
            image: "https://img.list.am/f/611/89274611.webp",
            price: "250,000 ֏ ամսական",
            title: "1 սենյականոց բնակարան նորակառույց շենքում Փիրումյանների փողոցում Դավթաշենում, 36 քմ, 2/4 հարկ"
        }, {
            id: 37,
            image: "https://img.list.am/f/930/104823930.webp",
            price: "300,000 ֏ ամսական",
            title: "2 սենյականոց բնակարան Մայիսի 9-ի փողոցում Շենգավիթում, 50 քմ, 3/5 հարկ, քարե շենք"
        }
    ];

    return products;
}

export default Products;