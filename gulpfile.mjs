import { src, dest, watch, series } from 'gulp';
import gulpSass from 'gulp-sass';
import * as dartSass from 'sass';
import plumber from 'gulp-plumber';
import postcss from 'gulp-postcss';
import autoprefixer from 'autoprefixer';
import cssnano from 'cssnano';
import sourcemaps from 'gulp-sourcemaps';
import uglify from 'gulp-uglify';

// Configurar Sass con Dart Sass
const sass = gulpSass(dartSass);

export function html() {
    return src('src/*.html')
        .pipe(dest('build'));
}

// JavaScript
export function js() {
    return src('src/js/*.js')
        .pipe(uglify())
        .pipe(dest('build/js'));
}

// CSS
export function css(done) {
    src('src/scss/app.scss')
        .pipe(plumber({
            errorHandler: function (err) {
                console.error('Error en la tarea CSS:', err.message);
                this.emit('end');
            }
        }))
        .pipe(sourcemaps.init())
        .pipe(sass())
        .pipe(postcss([autoprefixer(), cssnano()]))
        // .pipe(sourcemaps.write('.'))
        .pipe(dest('build/css'));

    done();
}

// Modo desarrollo
export function dev() {
    watch('src/*.html', html);
    watch('src/scss/**/*.scss', css);
    watch('src/js/*.js', js);
}

// Tareas
export default series(html, js, css, dev);