// api/webhook.js

module.exports = async (req, res) => {
  // 1. Handle Telegram POST requests
  if (req.method === 'POST') {
    console.log("Telegram message received:", req.body);
    
    // Here is where you put your logic to handle the message
    // For now, we just tell Telegram we received it successfully
    
    return res.status(200).send('OK');
  }

  // 2. Handle GET requests (for testing in browser)
  if (req.method === 'GET') {
    return res.status(200).send('Webhook is running perfectly!');
  }

  // 3. Reject other methods
  return res.status(405).send('Method Not Allowed');
};