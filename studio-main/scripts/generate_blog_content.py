import json
import os
import pathlib
import re
import xml.etree.ElementTree as ET
import zipfile

NS = {'w': 'http://schemas.openxmlformats.org/wordprocessingml/2006/main'}

META = [
    (
        'what-is-ai-and-how-can-it-help-your-business',
        'What Is AI and How Can It Help Your Business?',
        'AI',
        'March 2026',
        '8 min read',
    ),
    (
        'top-5-ways-data-analysis-can-grow-your-business',
        'Top 5 Ways Data Analysis Can Grow Your Business',
        'Data Science',
        'March 2026',
        '7 min read',
    ),
    (
        'what-is-a-machine-learning-model',
        'What Is a Machine Learning Model and Do You Need One?',
        'Machine Learning',
        'March 2026',
        '8 min read',
    ),
    (
        'what-is-an-ai-chatbot',
        'What Is an AI Chatbot and How Can It Save Your Business Time?',
        'AI Tools',
        'March 2026',
        '7 min read',
    ),
    (
        'how-to-choose-the-right-ai-company',
        'How to Choose the Right AI Company for Your Project',
        'AI Strategy',
        'March 2026',
        '8 min read',
    ),
]

REPLACEMENTS = {
    '—': '-',
    '–': '-',
    '’': "'",
    '“': '"',
    '”': '"',
    '•': '-',
    '…': '...',
    '\xa0': ' ',
    '−': '-',
}


def clean(text: str) -> str:
    for old, new in REPLACEMENTS.items():
        text = text.replace(old, new)
    text = re.sub(r'[\u2010-\u27ff\u2600-\u27bf]', '', text)
    text = re.sub(r'\s+', ' ', text).strip()
    return text


def load_docx(index: int) -> list[str]:
    downloads = pathlib.Path(r'C:\Users\mouav\Downloads')
    path = downloads / f'InventaCore_Blog_Post_{index}.docx'
    with zipfile.ZipFile(path) as zf:
        root = ET.fromstring(zf.read('word/document.xml'))

    paragraphs: list[str] = []
    for para in root.findall('.//w:p', NS):
        texts = [t.text for t in para.findall('.//w:t', NS) if t.text]
        text = ''.join(texts).strip()
        if text:
            paragraphs.append(clean(text))
    # Skip the header lines (title + meta info)
    return paragraphs[4:]


def main() -> None:
    posts = []
    for idx, (slug, title, category, publish_date, reading_time) in enumerate(
        META, start=1
    ):
        body = load_docx(idx)
        posts.append(
            {
                'slug': slug,
                'title': title,
                'category': category,
                'publishDate': publish_date,
                'readingTime': reading_time,
                'author': 'Muhammad Muavia',
                'description': body[0] if body else '',
                'content': body,
            }
        )

    content_dir = pathlib.Path('src/content')
    content_dir.mkdir(parents=True, exist_ok=True)
    out_path = content_dir / 'blog-posts.ts'

    with out_path.open('w', encoding='utf-8') as f:
        f.write('// Auto-generated from InventaCore blog docx files\n')
        f.write('export type BlogPost = {\n')
        f.write(
            '  slug: string;\n'
            '  title: string;\n'
            '  description: string;\n'
            '  category: string;\n'
            '  author: string;\n'
            '  publishDate: string;\n'
            '  readingTime: string;\n'
            '  content: string[];\n'
            '};\n\n'
        )
        f.write('export const blogPosts: BlogPost[] = ')
        f.write(json.dumps(posts, ensure_ascii=False, indent=2))
        f.write(';\n')

    print(f'Wrote {out_path}')


if __name__ == '__main__':
    main()
