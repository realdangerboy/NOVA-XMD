const fs = require('fs');
if (fs.existsSync('config.env')) require('dotenv').config({ path: './config.env' });

function convertToBool(text, fault = 'true') {
    return text === fault ? true : false;
}

module.exports = {
SESSION_ID: process.env.SESSION_ID || "NOVA~;;;H4sIAAAAAAAAA5VUa5OiOBT9L/mKNYogoFVdNYD4ABGfoG7NhwgBoxBoEl5O+d+3sLunp7ZqZ3vzKbmQe84999z8BCTFFFmoAaOfIMtxCRlqt6zJEBgBrQhDlIMOCCCDYARUNXNnvKf6Z9HjqlwSu3GNu/xAdF65YDPDK8stdxPGod7+BTw6ICvOMfb/kLDreOcJIydp4ekkbIYW3du4xK8nfdu9W7fGVdj+uguE48Z/AY82I8Q5JpGRXVCCchhbqFlBnH+Nvj+zbX9fwVMVzJB2NRayf1X293woZsJyA0tuezqcxGB6n4lfo6+YWnexWaPKGl6E2Iyiva5memm52rQITWVxs8pN6A48rYre6FMcERTMA0QYZs2Xdd9PuzdLdLPd606b11Kcls3euHehPU2qAXKUVd0rfYsYRf+LxM2Bb/Beoyi8HBieMD3i4lA6RBsER7OSdDWwfe6wbUyvTn8nvso/vHL7P7rb+nIiyfJq5mb61pWd7vJS37juJO+yuIzvhyF3NnZUXa++qru2HQbupV6uDmt6NBJ9I4tNOr81WQql88FwskgKD6cF3STHT/qQFfmfWGaudG78IbqvcOycryv9al8S1UrHlD9w4lxXvXhFQmu3iRV3My60PkN8uhAXnubtrXMpHXnuNF76WJxXjs6Pzd2drSP15VnRDTXzAIz4RwfkKMKU5ZDhlLSxodwBMCi3yM8Re6oLTEOxh2l2LuNNoOyu9q7opxt17Swmw3rKrrmPVIMIS8FP6AvogCxPfUQpCmaYsjRvbEQpjBAFo79+dABBNXvrW4sm8B0Q4pyyPSmyOIXBR1M/PkLfTwvCtg3x9XaDcjDqfYYRY5hEtJWxIDD3L7hE+gUyCkYhjCn6VSDKUfAe+3W7vRUgBnFMwQjo5rhibD0xLC6mVJlOVSNS9UgFn2gfXXuTxZqdwsQzaqVUyQSp/GklTTflfX+pdnRbNcogspTEadh4/5Tln0naOSqU2tCIWkVa0Hv1uaUvsK2/cDGWoDZ3Y+3UWJxAcsF0HIV7tQsBegI5e9u+HbPakG6q7x8OK7W2M5MWWVHVLqdGLy1agErso9/BRGK+7jkfdRWNz8hkW+HZeGFK3kA5BNV93pVS/5a4ThSnUt+V49ewOtYLOSGhY4qTvtgrxOW0ijd3uisK/Wh3tXRvXqs3PyVPI+MAjMBQlMVeXxaEwXDEf6ffqrYbMMu+EcRAB8TPn/qCIA6lwYAXFKHfG4z47238YzDi9wcJPz3T5m2PIUbP+SawRfsvnLf6Wxf1Hp3fMry/F/86yJf+YRBf7HBRmfUhWno77nI7K/zcN2SD2qVz1EvzSvM1vwCPx48OyGLIwjRPwAhAEuQpDkAH5GnR2nJOwvQPYLpK52oUbdu6Y0iZ+mn1HU4QZTDJwIiXZZnneVkUOiBp1CzbMsg+JgSo7ZrZMXj8DexsNlo8BwAA",
// add your Session Id 

AUTO_STATUS_SEEN: process.env.AUTO_STATUS_SEEN || "true",
// make true or false status auto seen

AUTO_STATUS_REPLY: process.env.AUTO_STATUS_REPLY || "false",
// make true if you want auto reply on status 

AUTO_STATUS_REACT: process.env.AUTO_STATUS_REACT || "true",
// make true or false for auto react on status

ANTI_CALL: process.env.ANTI_CALL || "true",
// anticall on/off

AUTO_STATUS_MSG: process.env.AUTO_STATUS_MSG || "*SEEN YOUR STATUS BY NOVA XMD 🔥*",
// set the auto reply massage on status reply  

ANTI_DELETE: process.env.ANTI_DELETE || "true",
// set true false for anti delete     

ANTI_DEL_PATH: process.env.ANTI_DEL_PATH || "log", 
// change it to 'same' if you want to resend deleted message in same chat     

WELCOME: process.env.WELCOME || "true",
// true if want welcome and goodbye msg in groups    

ADMIN_EVENTS: process.env.ADMIN_EVENTS || "true",
// make true to know who dismiss or promoted a member in group

ANTI_LINK: process.env.ANTI_LINK || "true",
// make anti link true,false for groups 

MENTION_REPLY: process.env.MENTION_REPLY || "false",
// make true if want auto voice reply if someone menetion you 

MENU_IMAGE_URL: process.env.MENU_IMAGE_URL || "https://i.ibb.co/Hfm7K7QF/IMG-20260302-WA0004.jpg",
// add custom menu and mention reply image url

PREFIX: process.env.PREFIX || ".",
// add your prifix for bot   

BOT_NAME: process.env.BOT_NAME || "NOVA-XMD",
// add bot namw here for menu

STICKER_NAME: process.env.STICKER_NAME || "NOVA-XMD",
// type sticker pack name 

CUSTOM_REACT: process.env.CUSTOM_REACT || "false",
// make this true for custum emoji react    

CUSTOM_REACT_EMOJIS: process.env.CUSTOM_REACT_EMOJIS || "💝,💖,💗,❤️‍🩹,❤️,🧡,💛,💚,💙,💜,🤎,🖤,🤍",
// chose custom react emojis by yourself

OWNER_NUMBER: process.env.OWNER_NUMBER || "255767862457",
// add your bot owner number

OWNER_NAME: process.env.OWNER_NAME || "𝙱.𝙼.𝙱-𝚃𝙴𝙲𝙷",
// add bot owner name

DESCRIPTION: process.env.DESCRIPTION || "*© powered 𝙽𝙾𝚅𝙰-𝚇𝙼𝙳*",
// add bot description    

ALIVE_IMG: process.env.ALIVE_IMG || "https://i.ibb.co/Hfm7K7QF/IMG-20260302-WA0004.jpg",
// add img for alive msg

LIVE_MSG: process.env.LIVE_MSG || "> Powered by Nova Xmd",
// add alive msg here 

READ_MESSAGE: process.env.READ_MESSAGE || "false",
// Turn true or false for automatic read msgs

AUTO_REACT: process.env.AUTO_REACT || "false",
// make this true or false for auto react on all msgs

ANTI_BAD: process.env.ANTI_BAD || "true",
// false or true for anti bad words  

MODE: process.env.MODE || "public",
// make bot public-private-inbox

AUTO_STICKER: process.env.AUTO_STICKER || "false",
// make true for automatic stickers 

AUTO_REPLY: process.env.AUTO_REPLY || "false",
// make true or false automatic text reply 

ALWAYS_ONLINE: process.env.ALWAYS_ONLINE || "false",
// maks true for always online 

PUBLIC_MODE: process.env.PUBLIC_MODE || "true",
// make false if want private mod

AUTO_TYPING: process.env.AUTO_TYPING || "true",
// true for automatic show typing   

READ_CMD: process.env.READ_CMD || "false",
// true if want mark commands as read 

DEV: process.env.DEV || "255767862457",
// replace with your whatsapp number        

ANTI_VV: process.env.ANTI_VV || "true",
// true for anti once view 

AUTO_RECORDING: process.env.AUTO_RECORDING || "false",
// make it true for auto recoding 

AUTO_BIO: process.env.AUTO_BIO || "false",
// make true if you want bot to auto-update bio/status

CHAT_BOT: process.env.CHAT_BOT || "false"
// make true if you want AI chatbot responses enabled
};
