import { mount } from 'svelte'
import ChatWidget from './lib/components/ChatWidget.svelte'
import './widget.css'
import './chat-theme.css'

// Resuelve el CSS junto al script, incluso si se aloja en otro directorio.
const script = document.currentScript as HTMLScriptElement | null
const scriptUrl = script?.src

function mountWidget(): void {
  if (!scriptUrl || document.getElementById('chatbot-widget-host')) return

  const host = document.createElement('div')
  host.id = 'chatbot-widget-host'
  const shadow = host.attachShadow({ mode: 'open' })
  const stylesheet = document.createElement('link')
  stylesheet.rel = 'stylesheet'
  stylesheet.href = new URL('chatbot.css', scriptUrl).href
  shadow.appendChild(stylesheet)
  document.body.appendChild(host)
  mount(ChatWidget, { target: shadow })
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', mountWidget, { once: true })
} else {
  mountWidget()
}
