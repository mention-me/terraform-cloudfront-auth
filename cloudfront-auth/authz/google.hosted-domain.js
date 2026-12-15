function isAuthorized(decoded, request, callback, unauthorized, internalServerError, config) {
  // Match the whole domain after the @, so another domain ending in the
  // same text (say "notmention-me.com") is not let in.
  if (decoded.sub.toLowerCase().endsWith('@' + config.HOSTED_DOMAIN.toLowerCase())) {
    callback(null, request);
  } else {
    unauthorized('Unauthorized', 'User ' + decoded.sub + ' is not permitted.', '', callback);
  }
}

function getSubject(decoded) { return decoded.payload.email; }

exports.isAuthorized = isAuthorized;
exports.getSubject = getSubject;
