import Foundation
import PDFKit
import Vision
import AppKit

// Usage: swift ocr-pdf.swift <input.pdf> <output.json> [startPage] [endPage] [scale]
let args = CommandLine.arguments
guard args.count >= 3 else { fputs("usage: ocr-pdf <pdf> <out.json> [start] [end] [scale]\n", stderr); exit(2) }
let inputURL = URL(fileURLWithPath: args[1])
let outURL = URL(fileURLWithPath: args[2])
guard let doc = PDFDocument(url: inputURL) else { fputs("cannot open PDF\n", stderr); exit(2) }
let start = args.count > 3 ? max(1, Int(args[3]) ?? 1) : 1
let end = args.count > 4 ? min(doc.pageCount, Int(args[4]) ?? doc.pageCount) : doc.pageCount
let scale = args.count > 5 ? max(1.0, Double(args[5]) ?? 2.0) : 2.0

var pages: [[String: Any]] = []
for pageNo in start...end {
    autoreleasepool {
        guard let page = doc.page(at: pageNo - 1) else { return }
        let box = page.bounds(for: .mediaBox)
        let width = Int((box.width * scale).rounded())
        let height = Int((box.height * scale).rounded())
        guard let ctx = CGContext(data: nil, width: width, height: height, bitsPerComponent: 8, bytesPerRow: 0, space: CGColorSpaceCreateDeviceRGB(), bitmapInfo: CGImageAlphaInfo.premultipliedLast.rawValue) else { return }
        ctx.setFillColor(CGColor(red: 1, green: 1, blue: 1, alpha: 1))
        ctx.fill(CGRect(x: 0, y: 0, width: width, height: height))
        ctx.saveGState()
        ctx.scaleBy(x: scale, y: scale)
        page.draw(with: .mediaBox, to: ctx)
        ctx.restoreGState()
        guard let image = ctx.makeImage() else { return }
        let request = VNRecognizeTextRequest()
        request.recognitionLevel = .accurate
        request.usesLanguageCorrection = true
        request.recognitionLanguages = ["en-US", "bn-BD"]
        request.minimumTextHeight = 0.008
        let handler = VNImageRequestHandler(cgImage: image, options: [:])
        do { try handler.perform([request]) } catch { fputs("OCR error p\(pageNo): \(error)\n", stderr); return }
        let observations = (request.results ?? []).sorted { a, b in
            let ay = a.boundingBox.midY, by = b.boundingBox.midY
            if abs(ay - by) > 0.01 { return ay > by }
            return a.boundingBox.minX < b.boundingBox.minX
        }
        let lines = observations.compactMap { $0.topCandidates(1).first?.string }
        pages.append(["page": pageNo, "text": lines.joined(separator: "\n")])
        fputs("p\(pageNo) \(lines.count) lines\n", stderr)
    }
}
let data = try JSONSerialization.data(withJSONObject: ["source": inputURL.lastPathComponent, "pages": pages], options: [.prettyPrinted, .sortedKeys, .withoutEscapingSlashes])
let json = String(data: data, encoding: .utf8)!.replacingOccurrences(of: "\\/", with: "/")
try json.write(to: outURL, atomically: true, encoding: .utf8)
fputs("wrote \(pages.count) pages to \(outURL.path)\n", stderr)
