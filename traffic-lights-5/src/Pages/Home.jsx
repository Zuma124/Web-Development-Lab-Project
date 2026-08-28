import React from 'react';
import "../component/css/Home.css"

const Home = () => {
    return (
        <div className="home-cont">
            <h2>Лабораторна робота №5</h2>
            <p><strong>Мета:</strong> Навчитися працювати з маршрутизацією (React Router) та розділяти логіку додатка на різні сторінки.</p>

            <div className="task">
                "Дана робота є продовженням циклу розробки системи світлофорів з використанням JSON-даних."
            </div>

            <h3>Основні завдання:</h3>
            <ul>
                <li>Створення папки <strong>Pages</strong> та компонентів сторінок.</li>
                <li>Реалізація навігаційного меню в <strong>Header</strong>.</li>
                <li>Налаштування маршрутів для Home, Vertical та Horizontal світлофорів.</li>
                <li>Обробка помилок за допомогою <strong>ErrorPage</strong>.</li>
            </ul>

            <p>Використовуйте верхнє меню для перемикання між режимами світлофора.</p>
        </div>
    );
};

export default Home;