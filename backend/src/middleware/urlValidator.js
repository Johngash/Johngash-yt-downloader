exports.isValidYouTubeURL = (url) => {
  /^(https?\:\/\/)?(www\.youtube\.com|youtu\.be)\/.+$/.test(url) && next()
}
