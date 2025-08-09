require('dotenv').config();
const { App } = require('@slack/bolt');

// Customize if you want
const FIRST_EMOJI = 'coffee';       // reacts immediately
const SECOND_EMOJI = 'alarm_clock'; // reacts after delay
const DELAY_MINUTES = 30;

const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true, // no public URL required
});

// Match the word "break" as a standalone word
app.message(/\bbreak\b/i, async ({ message, client }) => {
  try {
    await client.reactions.add({
      name: FIRST_EMOJI,
      channel: message.channel,
      timestamp: message.ts,
    });

    setTimeout(async () => {
      try {
        await client.reactions.add({
          name: SECOND_EMOJI,
          channel: message.channel,
          timestamp: message.ts,
        });
      } catch (err) {
        console.error('Delayed reaction failed:', err.data || err);
      }
    }, DELAY_MINUTES * 60 * 1000);
  } catch (err) {
    console.error('Immediate reaction failed:', err.data || err);
  }
});

(async () => {
  await app.start();
  console.log(`☕ Break Bot running. Adds :${FIRST_EMOJI}: immediately and :${SECOND_EMOJI}: after ${DELAY_MINUTES}m.`);
})();

