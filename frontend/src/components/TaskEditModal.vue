<template>
  <div v-if="show" class="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
    <div class="bg-white rounded-xl shadow-2xl w-96 max-w-full p-6">
      <div class="flex justify-between items-center mb-4">
        <h3 class="text-lg font-bold text-gray-900">Modifier la tâche</h3>
        <button @click="close" class="text-gray-400 hover:text-gray-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
      </div>
      
      <div class="space-y-4">
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Titre *</label>
          <input 
            v-model="editedTask.title" 
            type="text" 
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Titre de la tâche"
          >
        </div>
        
        <div>
          <label class="block text-sm font-medium text-gray-700 mb-1">Description</label>
          <textarea 
            v-model="editedTask.description" 
            rows="3" 
            class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            placeholder="Description (optionnelle)"
          ></textarea>
        </div>
        
        <div>
          <label class="flex items-center gap-2 cursor-pointer">
            <input type="checkbox" v-model="editedTask.completed" class="h-4 w-4 text-blue-600 rounded">
            <span class="text-sm text-gray-700">Marquer comme terminée</span>
          </label>
        </div>
      </div>
      
      <div class="flex justify-end gap-3 mt-6">
        <button 
          @click="close" 
          class="px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
        >
          Annuler
        </button>
        <button 
          @click="save" 
          :disabled="!editedTask.title"
          class="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition disabled:opacity-50"
        >
          Enregistrer
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, watch } from 'vue'

const props = defineProps({
  show: Boolean,
  task: Object
})

const emit = defineEmits(['close', 'save'])

const editedTask = ref({
  id: null,
  title: '',
  description: '',
  completed: false
})

watch(() => props.task, (newTask) => {
  if (newTask) {
    editedTask.value = {
      id: newTask.id,
      title: newTask.title || '',
      description: newTask.description || '',
      completed: newTask.completed || false
    }
  }
}, { immediate: true, deep: true })

const close = () => {
  emit('close')
}

const save = () => {
  if (editedTask.value.title.trim()) {
    emit('save', { ...editedTask.value })
  }
}
</script>