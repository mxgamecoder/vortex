//---------------------------------------------
//           vortex
//---------------------------------------------
//  ⚠️ DO NOT MODIFY THIS FILE OR REMOVE THIS CREDIT⚠️  
//---------------------------------------------

const { malvin, commands } = require('../malvin');
const axios = require('axios');

/**
 * Fetches a pairing code for the vortex bot.
 * @param {Object} malvin - The bot instance.
 * @param {Object} mek - The message object.
 * @param {Object} m - Message metadata and utilities.
 * @param {Object} params - Destructured parameters (from, args, q, senderNumber, reply, quoted).
 */
malvin({
    pattern: 'pair',
    alias: ['getpair', 'clonebot'],
    react: '✅',
    desc: 'Get pairing code for Vortex bot',
    category: 'download',
    use: '.pair 2348012345678',
    filename: __filename
}, async (malvin, mek, m, { from, quoted, args, q, senderNumber, reply }) => {
    try {
        const PAIR_BASE = 'https://vortex-pair-site.lumorapp.app';
        let phoneNumber = (q ? q.trim() : senderNumber).replace(/[^0-9]/g, '');
        if (phoneNumber.startsWith('00')) phoneNumber = phoneNumber.slice(2);

        if (!phoneNumber || phoneNumber.length < 8 || phoneNumber.length > 15) {
            return reply(
                '❌ *Invalid phone number!*\n\n' +
                'Provide an 8–15 digit international phone number (no `+`).\n' +
                'Example: `.pair 2348012345678`'
            );
        }

        const startRes = await axios.post(
            `${PAIR_BASE}/api/pair/request`,
            { phone: phoneNumber },
            { headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, timeout: 20000 }
        );

        let pairingCode = startRes.data?.pairCode || startRes.data?.code || null;
        const sessionId = startRes.data?.sessionId;

        if (!pairingCode && sessionId) {
            const deadline = Date.now() + 30000;
            while (Date.now() < deadline) {
                await new Promise(r => setTimeout(r, 1500));
                const st = await axios.get(`${PAIR_BASE}/api/pair/status`, {
                    params: { sessionId },
                    headers: { Accept: 'application/json' },
                    timeout: 15000
                });
                if (st.data?.pairCode || st.data?.code) {
                    pairingCode = st.data.pairCode || st.data.code;
                    break;
                }
                if (st.data?.status === 'failed' || st.data?.status === 'error') {
                    throw new Error(st.data?.error || 'Pairing failed');
                }
            }
        }

        if (!pairingCode) {
            return reply('❌ *Failed to retrieve pairing code.*\nPair directly at https://vortex-cloud.lumorapp.app or https://vortex-pair-site.lumorapp.app');
        }

        await reply(
            `*VORTEX PAIRING CODE*\n\n` +
            `🔹 *Phone Number:* +${phoneNumber}\n` +
            `🔹 *Pairing Code:* ${pairingCode}\n\n` +
            `Open WhatsApp → Linked Devices → Link with phone number.\n` +
            `🚀 *Deploy in 1 click on Vortex Cloud:* https://vortex-cloud.lumorapp.app\n` +
            `🔹 *Pair Site:* ${PAIR_BASE}`
        );

        await new Promise(resolve => setTimeout(resolve, 2000));
        await reply(String(pairingCode));

    } catch (error) {
        console.error('Pair command error:', error);
        if (error.response?.status === 429) {
            return reply('❌ *Rate limit exceeded!*\nPlease try again later.');
        } else if (error.response?.status >= 500) {
            return reply('❌ *API server unavailable!*\nPlease try again later.');
        }
        return reply(`❌ *Failed to get pairing code.*\nError: ${error.message || 'Unknown error. Please try again.'}`);
    }
});

// Code by Malvin King