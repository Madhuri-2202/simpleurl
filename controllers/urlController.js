const { saveUrl, getUrlByCode } = require("../models/urlModel");

function isValidUrl(value) {
  try {
    const url = new URL(value);
    return url.protocol === "http:" || url.protocol === "https:";
  } catch (error) {
    return false;
  }
}

function generateShortCode() {
  const characters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const length = Math.floor(Math.random() * 3) + 6; // 6 to 8 characters
  let code = "";

  for (let i = 0; i < length; i += 1) {
    code += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return code;
}

async function ensureUniqueShortCode() {
  let shortCode = generateShortCode();
  let existing = await getUrlByCode(shortCode);
  let attempts = 0;

  while (existing && attempts < 10) {
    shortCode = generateShortCode();
    existing = await getUrlByCode(shortCode);
    attempts += 1;
  }

  if (existing) {
    throw new Error("Unable to generate a unique short code.");
  }

  return shortCode;
}

exports.shortenUrl = async (req, res, next) => {
  try {
    const { url } = req.body;

    if (!url || typeof url !== "string" || !isValidUrl(url.trim())) {
      return res.status(400).json({ error: "Please provide a valid URL using http:// or https://." });
    }

    const normalizedUrl = url.trim();
    const shortCode = await ensureUniqueShortCode();

    await saveUrl(normalizedUrl, shortCode);

    const shortUrl = `${req.protocol}://${req.get("host")}/${shortCode}`;
    res.json({ shortUrl });
  } catch (error) {
    if (error && error.message.includes("unique short code")) {
      return res.status(500).json({ error: "Failed to generate a unique short URL. Please try again." });
    }

    next(error);
  }
};

exports.redirectUrl = async (req, res, next) => {
  try {
    const { code } = req.params;
    const record = await getUrlByCode(code);

    if (!record) {
      return res.status(404).json({ error: "Short URL not found." });
    }

    res.redirect(record.original_url);
  } catch (error) {
    next(error);
  }
};
