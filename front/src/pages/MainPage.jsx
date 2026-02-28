import {Link} from "react-router-dom";
import {useEffect, useState} from "react";

import TShorts from "../assets/t-shirts.png";
import C from "../assets/c.png"
import Create from "../assets/create.png"
import Example1 from "../assets/example1.png"
import Example2 from "../assets/example2.png"
import Example3 from "../assets/example3.png"

export default function MainPage() {
    const [categories, setCategories] = useState([]);

    async function getCategories() {
        try {
            const res = await fetch("http://localhost:5000/api/categories");
            if (!res.ok) {
                console.error(res.statusText);
            }
            const data = await res.json();
            console.log(data);
            setCategories(data);
        } catch (err) {
            console.error(err);
        }
    }

    useEffect(() => {
        console.log("fetch categories");
        getCategories();
    }, [])

    return (
        <>
            <div className={"bg-[#EAEAEA] pt-12 pb-12 mt-12"}>
                <div className={"max-w-10/12 mx-auto flex justify-around"}>
                    <div className={"flex flex-col gap-16"}>
                        <p className={"text-7xl font-bold"}>3=2</p>
                        <div>
                            <p className={"text-6xl"}>Закажи три футболки,</p>
                            <p className={"text-6xl"}>а заплати только за две</p>
                        </div>
                        <Link className={"rounded-full bg-[#D8D8D8] px-6 py-2 text-3xl max-w-76"} to={"/catalog"}>Перейти в каталог</Link>
                    </div>
                    <img className={"w-120"} src={TShorts} alt="футболки"/>
                </div>
            </div>
            <p className={"max-w-11/12 mx-auto mt-12 text-5xl"}>Что вы ищите?</p>
            <div className={"max-w-11/12 mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12"}>
                {
                    categories.map(category => (
                        <div key={category.id}
                             className={"rounded-xl p-8 shadow-xl transition flex flex-col gap-12"}>
                            <p className={"text-3xl"}>{category.name}</p>
                            <img  src={`http://localhost:5000${category.image}`}
                                 alt={category.name}/>
                        </div>
                    ))
                }
            </div>
            <div className={"rounded-xl py-8 px-16 shadow-xl flex max-w-11/12 mx-auto mt-12"}>
                <div className={"flex flex-col justify-between"}>
                    <p className={"text-5xl"}>Командная форма на заказ</p>
                    <p className={"text-3xl max-w-11/12"}>Разрабатываем дизайн и шьём на заказ футбольную, волейбольную,
                        гиревую форму, а также тяжелоатлетические костюмы
                        и гимнастические купальники.</p>
                    <ul className={"list-disc ml-5 text-3xl"}>
                        <li>Нанесения логотипа</li>
                        <li>Печать номера и фамилии</li>
                        <li>Разработка дизайна формы</li>
                    </ul>
                    <Link to={"/"}></Link>
                </div>
                <img src={C} alt=""/>
            </div>
            <div className={"bg-[#EAEAEA] pt-12 pb-12 mt-12"}>
                <div className={"max-w-11/12 mx-auto "}>
                    <p className={"text-5xl"}>Популярные товары</p>
                    {/*todo*/}
                </div>
            </div>
            <div className={"rounded-xl py-8 px-16 shadow-xl flex max-w-11/12 mx-auto mt-12 gap-32"}>
                <img src={Create} alt=""/>
                <div className={"flex flex-col justify-around"}>
                    <div className={"flex flex-col gap-6"}>
                        <p className={"text-4xl"}>Не нашли подходящий товар?</p>
                        <p className={"text-4xl"}>Создайте его сами.</p>
                    </div>
                    <p className={"text-2xl"}>Воспользуйтесь нашим онлайн-конструктором одежды
                        и создайте товар на свой вкус.
                        Вы можете добавить фото, текст или принт.
                        А мы реализуем вашу идею и напечатаем дизайн на одежде.</p>
                    <Link to={"/"} className={"rounded-full py-4 px-6 shadow-xl text-2xl max-w-78"}>Создать в конструкторе</Link>
                </div>
            </div>
            <p className={"max-w-11/12 mx-auto text-5xl mt-12"}>Примеры наших работ:</p>
            <div className={"flex max-w-11/12 mx-auto mt-12"}>
                <img src={Example1} alt=""/>
                <img src={Example2} alt=""/>
                <img src={Example3} alt=""/>
            </div>
            <p className={"max-w-11/12 mx-auto text-5xl mt-12"}>Что вы получаете выбирая нас:</p>
            <div className={"flex flex-col justify-around gap-6 max-w-11/12 mx-auto"}>
                <div className={"flex gap-6" }>
                    <div className={"max-w-130 rounded-xl py-8 px-16 shadow-xl"}>
                        <p className={"text-2xl"}>Высокое качество</p>
                        <p className={"text-xl"}>Каждое изделие кроится, отшивается и проверяется вручную.</p>
                    </div>
                    <div className={"max-w-130 rounded-xl py-8 px-16 shadow-xl"}>
                        <p className={"text-2xl"}>Гарантию</p>
                        <p className={"text-xl"}>Мы гарантируем, что наши изделия выдержат 50 стирок
                            и не потеряет цвет и форму.</p>
                    </div>
                    <div className={"max-w-130 rounded-xl py-8 px-16 shadow-xl"}>
                        <p className={"text-2xl"}>Точность размера</p>
                        <p className={"text-xl"}>Размеры соответствуют размерной сетке, т.к. отшиваются по собственным лекалам. </p>
                    </div>
                </div>
                <div className={"flex gap-6"}>
                    <div className={"max-w-130 rounded-xl py-8 px-16 shadow-xl"}>
                        <p className={"text-2xl"}>Помощь дизайнера</p>
                        <p className={"text-xl"}>Помощь в разработке дизайна, доработка существующего макета.</p>
                    </div>
                    <div className={"max-w-130 rounded-xl py-8 px-16 shadow-xl"}>
                        <p className={"text-2xl"}>Быстрая доставка</p>
                        <p className={"text-xl"}>Доставляем по всему миру,
                            отправка вашего заказа
                            в течение 1 дня.</p>
                    </div>
                    <div className={"max-w-130 rounded-xl py-8 px-16 shadow-xl"}>
                        <p className={"text-2xl"}>Сервис</p>
                        <p className={"text-xl"}>Лёгкий процесс оплаты, обмена и возврата заказа.</p>
                    </div>
                </div>
            </div>
            <div className={"bg-[#EAEAEA] pt-12 pb-12 mt-12"}>
                <div className={"flex flex-col items-center"}>
                    <p className={"text-5xl"}>Остались вопросы?</p>
                    <p className={"text-2xl mt-6"}>Заполните форму и менеджер свяжется с вами в ближайшее время.</p>
                    <div className={"flex gap-6 mt-6"}>
                        <button className={"rounded-full py-4 px-6 shadow-xl text-2xl max-w-78 cursor-pointer"}>Задать вопрос</button>
                        <button className={"rounded-full py-4 px-6 shadow-xl text-2xl max-w-78 cursor-pointer"}>Заказать звонок</button>
                    </div>
                </div>
            </div>
        </>
    )
}