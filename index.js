import './index.css';
import logo from './assets/React-icon.svg';

console.log('Hello World!');

const title = document.createElement('h1');
title.textContent = 'I love JavaScript';

const title2 = document.createElement('h1');
title2.textContent = '& React';

const image = document.createElement('img');
image.src = logo;

document.body.append(title, image, title2);
