// Liest Schrift aus Bildern und prüft Rechtschreibung mit den Bordmitteln von macOS. Kein Netz, keine Installation. Benutzt von abnahme.mjs
//   schrift bild1.jpg bild2.jpg …    → je Bild eine JSON-Zeile {bild, zeilen: [{t, x, y, b, h, c}]}
//   schrift --text < text            → JSON-Liste unbekannter Wörter
import AppKit
import Vision
func json(_ x: Any) -> String { String(data: try! JSONSerialization.data(withJSONObject: x), encoding: .utf8)! }
let arg = Array(CommandLine.arguments.dropFirst())
if arg.first == "--text" {
  let text = String(data: FileHandle.standardInput.readDataToEndOfFile(), encoding: .utf8) ?? "", p = NSSpellChecker.shared
  if !p.availableLanguages.contains(where: { $0.hasPrefix("de") }) { print("null"); exit(0) }
  var ab = 0, aus: [String] = []; let n = text as NSString
  while ab < n.length { let r = p.checkSpelling(of: text, startingAt: ab, language: "de", wrap: false, inSpellDocumentWithTag: 0, wordCount: nil); if r.length == 0 { break }; aus.append(n.substring(with: r)); ab = r.location + r.length }
  print(json(aus)); exit(0)
}
for pfad in arg { autoreleasepool {
  var zeilen: [[String: Any]] = []
  if let b = NSImage(contentsOfFile: pfad), let cg = b.cgImage(forProposedRect: nil, context: nil, hints: nil) {
    let a = VNRecognizeTextRequest(); a.recognitionLevel = .accurate; a.recognitionLanguages = ["de-DE"]; a.usesLanguageCorrection = false; a.minimumTextHeight = 0.006
    try? VNImageRequestHandler(cgImage: cg).perform([a])
    for o in a.results ?? [] { let k = o.boundingBox; if let t = o.topCandidates(1).first { zeilen.append(["t": t.string, "x": k.minX, "y": 1 - k.maxY, "b": k.width, "h": k.height, "c": t.confidence]) } }
  }
  print(json(["bild": pfad, "zeilen": zeilen])) } }
