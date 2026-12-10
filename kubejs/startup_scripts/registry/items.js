const addItems = [
  { itemID: "camellia", fireResistant: true, maxStackSize: 1, rarity: "epic"},
  { itemID: "golden_pufferfish", fireResistant: true, maxStackSize: 1, rarity: "epic"},
  { itemID: "stardrop", fireResistant: true, maxStackSize: 1, rarity: "epic"},
  { itemID: "meowmere", fireResistant: true, maxStackSize: 1, rarity: "epic"},
  { itemID: "joja_cola", fireResistant: true, maxStackSize: 1, rarity: "epic"},
  { itemID: "purple_shorts", fireResistant: true, maxStackSize: 1, rarity: "epic"},
  { itemID: "purple_g_shorts", fireResistant: true, maxStackSize: 1, rarity: "epic", glow: true}
]

StartupEvents.registry("item", (event) => {
  addItems.forEach((item) => {
    let newItem = event.create(`imc:${item.itemID}`)

    if (item.rarity !== undefined) newItem = newItem.rarity(item.rarity)
    if (item.fireResistant !== undefined) newItem = newItem.fireResistant(item.fireResistant)
    if (item.maxStackSize !== undefined) newItem = newItem.maxStackSize(item.maxStackSize)
    if (item.glow !== undefined) newItem = newItem.glow(item.glow)
    if (item.food !== undefined) newItem = newItem.food(item.food)
  })
})

