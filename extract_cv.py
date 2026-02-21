from pypdf import PdfReader

reader = PdfReader("assets/cv.pdf")
text = ""
for page in reader.pages:
    text += page.extract_text() + "\n\n"

print(text)
