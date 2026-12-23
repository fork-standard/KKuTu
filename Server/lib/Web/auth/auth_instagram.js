const config = require('../../sub/auth.json');
const OAuth2Strategy = require('passport-oauth2');
const util = require('util');

const PROFILE_URL = 'https://graph.instagram.com/v27.0/me?fields=id,username,account_type,profile_picture_url';

function InstagramStrategy(options, verify) {
    options = options || {};
    options.authorizationURL = options.authorizationURL || 'https://www.instagram.com/oauth/authorize';
    options.tokenURL = options.tokenURL || 'https://api.instagram.com/oauth/access_token';
    options.scopeSeparator = options.scopeSeparator || ',';

    OAuth2Strategy.call(this, options, verify);
    this.name = 'instagram';
    this._userProfileURL = options.userProfileURL || PROFILE_URL;
}

util.inherits(InstagramStrategy, OAuth2Strategy);

InstagramStrategy.prototype.userProfile = function(accessToken, done) {
    this._oauth2.get(this._userProfileURL, accessToken, function(err, body) {
        if (err) return done(err);

        try {
            const json = JSON.parse(body);
            const id = json.id || json.user_id;

            if (!id) return done(new Error('Instagram profile did not include a user id'));

            done(null, {
                provider: 'instagram',
                id: String(id),
                username: json.username,
                accountType: json.account_type,
                photos: json.profile_picture_url ? [ { value: json.profile_picture_url } ] : [],
                _raw: body,
                _json: json
            });
        } catch (e) {
            done(e);
        }
    });
};

module.exports.config = {
    strategy: InstagramStrategy,
    color: '#E74610',
    fontColor: '#FFFFFF',
    vendor: 'instagram',
    displayName: 'withInstagram'
}

module.exports.strategyConfig = {
    clientID: config.instagram.clientID,
    clientSecret: config.instagram.clientSecret,
    callbackURL: config.instagram.callbackURL,
    passReqToCallback: true,
    scope: ['instagram_business_basic']
}

module.exports.strategy = (process, MainDB, Ajae) => {
    return (req, accessToken, refreshToken, profile, done) => {
        const $p = {};

        $p.authType = "instagram";
        $p.id = $p.authType+"-"+profile.id;
        $p.name = profile.username || profile.id;
        $p.title = profile.username || profile.id;
        $p.image = profile.photos && profile.photos[0] ? profile.photos[0].value : undefined;

        process(req, accessToken, MainDB, $p, done);
    }
}
