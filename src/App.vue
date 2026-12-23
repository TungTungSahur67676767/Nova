<template>
    <div>
        <header class="site-header">
            <div class="container nav">
                <a class="brand" href="#top">NOVA</a>
                <nav class="nav-links" aria-label="Основная навигация">
                    <a href="#skills">Возможности</a>
                    <a href="#services">Процесс</a>
                    <a href="#team">Команда</a>
                    <a href="#contact">Контакты</a>
                </nav>
            </div>
        </header>
        <main>
            <section id="top" class="hero">
                <div class="hero-inner container">
                    <div class="hero-grid">
                        <div>
                            <div class="eyebrow">Студия цифровых продуктов</div>
                            <h1>Создаём сайты<br>и <em>приложения</em></h1>
                            <p>Изучаем привычки людей и проектируем сервисы для покупок, учёбы и поездок.</p>
                            <a class="btn" href="#services">Наши направления</a>
                        </div>
                        <div class="showcase"><span>Идея</span><strong>→</strong><span>Продукт</span></div>
                    </div>
                </div>
            </section>
            <section id="skills" class="competencies">
                <div class="container">
                    <h2 class="section-title">Что мы умеем</h2>
                    <div class="competency-grid">
                        <article v-for="item in competencies" :key="item.title" class="competency">
                            <div class="icon">{{ item.icon }}</div><h3>{{ item.title }}</h3><p>{{ item.text }}</p>
                        </article>
                    </div>
                </div>
            </section>
            <section id="services" class="services">
                <div class="container">
                    <h2 class="section-title">Как проходит проект</h2>
                    <div class="service-grid">
                        <article v-for="(item, index) in stages" :key="item.title" class="service-card">
                            <b>0{{ index + 1 }} / 08</b><h3>{{ item.title }}</h3><p>{{ item.text }}</p>
                        </article>
                    </div>
                </div>
            </section>
            <section id="team" class="team">
                <div class="container">
                    <h2 class="section-title">Команда NOVA</h2>
                    <div class="team-grid">
                        <article v-for="person in team" :key="person.name" class="person">
                            <div class="person-avatar">{{ person.initials }}</div>
                            <div class="person-info"><b>{{ person.name }}</b><span>{{ person.role }}</span></div>
                        </article>
                    </div>
                </div>
            </section>
            <section id="contact" class="contact"><div class="container"><h2 class="section-title">Обсудим проект?</h2><p>Свяжитесь с NOVA, чтобы обсудить задачу.</p></div></section>
        </main>
        <footer class="site-footer"><div class="container footer-row"><span>© 2026 NOVA</span><a href="#top">Наверх ↑</a></div></footer>
    </div>
</template>
<script setup>
import content from "./content.js";
const {competencies, stages, team} = content;
</script>