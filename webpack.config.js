import path from 'node:path'
import { fileURLToPath } from 'node:url'

import dotenv from 'dotenv'
import ForkTsCheckerWebpackPlugin from 'fork-ts-checker-webpack-plugin'
import HtmlWebpackPlugin from 'html-webpack-plugin'
import MiniCssExtractPlugin from 'mini-css-extract-plugin'
import webpack from 'webpack'
import { VueLoaderPlugin } from 'vue-loader'
// eslint-disable-next-line import/extensions
import { createGetLocalIdent } from './config/createGetLocalIdent.js'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

// Загрузка значений из .env.
dotenv.config({ path: path.resolve(__dirname, '.env') })

// Api-ключ
const openWeatherApiKey = process.env.OPENWEATHER_API_KEY ?? ''

export default (_env, argv) => {
  const isProd = argv.mode === 'production'

  const styleLoader = {
    loader: isProd ? MiniCssExtractPlugin.loader : 'style-loader',
    options: isProd ? undefined : { esModule: false },
  }

  const cssLoader = (modulesOptions) => ({
    loader: 'css-loader',
    options: {
      sourceMap: !isProd,
      esModule: false,

      ...(modulesOptions ? { modules: modulesOptions } : null),
    },
  })

  // Компиляция SCSS/SASS
  const sassLoader = {
    loader: 'sass-loader',
    options: {
      sourceMap: !isProd,

      // будет вставлено в начало каждого scss-файла
      additionalData: '@use "@/styles/_global.scss" as *;',
    },
  }

  return {
    entry: path.resolve(__dirname, 'src/main.ts'),
    output: {
      path: path.resolve(__dirname, 'dist'),

      filename: isProd ? 'assets/[name].[contenthash].js' : 'assets/[name].js',

      // Очищаем dist перед каждой сборкой
      clean: true,

      // Путь для ассетов
      publicPath: '/',
    },

    resolve: {
      // Эти расширения можно не писать в import
      extensions: ['.ts', '.js', '.vue'],
      alias: {
        '@': path.resolve(__dirname, 'src'),
      },
    },

    devtool: isProd ? 'source-map' : 'eval-cheap-module-source-map',

    // Правила обработки файлов.
    module: {
      rules: [
        {
          test: /\.vue$/,
          loader: 'vue-loader',
        },

        {
          test: /\.ts$/,
          loader: 'ts-loader',
          options: {
            appendTsSuffixTo: [/\.vue$/],
            transpileOnly: true,
          },
          exclude: /node_modules/,
        },

        {
          test: /\.css$/i,
          use: [styleLoader, cssLoader()],
        },

        {
          test: /\.module\.s[ac]ss$/i,
          use: [
            styleLoader,
            cssLoader({
              localIdentName: isProd ? '[hash:base64:5]' : '[name]__[local]__[hash:base64:5]',
              exportLocalsConvention: 'asIs',
              getLocalIdent: createGetLocalIdent(isProd),
            }),
            sassLoader,
          ],
        },

        {
          test: /\.s[ac]ss$/i,
          exclude: /\.module\.s[ac]ss$/i,
          use: [styleLoader, cssLoader(), sassLoader],
        },

        {
          test: /\.(png|jpe?g|gif|webp|svg)$/i,
          type: 'asset',
          parser: {
            dataUrlCondition: { maxSize: 8 * 1024 },
          },
          generator: {
            filename: 'assets/[name].[contenthash][ext]',
          },
        },
      ],
    },

    plugins: [
      new VueLoaderPlugin(),

      // Генерация страницы на основе public/index.html
      new HtmlWebpackPlugin({
        template: path.resolve(__dirname, 'public/index.html'),
      }),

      new MiniCssExtractPlugin({
        filename: isProd ? 'assets/[name].[contenthash].css' : 'assets/[name].css',
      }),

      new ForkTsCheckerWebpackPlugin({
        typescript: {
          extensions: {
            vue: { enabled: true, compiler: '@vue/compiler-sfc' },
          },
        },
      }),

      new webpack.DefinePlugin({
        __VUE_OPTIONS_API__: JSON.stringify(true),
        __VUE_PROD_DEVTOOLS__: JSON.stringify(false),
        __VUE_PROD_HYDRATION_MISMATCH_DETAILS__: JSON.stringify(false),

        __IS_PROD__: JSON.stringify(isProd),
        __IS_DEV__: JSON.stringify(!isProd),

        __DEBUG__: JSON.stringify(!isProd && String(process.env.DEBUG).toLowerCase() === 'true'),

        'process.env.OPENWEATHER_API_KEY': JSON.stringify(openWeatherApiKey),
      }),
    ],

    devServer: {
      // Папка со статикой
      static: {
        directory: path.resolve(__dirname, 'public'),
      },

      // Правильная работа роутинга SPA при прямом открытии URL
      historyApiFallback: true,

      compress: true,
      port: 1337,
      client: {
        overlay: true,
      },
    },
  }
}
