"""PDF helpers shared by tools/pages_nov21.py (second-level PDFs): structured text or page images."""
from pdfs_nov21 import text_doc, page_images


def text_html(doc):
    return text_doc("generic", doc)
