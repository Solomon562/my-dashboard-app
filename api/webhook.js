// api/webhook.js

module.exports = async (req, res) => {
  // 1. Handle Telegram POST requests
  if (req.method === 'POST') {
    console.log("Telegram message received:", req.body);

    // Try to send a reply back to Telegram
    try {
      const botToken = process.env.TELEGRAM_BOT_TOKEN;
      const chatId = process.env.TELEGRAM_CHAT_ID;

      // If the message is a text message, reply to it
      if (req.body.message && req.body.message.text) {
        const text = req.body.message.text;

        // Send message using Telegram API
        await fetch(`https://api.telegram.org/bot${botToken}/sendMessage`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            chat_id: chatId,
            text: `✅ I received your message: "${text}"`
          })
        });
      }
    } catch (error) {
      console.error("Error sending message:", error);
    }

    return res.status(200).send('OK');
  }

  // 2. Handle GET requests (for testing in browser)
  if (req.method === 'GET') {
    return res.status(200).send('Webhook is running perfectly!');
  }

  // 3. Reject other methods
  return res.status(405).send('Method Not Allowed');
};