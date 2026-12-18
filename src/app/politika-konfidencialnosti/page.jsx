import Link from "next/link";

export default function PolitikaKonfidencialnosti() {
    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <h1 className="text-3xl font-bold text-gray-900 mb-6">{"Политика конфиденциальности"}</h1>

                <section className="bg-white rounded-xl border p-6 space-y-6">
                    <p className="text-gray-600">
                        {"Настоящая политика описывает, какие персональные данные собирает EventHub, "}
                        {"зачем и как они обрабатываются. Отправляя формы сайта, вы соглашаетесь с этой политикой."}
                    </p>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">{"Какие данные мы собираем"}</h2>
                        <ul className="list-disc list-inside text-gray-600 space-y-1">
                            <li>{"При регистрации: имя, фамилия, адрес электронной почты и пароль (пароль хранится только в виде хэша)."}</li>
                            <li>{"При отправке контактной формы: имя, адрес электронной почты, тема и текст сообщения."}</li>
                            <li>{"Техническая информация: идентификатор сессии (JWT-cookie) и данные о ваших записях на мероприятия."}</li>
                        </ul>
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">{"Зачем мы обрабатываем данные"}</h2>
                        <p className="text-gray-600">
                            {"Чтобы создавать аккаунт, авторизовать вас, давать возможность записываться на мероприятия, "}
                            {"отвечать на обращения через форму связи и показывать публичную информацию о событиях."}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">{"Согласие на обработку"}</h2>
                        <p className="text-gray-600">
                            {"Отправляя форму регистрации или связи, вы даёте согласие на обработку указанных персональных данных "}
                            {"в перечисленных выше целях. Согласие можно отозвать в любой момент, написав на "}
                            <Link href="mailto:contact@example.com" className="text-indigo-600 hover:underline">{"contact@example.com"}</Link>
                            {"."}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">{"Хранение и защита"}</h2>
                        <p className="text-gray-600">
                            {"Данные хранятся на сервере приложения, пароли не хранятся в открытом виде. "}
                            {"Сессионный cookie помечен как httpOnly и SameSite и используется только для работы сайта."}
                        </p>
                    </div>

                    <div>
                        <h2 className="text-lg font-semibold text-gray-900 mb-2">{"Права пользователя"}</h2>
                        <p className="text-gray-600">
                            {"Вы можете запросить сведения об обрабатываемых данных, их исправление или удаление, "}
                            {"обратившись по адресу "}
                            <Link href="mailto:contact@example.com" className="text-indigo-600 hover:underline">{"contact@example.com"}</Link>
                            {"."}
                        </p>
                    </div>

                    <div className="pt-4 border-t">
                        <Link href="/contact" className="text-indigo-600 hover:underline">{"Связаться с нами →"}</Link>
                    </div>
                </section>
            </div>
        </div>
    );
}