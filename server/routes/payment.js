const express = require('express');
const router = express.Router();
const Stripe = require('stripe');
const config = require('../config');
const stripe = Stripe(config.stripe.secretKey);

router.post('/create-payment-intent', async (req, res) => {
  try {
    const { amount } = req.body; // Amount in cents
    const paymentIntent = await stripe.paymentIntents.create({
      amount,
      currency: 'usd',
    });
    res.send({
      clientSecret: paymentIntent.client_secret,
    });
  } catch (err) {
    res.status(500).send({ error: err.message });
  }
});

module.exports = router;
