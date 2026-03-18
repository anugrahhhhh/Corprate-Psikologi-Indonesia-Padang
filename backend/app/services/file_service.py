import fitz  # PyMuPDF
from docx import Document
import io

class FileService:
    @staticmethod
    def extract_text_from_pdf(file_stream):
        text = ""
        with fitz.open(stream=file_stream, filetype="pdf") as doc:
            for page in doc:
                text += page.get_text()
        return text

    @staticmethod
    def extract_text_from_docx(file_stream):
        doc = Document(io.BytesIO(file_stream))
        text = ""
        for para in doc.paragraphs:
            text += para.text + "\n"
        return text

    @staticmethod
    def get_excerpt(text, max_length=200):
        excerpt = text[:max_length].replace('\n', ' ').strip()
        if len(text) > max_length:
            excerpt += "..."
        return excerpt
