<template>
  <div ref="editorContainer" class="code-editor"></div>
</template>

<script setup lang="ts">
import { ref, onMounted, onUnmounted, watch } from 'vue'
import { EditorView, basicSetup } from 'codemirror'
import { javascript } from '@codemirror/lang-javascript'
import { oneDark } from '@codemirror/theme-one-dark'

interface Props {
  modelValue?: string
  language?: string
  theme?: 'light' | 'dark'
  readonly?: boolean
}

interface Emits {
  (e: 'update:modelValue', value: string): void
}

const props = withDefaults(defineProps<Props>(), {
  modelValue: '',
  language: 'javascript',
  theme: 'light',
  readonly: false
})

const emit = defineEmits<Emits>()

const editorContainer = ref<HTMLElement>()
let editorView: EditorView | null = null

const createEditor = () => {
  if (!editorContainer.value) return

  const extensions = [
    basicSetup,
    EditorView.updateListener.of((update) => {
      if (update.docChanged && !props.readonly) {
        emit('update:modelValue', update.state.doc.toString())
      }
    })
  ]

  if (props.language === 'javascript') {
    extensions.push(javascript())
  }

  if (props.theme === 'dark') {
    extensions.push(oneDark)
  }

  if (props.readonly) {
    extensions.push(EditorView.editable.of(false))
  }

  editorView = new EditorView({
    doc: props.modelValue,
    extensions,
    parent: editorContainer.value
  })
}

const destroyEditor = () => {
  if (editorView) {
    editorView.destroy()
    editorView = null
  }
}

watch(() => props.modelValue, (newValue) => {
  if (editorView && newValue !== editorView.state.doc.toString()) {
    editorView.dispatch({
      changes: {
        from: 0,
        to: editorView.state.doc.length,
        insert: newValue
      }
    })
  }
})

onMounted(() => {
  createEditor()
})

onUnmounted(() => {
  destroyEditor()
})
</script>

<style scoped>
.code-editor {
  height: 100%;
  border: 1px solid #333;
  border-radius: 4px;
  overflow: hidden;
}

.code-editor :deep(.cm-editor) {
  height: 100vh;
  width: 100%;
}

.code-editor :deep(.cm-scroller) {
  height: 100vh;
  width: 100%;
}

.code-editor :deep(.cm-content) {
  width: 100%;
  min-width: 100%;
}

.code-editor :deep(.cm-focused) {
  outline: none;
}
</style>
