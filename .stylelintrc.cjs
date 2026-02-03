/** @type {import('stylelint').Config} */
module.exports = {
  // Базовая конфигурация с поддержкой SCSS + Vue SFC
  extends: ['stylelint-config-standard-scss', 'stylelint-config-recommended-vue'],

  // Подключаем плагины для SCSS и порядка свойств
  plugins: ['stylelint-scss', 'stylelint-order'],

  overrides: [
    // Чтобы корректно линтить <style> внутри .vue и стили в html
    {
      files: ['**/*.{vue,html}'],
      customSyntax: 'postcss-html',
    },

    // Чтобы отдельные .scss файлы парсились как SCSS
    {
      files: ['**/*.scss'],
      customSyntax: 'postcss-scss',
    },
  ],

  rules: {
    // 🔧 ОРГАНИЗАЦИЯ СТИЛЕЙ И БЛОКОВ

    // Максимальная глубина вложенности (например, в BEM)
    'max-nesting-depth': 5,

    // Максимум комбинированных селекторов в одном правиле
    'selector-max-compound-selectors': 3,

    // Заставляет использовать десятичные дроби без ведущего нуля, а не проценты %
    'alpha-value-notation': 'number',

    // Разрешить псевдоклассы для CSS-модулей и Vue SFC (scoped)
    'selector-pseudo-class-no-unknown': [
      true,
      {
        ignorePseudoClasses: ['global', 'deep', 'slotted', 'v-deep', 'v-global', 'v-slotted'],
      },
    ],

    // Иногда Vue-специфика встречается и в виде псевдоэлементов
    'selector-pseudo-element-no-unknown': [
      true,
      {
        ignorePseudoElements: ['v-deep', 'v-global', 'v-slotted'],
      },
    ],

    // 🛠 ПАТТЕРНЫ ДЛЯ SCSS
    'scss/at-mixin-pattern': '^[_a-z]+([a-z0-9-]+)*$', // название миксинов
    'scss/dollar-variable-pattern': '^[a-z0-9-]+$', // переменные SCSS
    'scss/percent-placeholder-pattern': '^[a-z0-9-]+$', // плейсхолдеры (%)

    // Разрешаем:
    // - kebab-case и BEM (как было)
    // - lowerCamelCase для CSS Modules: stateHeader, stateHeaderActive, etc.
    'selector-class-pattern': [
      '^(-|_)?([0-9a-z]+((--|__|-|_)[a-z0-9]+)*|[a-z][a-z0-9]*([A-Z][a-z0-9]*)+)$',
      {
        message:
          'Ожидается kebab-case/BEM или camelCase для CSS Modules (например: .block__element--mod, .block__element_mod, ._mod, .stateHeader)',
      },
    ],

    // Отключаем некоторые строгие проверки
    'scss/double-slash-comment-empty-line-before': null,
    'scss/double-slash-comment-whitespace-inside': null,
    'scss/comment-no-empty': null,
    'scss/dollar-variable-empty-line-before': null,
    'no-descending-specificity': null,
    'declaration-block-no-redundant-longhand-properties': null,
    'block-no-empty': null,
    'at-rule-empty-line-before': null,
    'custom-property-empty-line-before': null,
    'no-empty-source': null,

    // 🔢 ПОРЯДОК БЛОКОВ В SCSS-ФАЙЛАХ
    'order/order': [
      'custom-properties', // CSS-переменные
      'dollar-variables', // SCSS-переменные
      'at-variables', // @use и @forward
      {
        type: 'at-rule',
        name: 'extend', // @extend
      },
      {
        type: 'at-rule',
        name: 'include', // @include без блока
        hasBlock: false,
      },
      'declarations', // CSS-свойства
      {
        type: 'at-rule',
        name: 'include', // @include с блоком
        hasBlock: true,
      },
      'rules', // Вложенные правила
      'at-rules', // @media и прочее
    ],

    // 📐 ПОРЯДОК CSS-СВОЙСТВ
    'order/properties-order': [
      // Позиционирование
      'position',
      'top',
      'right',
      'bottom',
      'left',
      'z-index',

      // Flexbox и Grid
      'display',
      'flex',
      'flex-grow',
      'flex-shrink',
      'flex-basis',
      'flex-direction',
      'flex-wrap',
      'align-items',
      'justify-content',
      'align-content',
      'gap',
      'row-gap',
      'column-gap',
      'grid',
      'grid-area',
      'grid-template',
      'grid-template-areas',
      'grid-template-rows',
      'grid-template-columns',
      'grid-auto-rows',
      'grid-auto-columns',
      'grid-auto-flow',
      'grid-column',
      'grid-column-start',
      'grid-column-end',
      'grid-row',
      'grid-row-start',
      'grid-row-end',

      // Размеры и отступы
      'box-sizing',
      'width',
      'min-width',
      'max-width',
      'height',
      'min-height',
      'max-height',
      'margin',
      'margin-top',
      'margin-right',
      'margin-bottom',
      'margin-left',
      'padding',
      'padding-top',
      'padding-right',
      'padding-bottom',
      'padding-left',
      'overflow',
      'overflow-x',
      'overflow-y',

      // Шрифт и текст
      'font',
      'font-family',
      'font-size',
      'font-weight',
      'line-height',
      'letter-spacing',
      'text-align',
      'text-transform',
      'text-decoration',
      'white-space',
      'color',

      // Фон
      'background',
      'background-color',
      'background-image',
      'background-size',
      'background-position',
      'background-repeat',

      // Границы
      'border',
      'border-width',
      'border-style',
      'border-color',
      'border-radius',
      'box-shadow',

      // Анимации и трансформации
      'transform',
      'transition',
      'animation',

      // Прочее
      'opacity',
      'visibility',
      'cursor',
      'pointer-events',
      'user-select',
    ],
  },
}
