"""doc_to_text: legacy Word 97-2003 .doc text, stdlib only (China flk serves older regulations this way).

Builds a minimal OLE compound file by hand: one FAT sector, a directory, a WordDocument stream holding
one UTF-16LE text piece, and a 1Table stream holding the piece table that points at it."""
import struct

from app.ingestion.foreign import doc_to_text, word_to_text

SS = 512
END, FREE, FATSECT = 0xFFFFFFFE, 0xFFFFFFFF, 0xFFFFFFFD


def _dir_entry(name, etype, start, size, child=FREE):
    raw = name.encode("utf-16le") + b"\x00\x00"
    e = raw.ljust(64, b"\x00") + struct.pack("<HBB", len(raw), etype, 1)
    e += struct.pack("<III", FREE, FREE, child) + b"\x00" * 16 + b"\x00" * 4 + b"\x00" * 16
    e += struct.pack("<II", start, size) + b"\x00" * 4
    return e


def _build_doc(text: str) -> bytes:
    body = text.encode("utf-16le")
    fc_text = 0x400  # text starts after the FIB area
    wd = bytearray(4096)
    struct.pack_into("<H", wd, 0, 0xA5EC)
    struct.pack_into("<H", wd, 0x0A, 0x0200)  # fWhichTblStm -> 1Table
    wd[fc_text:fc_text + len(body)] = body
    # piece table: 2 CPs + 1 PCD (fc without the compressed bit = UTF-16LE)
    plc = struct.pack("<II", 0, len(text)) + struct.pack("<HIH", 0, fc_text, 0)
    clx = b"\x02" + struct.pack("<I", len(plc)) + plc
    table = bytearray(4096)
    table[0:len(clx)] = clx
    struct.pack_into("<II", wd, 0x01A2, 0, len(clx))

    # sectors: 0 = FAT, 1 = directory, 2-9 = WordDocument, 10-17 = 1Table (both >= 4096: regular FAT)
    fat = [FATSECT, END] + list(range(3, 10)) + [END] + list(range(11, 18)) + [END]
    fat += [FREE] * (SS // 4 - len(fat))
    directory = (_dir_entry("Root Entry", 5, END, 0, child=1) + _dir_entry("WordDocument", 2, 2, 4096)
                 + _dir_entry("1Table", 2, 10, 4096) + b"\x00" * 128)
    header = bytearray(512)
    header[0:8] = b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1"
    struct.pack_into("<HH", header, 0x1A, 0x3E, 3)
    struct.pack_into("<HHH", header, 0x1C, 0xFFFE, 9, 6)
    struct.pack_into("<IIII", header, 0x2C, 1, 1, 0, 4096)
    struct.pack_into("<IIII", header, 0x3C, END, 0, END, 0)
    struct.pack_into("<109I", header, 0x4C, 0, *([FREE] * 108))
    return bytes(header) + struct.pack(f"<{SS // 4}I", *fat) + directory + bytes(wd) + bytes(table)


def test_doc_to_text_reads_a_utf16_piece():
    text = "江苏省循环经济促进条例\r第一条　为了促进循环经济发展。\r"
    out = doc_to_text(_build_doc(text))
    assert out.startswith("江苏省循环经济促进条例")
    assert "第一条" in out and "\r" not in out


def test_word_to_text_routes_by_magic():
    assert word_to_text(_build_doc("循环经济\r")) == "循环经济"
    assert word_to_text(b"not a zip, not ole") == ""  # docx path logs and returns ""


def test_doc_to_text_bad_input_is_empty_not_a_crash():
    assert doc_to_text(b"\xd0\xcf\x11\xe0\xa1\xb1\x1a\xe1" + b"\x00" * 600) == ""
