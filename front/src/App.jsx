import {BrowserRouter, Routes, Route, Link} from "react-router-dom";
import MainPage from "./pages/MainPage.jsx";
import CatalogPage from "./pages/CatalogPage.jsx";

import Cart from "./assets/cart.svg";

function App() {

    return (
        <BrowserRouter>
            <header>
                <div className={"w-10/12 mx-auto flex flex-wrap justify-between items-center"}>
                    <p>Режим работы: 10.00-20.00</p>
                    <div className={"flex gap-4"}>
                        <p>Телефон: 8(499)300-49-49</p>
                        <a href="">Заказать обратный звонок</a>
                    </div>
                    <p>Почта: <b>info@markov-tram.ru</b></p>
                </div>
                <div className={"bg-[#EAEAEA] mt-5 mb-3 pt-5 pb-3"}>
                    <div className={"w-10/12 mx-auto flex flex-wrap justify-between items-center"}>
                        <div className={"flex gap-8 text-2xl px-4 py-2 border rounded-4xl"}>
                            <Link to={"/"} className={""}>О нас</Link>
                            <Link to={"/"}>О Доставка</Link>
                            <Link to={"/"}>Оплата</Link>
                            <Link to={"/"}>Отзывы</Link>
                            <Link to={"/"}>Вопросы</Link>
                            <Link to={"/"}>ОПТ</Link>
                            <Link to={"/"}>Услуги</Link>
                        </div>
                        <div>
                            <p>Язык сайта: EN/RU</p>
                            <p className={"text-xl"}>8(499)300-49-49</p>
                        </div>
                    </div>
                </div>
                <div className={"w-10/12 mx-auto flex flex-wrap justify-between items-center text-2xl"}>
                    <Link to={"/catalog"}>Каталог одежды</Link>
                    <Link to={"/"}>Экипировка</Link>
                    <Link to={"/"}>Форма под заказ</Link>
                    <Link to={"/"} className={"bg-[#D8D8D8] border-[#B4B4B4] px-6 py-2 rounded-full"}>Создать свой дизайн</Link>
                    <Link to={"/"} className={"flex items-center align-middle gap-2 bg-[#D8D8D8] border-[#B4B4B4] px-6 py-2 rounded-full"}><img src={Cart} alt="корзина" className={"h-10 w-10"}/> Корзина</Link>
                </div>
            </header>
            <Routes>
                <Route path="/" element={<MainPage/>}/>
                <Route path="/catalog" element={<CatalogPage/>}/>
                <Route path="/category" element={<CatalogPage/>}/>
            </Routes>
            <footer>
                <div className={"max-w-11/12 mx-auto text-xl mt-12"}>
                    <div className={"flex justify-between items-center"}>
                        <div className={"flex flex-col gap-4"}>
                            <Link to={"/"}>Оплата</Link>
                            <Link to={"/"}>Возврат</Link>
                            <Link to={"/"}>Доставка</Link>
                            <Link to={"/"}>Вопросы</Link>
                        </div>
                        <div className={"flex flex-col gap-4"}>
                            <Link to={"/"}>О нас</Link>
                            <Link to={"/"}>Услуги</Link>
                            <Link to={"/"}>Отзывы</Link>
                            <Link to={"/"}>Оптовый отдел</Link>
                        </div>
                        <div className={"flex flex-col gap-4"}>
                            <Link to={"/"}>Каталог</Link>
                            <Link to={"/"}>Размерная сетка</Link>
                            <Link to={"/"}>Комнадная форма</Link>
                            <Link to={"/"}>Создание дизайна формы</Link>
                        </div>
                        <div className={"flex flex-col gap-4"}>
                            <p>8(499)300-49-49</p>
                            <p>info@markov-team.ru</p>
                            <div className={"flex gap-4"}>
                                <div className={"w-8 h-8 bg-[#C4C4C4] rounded-full"}></div>
                                <div className={"w-8 h-8 bg-[#C4C4C4] rounded-full"}></div>
                                <div className={"w-8 h-8 bg-[#C4C4C4] rounded-full"}></div>
                                <div className={"w-8 h-8 bg-[#C4C4C4] rounded-full"}></div>
                            </div>
                        </div>
                    </div>
                </div>
                <div className={"bg-[#EAEAEA] pt-4 pb-4 mt-6"}>
                    <div className={"max-w-11/12 mx-auto"}>
                        <div className={"flex justify-between"}>
                            <Link to={"/"}>Футбольная форма</Link>
                            <Link to={"/"}>Волейбольная форма</Link>
                            <Link to={"/"}>Гимнастический купальник</Link>
                            <Link to={"/"}>Гиревая форма</Link>
                            <Link to={"/"}>Тяжелоатлетический костюм</Link>
                        </div>
                        <div className={"flex justify-between text-xl"}>
                            <Link to={"/"}>Майки</Link>
                            <Link to={"/"}>Футболки</Link>
                            <Link to={"/"}>Леггинсы</Link>
                            <Link to={"/"}>Велосипедки</Link>
                            <Link to={"/"}>Маски</Link>
                            <Link to={"/"}>Ремни</Link>
                            <Link to={"/"}>Штангетки</Link>
                            <Link to={"/"}>Магнезия</Link>
                        </div>
                    </div>
                </div>
            </footer>
        </BrowserRouter>
    )
}

export default App
