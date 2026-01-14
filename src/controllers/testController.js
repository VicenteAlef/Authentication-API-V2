export function test(req, res) {
  res.status(200).json({ message: "You are authenticated!" });
}
