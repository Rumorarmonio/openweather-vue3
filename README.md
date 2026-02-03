# Weather App (Vue 3 + TypeScript + SCSS + Webpack 5 + Element Plus)

## Возможности

- Автоопределение местоположения при загрузке (геолокация браузера)
- Отображение текущей погоды: температура, иконка, описание, влажность, скорость ветра
- Поиск погоды по названию города
- Обработка ошибок (геолокация, API, сеть) + понятные сообщения
- Индикатор загрузки (скелетоны/спиннеры)
- Адаптивная верстка (мобилка/десктоп)

## Настройка

1. Установите зависимости:

```bash
npm install
```

2. Создайте `.env` на основе `.env.example` и вставьте свой ключ OpenWeatherMap:

```bash
cp .env.example .env
```

`OPENWEATHER_API_KEY` можно получить бесплатно после регистрации на https://openweathermap.org/

## Запуск в dev

```bash
npm run dev
```

## Сборка production

```bash
npm run build
```

Результат будет в папке `dist/`.

## Проверка сборки локально

```bash
npm run preview
```

## TypeScript проверки

```bash
npm run typecheck
```

## Линтеры и форматирование

### Prettier

Форматировать весь проект:

```bash
npm run format
```

### ESLint

Проверка линтером:

```bash
npm run lint
```

Автоисправление:

```bash
npm run lint:fix
```

### Stylelint

Проверка стилей (CSS/SCSS/Vue):

```bash
npm run stylelint
```

Автоисправление:

```bash
npm run stylelint:fix
```
