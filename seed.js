const mongoose = require('mongoose');
require('dotenv').config();
const Chat = require('./models/chat');

const chats = [
  { from: 'Aarav Mehta', to: 'You', message: 'Hey! Are we still on for the product review at 4?', status: 'read' },
  { from: 'You', to: 'Aarav Mehta', message: 'Absolutely. I have the new chat flow ready to demo.', status: 'read' },
  { from: 'Priya Sharma', to: 'You', message: 'The UI looks super clean. Nice work on the responsive states!', status: 'delivered' },
  { from: 'You', to: 'Design Team', message: 'CRUD flows are done — create, edit, search and delete all validated.', status: 'sent' },
  { from: 'Kabir Singh', to: 'You', message: 'Can you share the repository before our interview session?', status: 'read' }
];

async function seed() {
  await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/chatflow');
  await Chat.deleteMany({});
  await Chat.insertMany(chats);
  console.log(`Seeded ${chats.length} chats.`);
  await mongoose.disconnect();
}
seed().catch((error) => { console.error(error); process.exit(1); });
