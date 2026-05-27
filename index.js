require('dotenv').config();

const { Client, GatewayIntentBits } = require('discord.js');

const {
    joinVoiceChannel,
    getVoiceConnection
} = require('@discordjs/voice');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildVoiceStates
    ]
});

const TOKEN = process.env.TOKEN;

// حط ايدي الروم الصوتي هنا
const VOICE_CHANNEL_ID = '1346258749094101119';

function joinChannel(channel) {

    const oldConnection = getVoiceConnection(channel.guild.id);

    if (oldConnection) oldConnection.destroy();

    joinVoiceChannel({
        channelId: channel.id,
        guildId: channel.guild.id,
        adapterCreator: channel.guild.voiceAdapterCreator,
        selfDeaf: false,
        selfMute: false
    });

    console.log('دخل البوت للروم الصوتي');
}

client.once('ready', async () => {

    console.log(`Logged in as ${client.user.tag}`);

    try {

        const channel = await client.channels.fetch(VOICE_CHANNEL_ID);

        if (!channel) {
            return console.log('الروم غير موجود');
        }

        joinChannel(channel);

    } catch (err) {
        console.log(err);
    }
});

// إذا طلع من الروم يرجع بعد 20 ثانية
client.on('voiceStateUpdate', async (oldState, newState) => {

    if (
        oldState.member?.id === client.user.id &&
        oldState.channelId &&
        !newState.channelId
    ) {

        console.log('البوت طلع من الروم');

        setTimeout(async () => {

            try {

                const channel = await client.channels.fetch(VOICE_CHANNEL_ID);

                if (!channel) return;

                joinChannel(channel);

                console.log('رجع للروم');

            } catch (err) {
                console.log(err);
            }

        }, 20000);
    }
});

client.login(TOKEN);
