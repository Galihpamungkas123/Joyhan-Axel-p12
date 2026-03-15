const { Client, GatewayIntentBits } = require("discord.js");

const client = new Client({
  intents: [
    GatewayIntentBits.Guilds,
    GatewayIntentBits.GuildMessages,
    GatewayIntentBits.MessageContent
  ]
});

client.on("ready", () => {
  console.log(`Bot login sebagai ${client.user.tag}`);
});

client.on("messageCreate", message => {
  if (message.content === "!ping") {
    message.reply("Pong! 🏓");
  }
});

client.login(process.env.TOKEN);age.content === '!ping') {
        message.channel.send('Pong!');
    } else if(message.content === '!hello') {
        message.channel.send(`Halo ${message.author.username}!`);
    }
});

client.login(token);
