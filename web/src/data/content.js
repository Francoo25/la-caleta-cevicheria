export const WHATSAPP_LINK =
  'https://wa.me/51900000000?text=Hola%2C%20quiero%20hacer%20un%20pedido%20en%20La%20Caleta.'

export const menuCategories = [
  {
    name: 'Entradas',
    items: [
      { name: 'Causa limeña de pollo', price: 'S/ 15' },
      { name: 'Choritos a la chalaca', price: 'S/ 18' },
      { name: 'Papa a la huancaína', price: 'S/ 12' },
    ],
  },
  {
    name: 'Ceviches',
    items: [
      { name: 'Ceviche clásico de pescado', price: 'S/ 28' },
      { name: 'Ceviche mixto', price: 'S/ 35' },
      { name: 'Tiradito a la crema de ají amarillo', price: 'S/ 30' },
    ],
  },
  {
    name: 'De la olla',
    items: [
      { name: 'Arroz con mariscos', price: 'S/ 32' },
      { name: 'Chicharrón de pescado', price: 'S/ 26' },
      { name: 'Jalea mixta', price: 'S/ 38' },
    ],
  },
  {
    name: 'Para tomar',
    items: [
      { name: 'Chicha morada (jarra)', price: 'S/ 12' },
      { name: 'Limonada frozen', price: 'S/ 10' },
      { name: 'Inca Kola 500ml', price: 'S/ 6' },
    ],
  },
]

// Lima no usa horario de verano - offset fijo UTC-5.
export function isOpenNow(date = new Date()) {
  const limaMs = date.getTime() + date.getTimezoneOffset() * 60000 + -5 * 3600000
  const lima = new Date(limaMs)
  const day = lima.getDay() // 0 = domingo, 1 = lunes
  const hour = lima.getHours()
  const isOpenDay = day !== 1 // cerrado los lunes
  const isOpenHour = hour >= 11 && hour < 17
  return isOpenDay && isOpenHour
}

// Fotos de la biblioteca de Hallmark (Wikimedia Commons), puestas como
// reemplazo hasta tener fotos propias del local. Cada una lleva su crédito.
export const photos = {
  hero: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0e/Ensenada_fish_market_2.jpg/1280px-Ensenada_fish_market_2.jpg',
    alt: 'Pescado fresco colgado en hilera en un mercado',
    credit: { name: 'Tomascastelazo', href: 'https://commons.wikimedia.org/wiki/File:Ensenada_fish_market_2.jpg', licence: 'CC BY-SA 3.0' },
  },
  carta: {
    src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6e/Oweston_sting_fish_for_sale_at_Tsukiji_Fishmarket%2C_Tokyo-30.jpg/960px-Oweston_sting_fish_for_sale_at_Tsukiji_Fishmarket%2C_Tokyo-30.jpg',
    alt: 'Pescado rojo de ojos rojos sobre hielo en un mercado',
    credit: { name: 'MichaelMaggs', href: 'https://commons.wikimedia.org/wiki/File:Oweston_sting_fish_for_sale_at_Tsukiji_Fishmarket,_Tokyo-30.jpg', licence: 'CC BY-SA 3.0' },
  },
}
