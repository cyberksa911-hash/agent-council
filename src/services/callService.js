const { TWILIO_SID, TWILIO_AUTH, TWILIO_PHONE } = require("../config/env");
const twilio = require("twilio");

let client;
if (TWILIO_SID && TWILIO_SID.startsWith("AC") && TWILIO_AUTH) {
  client = twilio(TWILIO_SID, TWILIO_AUTH);
}

exports.startCalling = async (numbers, io) => {
  for (let num of numbers) {
    try {
      io.emit("call_update", { number: num, status: "calling" });

      if (client && TWILIO_PHONE) {
        // Real Twilio call (commented out for safety/mocking during dev)
        /*
        await client.calls.create({
          url: "http://demo.twilio.com/docs/voice.xml",
          to: num,
          from: TWILIO_PHONE,
        });
        */
      }

      // Simulate call delay and outcome
      await new Promise((r) => setTimeout(r, 2000));
      const status = Math.random() > 0.2 ? "answered" : "failed";
      
      io.emit("call_update", { number: num, status: status });
    } catch (err) {
      console.error(`Error calling ${num}:`, err.message);
      io.emit("call_update", { number: num, status: "failed", error: err.message });
    }
    
    // Gap between calls
    await new Promise((r) => setTimeout(r, 1000));
  }
};
