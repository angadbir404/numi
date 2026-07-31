import zlib
import struct

def crop_png_exact(input_file, output_file, x_start, y_start, crop_w, crop_h):
    with open(input_file, 'rb') as f:
        data = f.read()
        
    pos = 8
    width, height = 0, 0
    idat_list = []
    
    while pos < len(data):
        length = struct.unpack('>I', data[pos:pos+4])[0]
        chunk_type = data[pos+4:pos+8]
        chunk_data = data[pos+8:pos+8+length]
        pos += 8 + length + 4
        
        if chunk_type == b'IHDR':
            width, height, depth, color_type = struct.unpack('>IIBB', chunk_data[:10])
        elif chunk_type == b'IDAT':
            idat_list.append(chunk_data)
            
    raw_data = zlib.decompress(b''.join(idat_list))
    
    # Calculate bytes per pixel
    # Color type 2 (RGB = 3 bytes), 6 (RGBA = 4 bytes)
    bpp = 4 if color_type == 6 else 3
    stride = 1 + width * bpp
    
    cropped_lines = bytearray()
    
    for y in range(y_start, y_start + crop_h):
        line_start = y * stride
        filter_byte = raw_data[line_start]
        pixels = raw_data[line_start + 1 : line_start + stride]
        
        # Crop x
        cropped_pixels = pixels[x_start * bpp : (x_start + crop_w) * bpp]
        cropped_lines.append(filter_byte)
        cropped_lines.extend(cropped_pixels)
        
    compressed = zlib.compress(bytes(cropped_lines))
    
    # Reconstruct PNG
    def make_chunk(ctype, cdata):
        return struct.pack('>I', len(cdata)) + ctype + cdata + struct.pack('>I', zlib.crc32(ctype + cdata) & 0xffffffff)
        
    ihdr_data = struct.pack('>IIBBBBB', crop_w, crop_h, depth, color_type, 0, 0, 0)
    
    out_png = b'\x89PNG\r\n\x1a\n' + make_chunk(b'IHDR', ihdr_data) + make_chunk(b'IDAT', compressed) + make_chunk(b'IEND', b'')
    
    with open(output_file, 'wb') as f:
        f.write(out_png)
    print(f"Successfully cropped {crop_w}x{crop_h} PNG to {output_file}")

input_img = r"C:\Users\ACER\.gemini\antigravity-ide\brain\2ad55072-ce8a-434b-b6c0-5c2bd07751a7\media__1785327183400.png"
out_img = r"c:\Users\ACER\Downloads\NUMI\video\v1\thumb\skiper1.png"

# X: 264 to 1010 (width 746), Y: 130 to 550 (height 420)
crop_png_exact(input_img, out_img, 264, 130, 746, 420)
