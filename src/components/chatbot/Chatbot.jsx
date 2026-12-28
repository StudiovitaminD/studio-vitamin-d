import DLightOpenRouterChat from './DLightOpenRouterChat.tsx'

export default function Chatbot() {
  return (
    <DLightOpenRouterChat
      apiBase={import.meta.env.VITE_DLIGHT_API_BASE}
      web3FormsKey={import.meta.env.VITE_DLIGHT_WEB3FORMS_KEY}
      amayLinkedIn={import.meta.env.VITE_DLIGHT_AMAY_LINKEDIN}
      abhayLinkedIn={import.meta.env.VITE_DLIGHT_ABHAY_LINKEDIN}
      amarLinkedIn={import.meta.env.VITE_DLIGHT_AMAR_LINKEDIN}
      kedarLinkedIn={import.meta.env.VITE_DLIGHT_KEDAR_LINKEDIN}
      characterAnimation="/chatbot/closed.json"
      loadingAnimation="/chatbot/welcome.json"
      delightIconAnimation="/chatbot/header.json"
      characterImage={import.meta.env.VITE_DLIGHT_AVATAR_URL}
    />
  )
}
