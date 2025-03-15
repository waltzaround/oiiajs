import babel from '@rollup/plugin-babel';
import resolve from '@rollup/plugin-node-resolve';
import commonjs from '@rollup/plugin-commonjs';
import terser from '@rollup/plugin-terser';
import peerDepsExternal from 'rollup-plugin-peer-deps-external';
import postcss from 'rollup-plugin-postcss';
import url from '@rollup/plugin-url';
import image from '@rollup/plugin-image';
import copy from 'rollup-plugin-copy';

const packageJson = require('./package.json');

export default {
  input: 'src/index.js',
  output: [
    {
      file: packageJson.main,
      format: 'cjs',
      sourcemap: true,
      assetFileNames: '[name][extname]',
    },
    {
      file: packageJson.module,
      format: 'esm',
      sourcemap: true,
      assetFileNames: '[name][extname]',
    },
  ],
  plugins: [
    peerDepsExternal(),
    resolve({
      extensions: ['.js', '.jsx'],
    }),
    commonjs(),
    babel({
      babelHelpers: 'bundled',
      exclude: 'node_modules/**',
      presets: ['@babel/preset-env', '@babel/preset-react'],
    }),
    postcss({
      extensions: ['.css'],
    }),
    // Use image plugin for better handling of image files
    image({
      include: ['**/*.png', '**/*.jpg', '**/*.gif', '**/*.svg', '**/*.webp'],
    }),
    // Handle audio files with url plugin - increase limit to ensure MP3 is included as base64
    url({
      include: ['**/*.mp3', '**/*.wav', '**/*.ogg'],
      limit: 10000000, // 10MB limit to ensure all audio files are inlined
      fileName: 'assets/[name][extname]',
      publicPath: '',
    }),
    terser(),
  ],
  external: ['react', 'react-dom', 'styled-components'],
};
