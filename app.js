const {Telegraf} =require('telegraf');
const dotenv=require('dotenv');
dotenv.config();
const bot=new Telegraf(process.env.key);
bot.start(function(ctx){
    ctx.reply("hi im a bot")
})
bot.command('location',function(ctx){
    ctx.replyWithLocation(15.3692,75.1217)
})
bot.launch();