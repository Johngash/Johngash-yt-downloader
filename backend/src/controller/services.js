const ytdlp = require('yt-dlp-exec')

const fetchData = async (url) => {
  const data = await ytdlp(url, { dumpSingleJson: true })
  return {
    id: data.id,
    title: data.title,
    description: data.description,
    upload_date: data.upload_date,
    webpage_url: data.webpage_url,
    thumbnail: data.thumbnail
  }
}

const downloadYt = async (url, format, quality) => {
  ytdlp(url, {
    // format: 
  })
}

module.exports = fetchData
