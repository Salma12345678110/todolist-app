import Echo from 'laravel-echo'
import Pusher from 'pusher-js'

window.Pusher = Pusher

let echo = null

export const initEcho = (userId) => {
  if (echo) {
    echo.disconnect()
  }

  echo = new Echo({
    broadcaster: 'pusher',
    key: import.meta.env.VITE_PUSHER_APP_KEY,
    cluster: import.meta.env.VITE_PUSHER_APP_CLUSTER,
    forceTLS: true,
    authEndpoint: `${import.meta.env.VITE_API_URL}/broadcasting/auth`,
    auth: {
      headers: {
        Authorization: `Bearer ${localStorage.getItem('token')}`
      }
    },
    enabledTransports: ['ws', 'wss']
  })

  return echo
}

export const getEcho = () => echo

export const disconnectEcho = () => {
  if (echo) {
    echo.disconnect()
    echo = null
  }
}