from pypdf import PdfReader

reader = PdfReader("/Users/lamtran/Downloads/cv.pdf")
text = ""
for page in reader.pages:
    text += page.extract_text() + "\n\n"

print(text)
