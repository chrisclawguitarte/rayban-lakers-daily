var fs = require("fs");
var path = require("path");
var zlib = require("zlib");

var width = 96;
var height = 96;
var bytesPerPixel = 4;
var rows = [];

function rgba(r, g, b, a) {
  return [r, g, b, a];
}

function crc32(buffer) {
  var table = crc32.table;
  if (!table) {
    table = [];
    for (var n = 0; n < 256; n += 1) {
      var c = n;
      for (var k = 0; k < 8; k += 1) {
        c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1;
      }
      table[n] = c >>> 0;
    }
    crc32.table = table;
  }
  var crc = 0xffffffff;
  for (var i = 0; i < buffer.length; i += 1) {
    crc = table[(crc ^ buffer[i]) & 0xff] ^ (crc >>> 8);
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  var typeBuffer = Buffer.from(type, "ascii");
  var length = Buffer.alloc(4);
  var crc = Buffer.alloc(4);
  length.writeUInt32BE(data.length, 0);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])), 0);
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function pixel(x, y) {
  var cx = x - width / 2;
  var cy = y - height / 2;
  var dist = Math.sqrt(cx * cx + cy * cy);
  var gold = rgba(245, 197, 66, 255);
  var purple = rgba(85, 37, 130, 255);
  var black = rgba(0, 0, 0, 255);
  var white = rgba(255, 249, 232, 255);

  if (dist > 45) {
    return black;
  }
  if (dist > 39) {
    return gold;
  }
  if (Math.abs(cx) < 4 || Math.abs(cy) < 4 || Math.abs(dist - 21) < 3) {
    return gold;
  }
  if (x > 30 && x < 66 && y > 24 && y < 72 && (x < 38 || y > 64)) {
    return white;
  }
  return purple;
}

for (var y = 0; y < height; y += 1) {
  var row = Buffer.alloc(1 + width * bytesPerPixel);
  row[0] = 0;
  for (var x = 0; x < width; x += 1) {
    var color = pixel(x, y);
    var offset = 1 + x * bytesPerPixel;
    row[offset] = color[0];
    row[offset + 1] = color[1];
    row[offset + 2] = color[2];
    row[offset + 3] = color[3];
  }
  rows.push(row);
}

var ihdr = Buffer.alloc(13);
ihdr.writeUInt32BE(width, 0);
ihdr.writeUInt32BE(height, 4);
ihdr[8] = 8;
ihdr[9] = 6;
ihdr[10] = 0;
ihdr[11] = 0;
ihdr[12] = 0;

var png = Buffer.concat([
  Buffer.from("89504e470d0a1a0a", "hex"),
  chunk("IHDR", ihdr),
  chunk("IDAT", zlib.deflateSync(Buffer.concat(rows))),
  chunk("IEND", Buffer.alloc(0))
]);

fs.writeFileSync(path.resolve(__dirname, "../favicon.png"), png);
console.log("Wrote favicon.png");

