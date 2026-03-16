const express = require("express")
const QRCode = require("qrcode")
const cors = require("cors")

const app = express()
app.use(cors())

// Generate Stellar payment QR
app.get("/qr", async (req, res) => {

  const address = req.query.address
  const amount = req.query.amount || "1"

  if (!address) {
    return res.status(400).json({
      error: "Address is required"
    })
  }

  const paymentLink = `web+stellar:pay?destination=${address}&amount=${amount}`

  try {

    const qr = await QRCode.toDataURL(paymentLink)

    res.send(`
      <h2>Stellar Payment QR</h2>
      <p>Send ${amount} XLM to ${address}</p>
      <img src="${qr}" />
    `)

  } catch (err) {

    res.status(500).json({
      error: "QR generation failed"
    })

  }

})

const PORT = 3000

app.listen(PORT, () => {
  console.log(`QR generator running on port ${PORT}`)
})