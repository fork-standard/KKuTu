const config = require('../../sub/auth.json');

module.exports.config = {
    strategy: require('@superfaceai/passport-twitter-oauth2').Strategy,
    color: '#55ACEE',
    fontColor: '#FFFFFF',
    vendor: 'twitter',
    displayName: 'withTwitter'
}

module.exports.strategyConfig = {
    clientID: config.twitter.clientID,  // 보안을 위해서입니다.
    clientSecret: config.twitter.clientSecret, // 이 방법을 사용하는 것을
    callbackURL: config.twitter.callbackURL, // 적극 권장합니다.
    clientType: 'confidential',
    scope: ['users.read', 'tweet.read'],
    passReqToCallback: true
}

module.exports.strategy = (process, MainDB, Ajae) => {
    return (req, accessToken, refreshToken, profile, done) => {
        const $p = {};

        $p.authType = "twitter";
        $p.id = profile.id;
        $p.name = profile.displayName || profile.username;
        $p.title = profile.displayName || profile.username;
        $p.image = profile.photos && profile.photos[0] ? profile.photos[0].value : undefined;

        process(req, accessToken, MainDB, $p, done);
    }
}