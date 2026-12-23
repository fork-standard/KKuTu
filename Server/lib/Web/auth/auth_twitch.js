const config = require('../../sub/auth.json');

module.exports.config = {
    strategy: require('@hewmen/passport-twitch').Strategy,
    color: '#5C4EB0',
    fontColor: '#FFFFFF',
    vendor: 'twitch',
    displayName: 'withTwitch'
}

module.exports.strategyConfig = {
    clientID: config.twitch.clientID,
    clientSecret: config.twitch.clientSecret,
    callbackURL: config.twitch.callbackURL,
    passReqToCallback: true,
    scope: ["user:read:email"]
}

module.exports.strategy = (process, MainDB, Ajae) => {
    return (req, accessToken, refreshToken, profile, done) => {
        const $p = {};

        // var fullname = profile.username+"#"+profile.discriminator;

        $p.authType = "twitch";
        $p.id = $p.authType+"-"+profile.id;
        $p.name = profile.login || profile.username;
        $p.title = profile.display_name || $p.name;
        $p.image = profile.profile_image_url || profile.avatar || undefined;

        process(req, accessToken, MainDB, $p, done);
    }
}