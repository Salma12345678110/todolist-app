<template>
  <div class="min-h-screen bg-gray-50">
    <!-- Navbar améliorée -->
    <nav class="bg-white shadow-sm border-b border-gray-200">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex justify-between h-16">
          <div class="flex space-x-8">
            <router-link to="/tasks" class="inline-flex items-center px-1 pt-1 border-b-2 border-primary-500 text-sm font-medium text-gray-900">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              Mes tâches
            </router-link>
            <router-link to="/notifications" class="inline-flex items-center px-1 pt-1 border-b-2 border-transparent text-sm font-medium text-gray-500 hover:text-gray-700 hover:border-gray-300">
              <svg class="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9"></path>
              </svg>
              Notifications
              <span v-if="notificationStore.unreadCount > 0" class="ml-2 bg-red-500 text-white text-xs rounded-full px-2 py-0.5">
                {{ notificationStore.unreadCount }}
              </span>
            </router-link>
          </div>
          <div class="flex items-center gap-4">
            <div class="flex items-center gap-2">
              <div class="h-8 w-8 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                {{ authStore.user?.full_name?.charAt(0)?.toUpperCase() || 'U' }}
              </div>
              <span class="text-sm font-medium text-gray-700">
                {{ authStore.user?.full_name || 'Chargement...' }}
              </span>
            </div>
            <button @click="logout" class="flex items-center gap-1 px-3 py-1.5 text-sm text-red-600 hover:text-red-800 hover:bg-red-50 rounded-lg transition duration-200">
              <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path>
              </svg>
              Déconnexion
            </button>
          </div>
        </div>
      </div>
    </nav>

    <main class="max-w-4xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
      <!-- Formulaire d'ajout modernisé -->
      <div class="bg-white rounded-xl shadow-md overflow-hidden mb-8 border border-gray-100">
        <div class="px-6 py-5 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
          <div class="flex items-center gap-2">
            <svg class="w-6 h-6 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
            </svg>
            <h3 class="text-lg font-semibold text-gray-800">Créer une nouvelle tâche</h3>
          </div>
        </div>
        <div class="px-6 py-6">
          <div class="space-y-4">
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Titre de la tâche *</label>
              <input 
                v-model="newTask.title" 
                type="text" 
                placeholder="Ex: Faire les courses, Terminer le projet..."
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
                @keyup.enter="createTask"
              >
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700 mb-1">Description (optionnelle)</label>
              <textarea 
                v-model="newTask.description" 
                rows="3" 
                placeholder="Ajoutez une description détaillée..."
                class="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition duration-200"
              ></textarea>
            </div>
            <div class="flex justify-end">
              <button 
                @click="createTask" 
                :disabled="taskStore.loading || !newTask.title"
                class="inline-flex items-center gap-2 px-6 py-2.5 bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <svg v-if="!taskStore.loading" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 4v16m8-8H4"></path>
                </svg>
                <svg v-else class="w-5 h-5 animate-spin" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path>
                </svg>
                {{ taskStore.loading ? 'Ajout en cours...' : 'Ajouter la tâche' }}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Liste des tâches modernisée avec boutons Modifier/Supprimer -->
      <div class="bg-white rounded-xl shadow-md overflow-hidden border border-gray-100">
        <div class="px-6 py-4 bg-gray-50 border-b border-gray-200">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-2">
              <svg class="w-5 h-5 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
              </svg>
              <h3 class="text-lg font-semibold text-gray-800">Mes tâches</h3>
            </div>
            <span class="text-sm text-gray-500">{{ taskStore.tasks.length }} tâche(s)</span>
          </div>
        </div>

        <div v-if="taskStore.loading && taskStore.tasks.length === 0" class="p-8 text-center">
          <div class="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
          <p class="mt-2 text-gray-500">Chargement des tâches...</p>
        </div>

        <ul v-else-if="taskStore.tasks.length > 0" class="divide-y divide-gray-100">
          <li v-for="task in taskStore.tasks" :key="task.id" class="group hover:bg-gray-50 transition duration-150">
            <div class="px-6 py-4 flex items-center justify-between">
              <div class="flex items-center flex-1">
                <input 
                  type="checkbox" 
                  v-model="task.completed" 
                  @change="toggleTask(task)" 
                  class="h-5 w-5 text-blue-600 focus:ring-blue-500 border-gray-300 rounded cursor-pointer"
                >
                <div class="ml-4 flex-1 cursor-pointer" @click="openEditModal(task)">
                  <p :class="['text-base font-medium hover:text-blue-600 transition', task.completed ? 'line-through text-gray-400' : 'text-gray-800']">
                    {{ task.title }}
                  </p>
                  <p v-if="task.description" class="text-sm text-gray-500 mt-1">{{ task.description }}</p>
                  <div class="flex items-center gap-3 mt-2">
                    <span class="text-xs text-gray-400 flex items-center gap-1">
                      <svg class="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"></path>
                      </svg>
                      {{ formatDate(task.created_at) }}
                    </span>
                    <span :class="['text-xs px-2 py-0.5 rounded-full', task.completed ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700']">
                      {{ task.completed ? 'Terminée' : 'En cours' }}
                    </span>
                  </div>
                </div>
              </div>
              <div class="flex items-center gap-2">
                <!-- Bouton Modifier -->
                <button 
                  @click="openEditModal(task)" 
                  class="opacity-0 group-hover:opacity-100 p-2 text-blue-500 hover:text-blue-700 hover:bg-blue-50 rounded-lg transition-all duration-200"
                  title="Modifier"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15.828 8 16l.172-3.828 7.586-7.586z" />
                  </svg>
                </button>
                <!-- Bouton Supprimer -->
                <button 
                  @click="deleteTask(task.id)" 
                  class="opacity-0 group-hover:opacity-100 p-2 text-red-500 hover:text-red-700 hover:bg-red-50 rounded-lg transition-all duration-200"
                  title="Supprimer"
                >
                  <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                </button>
              </div>
            </div>
          </li>
        </ul>

        <div v-else class="px-6 py-12 text-center">
          <svg class="mx-auto h-16 w-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2"></path>
          </svg>
          <p class="mt-4 text-gray-500 font-medium">Aucune tâche pour le moment</p>
          <p class="text-sm text-gray-400 mt-1">Créez votre première tâche ci-dessus !</p>
        </div>
      </div>
    </main>

    <!-- Modal d'édition -->
    <TaskEditModal 
      :show="showEditModal" 
      :task="selectedTask" 
      @close="closeEditModal" 
      @save="updateTask"
    />
  </div>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useTaskStore } from '@/stores/task'
import { useNotificationStore } from '@/stores/notification'
import TaskEditModal from '@/components/TaskEditModal.vue'

const router = useRouter()
const authStore = useAuthStore()
const taskStore = useTaskStore()
const notificationStore = useNotificationStore()

// État du formulaire de nouvelle tâche
const newTask = ref({
  title: '',
  description: ''
})

// État du modal d'édition
const showEditModal = ref(false)
const selectedTask = ref(null)

// Formatage de la date
const formatDate = (date) => {
  if (!date) return ''
  return new Date(date).toLocaleString('fr-FR', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  })
}

// Création d'une tâche AVEC NOTIFICATION
const createTask = async () => {
  if (!newTask.value.title) return
  const result = await taskStore.createTask(newTask.value)
  if (result.success && result.data) {
    // Ajouter la notification locale
    notificationStore.addLocalNotification(result.data, authStore.user)
    newTask.value = { title: '', description: '' }
  }
}

// Changer le statut (terminé/en cours)
const toggleTask = async (task) => {
  await taskStore.updateTask(task.id, { completed: task.completed })
}

// Supprimer une tâche
const deleteTask = async (id) => {
  if (confirm('Supprimer cette tâche ?')) {
    await taskStore.deleteTask(id)
  }
}

// Ouvrir le modal d'édition
const openEditModal = (task) => {
  selectedTask.value = { ...task }
  showEditModal.value = true
}

// Fermer le modal d'édition
const closeEditModal = () => {
  showEditModal.value = false
  selectedTask.value = null
}

// Mettre à jour la tâche après édition
const updateTask = async (updatedTask) => {
  const result = await taskStore.updateTask(updatedTask.id, {
    title: updatedTask.title,
    description: updatedTask.description,
    completed: updatedTask.completed
  })
  
  if (result.success) {
    closeEditModal()
  } else {
    alert('Erreur lors de la modification')
  }
}

// Déconnexion
const logout = () => {
  authStore.logout()
  router.push('/login')
}

// Chargement initial
onMounted(async () => {
  if (!authStore.isAuthenticated) {
    router.push('/login')
    return
  }
  
  if (!authStore.user && authStore.token) {
    await authStore.fetchUser()
  }
  
  await taskStore.fetchTasks()
  
  if (authStore.user) {
    notificationStore.initialize(authStore.user.id)
  }
  
  if ('Notification' in window && Notification.permission !== 'granted') {
    Notification.requestPermission()
  }
})

// Nettoyage
onUnmounted(() => {
  notificationStore.cleanup()
})
</script>