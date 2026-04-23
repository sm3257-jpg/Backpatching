import zipfile
import re
import xml.etree.ElementTree as ET

def extract_text_from_pptx(file_path):
    try:
        with zipfile.ZipFile(file_path, 'r') as slide_zip:
            # Check the slides inside the pptx
            slides = [name for name in slide_zip.namelist() if name.startswith('ppt/slides/slide') and name.endswith('.xml')]
            if not slides:
                print("No slides found.")
                return

            # Read the first slide (usually the title slide)
            slide_xml = slide_zip.read('ppt/slides/slide1.xml')
            
            # Simple regex to extract <a:t>...</a:t> text nodes without full XML parsing
            texts = re.findall(r'<a:t>(.*?)</a:t>', slide_xml.decode('utf-8'))
            print("Extracted Text from Slide 1:")
            for text in texts:
                print(text)
    except Exception as e:
        print(f"Error: {e}")

extract_text_from_pptx('backpatching_switch_case.pptx')
