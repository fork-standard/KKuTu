const config = require('../../sub/auth.json');

module.exports.config = {
    strategy: require('discord-strategy').Strategy,
    color: '#7289DA',
    fontColor: '#FFFFFF',
    vendor: 'discord',
    displayName: 'withDiscord'
}

module.exports.strategyConfig = {
    clientID: config.discord.clientID,
    clientSecret: config.discord.clientSecret,
    callbackURL: config.discord.callbackURL,
    passReqToCallback: true,
    scope: ["identify"]
}

module.exports.strategy = (process, MainDB, Ajae) => {
    return (req, accessToken, refreshToken, profile, done) => {
        const $p = {};
        const user = profile.profile || profile;

        $p.authType = "discord";
        $p.id = $p.authType+"-"+user.id;
        $p.name = user.username;
        $p.title = user.global_name || user.username;
        $p.image = user.avatarUrl || 'https://cdn.discordapp.com/embed/avatars/0.png';

        process(req, accessToken, MainDB, $p, done);
    }
}