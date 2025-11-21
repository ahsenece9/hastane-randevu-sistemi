const fs = require('fs');
const https = require('https');

const apiKey = 'sk_ddef5747f110be43460704d1ddf66420bcc1de306fd5db24';
const voiceId = '21m00Tcm4TlvDq8ikWAM'; // Rachel
const text = fs.readFileSync('subtitles_perfect.rst', 'utf8');

const options = {
    hostname: 'api.elevenlabs.io',
    path: `/v1/text-to-speech/${voiceId}`,
    method: 'POST',
    headers: {
        'xi-api-key': apiKey,
        'Content-Type': 'application/json',
    },
};

const req = https.request(options, (res) => {
    console.log(`StatusCode: ${res.statusCode}`);
    const file = fs.createWriteStream('audio_perfect.mp3');
    res.pipe(file);

    file.on('finish', () => {
        file.close();
        console.log('Audio generated successfully: audio_perfect.mp3');
    });
});

req.on('error', (error) => {
    console.error(error);
});

// Using stability 0.5 and similarity 0.75 as requested.
// Speed 1.0 should be fine for ~100 words in ~40s.
req.write(JSON.stringify({
    text: text,
    model_id: 'eleven_multilingual_v2',
    voice_settings: {
        stability: 0.5,
        similarity_boost: 0.75,
        style: 0.0,
        use_speaker_boost: true
    },
}));

req.end();
