import jwt from "jsonwebtoken";

export default function handler(req, res) {
  const privateKey = process.env.MAPKIT_PRIVATE_KEY;
  const teamId = process.env.MAPKIT_TEAM_ID;
  const keyId = process.env.MAPKIT_KEY_ID;

  if (!privateKey || !teamId || !keyId) {
    return res.status(500).json({ error: "Missing MapKit credentials" });
  }

  const token = jwt.sign(
    {
      iss: teamId,
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 60 * 60, // Valid for 1 hour
    },
    privateKey,
    {
      algorithm: "ES256",
      keyid: keyId,
    }
  );

  res.status(200).json({ token });
}
