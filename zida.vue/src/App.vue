<script setup lang="ts">
import { ref } from 'vue'
import CodeEditor from './components/CodeEditor.vue'

const code = ref(`function hello() {
  console.log("Hello, CodeMirror!");
}

hello();`)
</script>

<template>
  <div class="app-container">
    <div class="editor-container">
      <CodeEditor v-model="code" :theme="'dark'" />
    </div>
  </div>
</template>

<style scoped>
.app-container {
  height: 100vh;
  padding: 0 100px;
}

.editor-container {
  width: 100%;
  height: 100vh;
}
</style>
