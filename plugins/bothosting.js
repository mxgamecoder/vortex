const { malvin } = require('../malvin');

const more = String.fromCharCode(8206);
const readMore = more.repeat(4001);

malvin({
    pattern: "bothosting",
    alias: ["deploy"],
    desc: "Display support and follow links",
    category: "main",
    react: "🤖",
    filename: __filename
}, 
async (malvin, mek, m, {
    from, reply, pushname
}) => {
    try {
        

        const message = `
*STEPS TO PAIR & DEPLOY VORTEX BOT*

*Option 1 — Vortex Cloud (Fastest, Recommended):*
1. Open *https://vortex-cloud.lumorapp.app*
2. Sign in or create a free Lumora account right on the page
3. Stay on *Part 1 (Vortex Series)* and select *Vortex* or *Vortex Mini*
4. Enter your WhatsApp number to pair directly (no switching tabs), or paste an existing \`SESSION_ID\`
5. Pick a bot name & click *Deploy Vortex Bot*!

*Option 2 — Pair Site + Lumora / Any Host:*
1. Get your \`SESSION_ID\` at *https://vortex-pair-site.lumorapp.app*
2. Deploy from *https://lumorapp.app* (Cluvra) or any Node.js host using repo:
https://github.com/mxgamecoder/vortex

*Watch:* tutorial soon
https://youtube.com/@mxgamecoder
        `.trim();

        await malvin.sendMessage(from, {
            image: { url: 'https://url.bwmxmd.online/Adams.xm472dqv.jpeg' },
            caption: message,
            contextInfo: {
                mentionedJid: [m.sender],
                forwardingScore: 999,
                isForwarded: true,
                forwardedNewsletterMessageInfo: {
                    newsletterJid: 'https://i.ibb.co/Q7Lv5JBk/zenitsu-agatsuma-3840x2160-24472.png@newsletter',
                    newsletterName: 'vortex',
                    serverMessageId: 143
                }
            }
        }, { quoted: mek });

    } catch (e) {
        console.error("Support Cmd Error:", e);
        reply(`⚠️ An error occurred:\n${e.message}`);
    }
});
