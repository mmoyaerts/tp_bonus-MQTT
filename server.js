const mqtt = require("mqtt")
const { Pool } = require("pg")

const mqttClient = mqtt.connect("mqtt://localhost:1883")

const pool = new Pool({
  host: "localhost",
  user: "user",
  password: "",
  database: "posture",
  port: 5432
})


mqttClient.on("connect", () => {

  console.log("MQTT connected")

  pool.query("SELECT NOW()")
  .then(res => console.log("DB connected:", res.rows[0]))
  .catch(err => console.error("DB connection error:", err))

  mqttClient.subscribe("sensors/posture")
  mqttClient.subscribe("sensors/temperature")
  mqttClient.subscribe("sensors/status")

})

mqttClient.on("message", async (topic, message) => {

  console.log("Topic:", topic)
  console.log("Payload brut:", message.toString())

  const data = JSON.parse(message.toString())

  try {

    if (topic === "sensors/temperature") {

      for (const sensor in data) {

        if (sensor === "operatorId") continue

        console.log("Insertion DB:", data.operatorId, sensor, data[sensor])

        await pool.query(
          `INSERT INTO temperature_data
           (time, operator_id, sensor, temp)
           VALUES (NOW(), 'END_SESSION', 'END_SESSION', 1)`
        )

        console.log("Insertion réussie")

      }

    }

  } catch (err) {

    console.error("Erreur DB:", err)

  }

})