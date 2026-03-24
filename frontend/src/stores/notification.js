import { defineStore } from 'pinia'

export const useNotificationStore = defineStore('notification', {
  state: () => ({
    notifications: [],
    unreadCount: 0
  }),

  actions: {
    initialize(userId) {
      console.log('🔔 Notifications initialisées pour user:', userId)
    },

    // ⚠️ MÉTHODE ESSENTIELLE - Ajoute une notification locale
    addLocalNotification(task, user) {
      console.log('📝 addLocalNotification appelé avec:', { task, user })
      
      const notification = {
        id: Date.now(),
        taskId: task.id,
        title: task.title,
        message: `✅ Nouvelle tâche créée : ${task.title}`,
        user: user?.full_name || 'Vous',
        created_at: new Date().toISOString(),
        read: false
      }
      
      this.addNotification(notification)
      
      // Notification browser (popup)
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification('📋 Nouvelle tâche !', {
          body: `"${task.title}" a été créée avec succès`,
          icon: '/favicon.ico'
        })
      }
    },

    addNotification(notification) {
      this.notifications.unshift(notification)
      this.unreadCount++
      console.log('📬 Notification ajoutée:', notification.message)
      console.log('📬 Total notifications:', this.notifications.length)
      console.log('📬 Non lues:', this.unreadCount)
    },

    markAsRead(id) {
      const notification = this.notifications.find(n => n.id === id)
      if (notification && !notification.read) {
        notification.read = true
        this.unreadCount--
        console.log('✓ Notification marquée comme lue')
      }
    },

    markAllAsRead() {
      this.notifications.forEach(n => {
        if (!n.read) n.read = true
      })
      this.unreadCount = 0
      console.log('✓ Toutes les notifications marquées comme lues')
    },

    clearAll() {
      this.notifications = []
      this.unreadCount = 0
      console.log('🗑️ Toutes les notifications effacées')
    },

    cleanup() {
      console.log('🔌 Nettoyage des notifications')
    }
  }
})