const fs = require('fs');
const https = require('https');

const apiKey = 'sk_ddef5747f110be43460704d1ddf66420bcc1de306fd5db24';
const voiceId = '21m00Tcm4TlvDq8ikWAM'; // Rachel
const text = fs.readFileSync('subtitles_natural.rst', 'utf8');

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
    const file = fs.createWriteStream('audio_natural.mp3');
    res.pipe(file);

    file.on('finish', () => {
        file.close();
        console.log('Audio generated successfully: audio_natural.mp3');
    });
});

req.on('error', (error) => {
    console.error(error);
});

// New settings requested:
// Stability: 0.7
// Similarity: 0.8
// Style: 0.3
// Use speaker boost: true
req.write(JSON.stringify({
    text: text,
    model_id: 'eleven_multilingual_v2',
    voice_settings: {
        stability: 0.7,
        similarity_boost: 0.8,
        style: 0.3,
        use_speaker_boost: true
    },
}));

req.end();
