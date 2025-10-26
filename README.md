# vue-no-screen-capture

> 🔒 Vue 3 plugin that adds dynamic watermarks and blur masking to reduce screen-recording leaks.

## 🚀 Installation
```bash
npm install vue-no-screen-capture
```

## 🧠 Usage
```js
import { createApp } from 'vue';
import App from './App.vue';
import VueNoScreenCapture from 'vue-no-screen-capture';

const app = createApp(App);
app.use(VueNoScreenCapture);
app.mount('#app');
```

### Example
```vue
<template>
  <NoScreenCapture>
    <div v-nsc-blur>
      <h1>🔐 Sensitive Data Area</h1>
      <p>This text blurs if you switch tabs or windows.</p>
    </div>
  </NoScreenCapture>
</template>
```

## 🧱 Build
```bash
npm run build
```

## 📦 Publish
```bash
npm login
npm publish --access public
```

## 🧑‍💻 Author
**Elsayed Shabaan Torky**  
MIT License © 2025
