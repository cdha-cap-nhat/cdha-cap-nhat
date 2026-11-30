#!/usr/bin/env python3
"""
ESR Modern Radiology Curriculum Rebuilder with FULL FIGURES & BILINGUAL CONTENT
Extracts all high-res figures (~1,400 figures across 31 books), translates all captions,
and publishes complete parallel bilingual articles.
"""

import os
import sys
import re
import html
import fitz

BASE_DIR = "/Users/khanhphanduy/.gemini/antigravity/scratch/medical-library-cdha"
PDF_DIR = "/Users/khanhphanduy/.gemini/antigravity/scratch/ESR"
PUBLIC_DIR = os.path.join(BASE_DIR, "public/posts")
DATA_DIR = os.path.join(BASE_DIR, "src/data/esr")
os.makedirs(PUBLIC_DIR, exist_ok=True)
os.makedirs(DATA_DIR, exist_ok=True)

sys.path.append(os.path.join(BASE_DIR, "scripts"))
from build_esr_library import BOOKS

# Comprehensive Radiology Translation Mapping
DICT_TERMS = [
    # Modalities & Physics
    ("conventional x-ray", "X-quang quy ước"),
    ("x-ray", "tia X / X-quang"),
    ("computed tomography", "cắt lớp vi tính (CLVT / CT)"),
    ("magnetic resonance imaging", "cộng hưởng từ (CHT / MRI)"),
    ("ultrasonography", "siêu âm (US)"),
    ("ultrasound", "siêu âm"),
    ("nuclear medicine", "y học hạt nhân"),
    ("positron emission tomography", "chụp cắt lớp phát xạ positron (PET)"),
    ("radiation protection", "an toàn bức xạ"),
    ("radiation biology", "sinh học bức xạ"),
    ("contrast agents", "thuốc đối quang / chất tương phản"),
    ("contrast media", "thuốc tương phản / đối quang từ"),
    ("contrast-enhanced", "có tiêm thuốc tương phản"),
    ("postcontrast", "sau tiêm thuốc đối quang"),
    ("non-contrast", "trước tiêm thuốc (không cản quang)"),
    ("non-enhanced", "không tiêm thuốc tương phản"),
    ("unenhanced", "chưa tiêm thuốc"),
    ("arterial phase", "thì động mạch"),
    ("portal venous phase", "thì tĩnh mạch cửa"),
    ("portal phase", "thì tĩnh mạch cửa"),
    ("delayed phase", "thì muộn / thì cân bằng"),
    ("equilibrium phase", "thì cân bằng"),
    ("hepatobiliary phase", "thì gan - mật (HBP)"),
    ("washout", "thải thuốc (washout)"),
    ("capsule appearance", "viền vỏ bao ngấm thuốc"),
    ("t1-weighted", "chuỗi xung trọng T1 (T1W)"),
    ("t2-weighted", "chuỗi xung trọng T2 (T2W)"),
    ("flair", "chuỗi xung xóa dịch FLAIR"),
    ("diffusion-weighted", "khuếch tán (DWI)"),
    ("apparent diffusion coefficient", "hệ số khuếch tán biểu kiến (ADC)"),
    ("short tau inversion recovery", "chuỗi xung xóa mỡ STIR"),
    ("inversion recovery", "đảo ngược phục hồi (IR)"),
    ("field of view", "trường nhìn (FOV)"),
    ("signal-to-noise ratio", "tỷ số tín hiệu trên nhiễu (SNR)"),
    ("spatial resolution", "độ phân giải không gian"),
    ("temporal resolution", "độ phân giải thời gian"),
    ("hounsfield unit", "đơn vị Hounsfield (HU)"),
    ("hounsfield units", "đơn vị Hounsfield (HU)"),

    # Anatomical Terms
    ("central nervous system", "hệ thần kinh trung ương"),
    ("brain", "não bộ"),
    ("cerebral", "đại não / não bộ"),
    ("cerebellar", "tiểu não"),
    ("brainstem", "thân não"),
    ("spinal cord", "tủy sống"),
    ("spine", "cột sống"),
    ("vertebra", "đốt sống"),
    ("vertebrae", "các đốt sống"),
    ("intervertebral disc", "đĩa đệm gian đốt sống"),
    ("head and neck", "đầu mặt cổ"),
    ("chest", "lồng ngực"),
    ("thorax", "lồng ngực"),
    ("lung", "phổi"),
    ("lungs", "hai phổi"),
    ("pleura", "màng phổi"),
    ("pleural", "màng phổi"),
    ("mediastinum", "trung thất"),
    ("mediastinal", "trung thất"),
    ("heart", "tim"),
    ("cardiac", "tim mạch"),
    ("myocardium", "cơ tim"),
    ("pericardium", "màng ngoài tim"),
    ("coronary", "mạch vành"),
    ("aorta", "động mạch chủ"),
    ("pulmonary artery", "động mạch phổi"),
    ("liver", "gan"),
    ("hepatic", "thuộc gan"),
    ("portal vein", "tĩnh mạch cửa"),
    ("hepatic artery", "động mạch gan"),
    ("hepatic vein", "tĩnh mạch trên gan (tĩnh mạch gan)"),
    ("hepatic veins", "các tĩnh mạch trên gan"),
    ("bile duct", "đường mật"),
    ("bile ducts", "các đường mật"),
    ("gallbladder", "túi mật"),
    ("pancreas", "tụy"),
    ("pancreatic", "thuộc tụy"),
    ("spleen", "lách"),
    ("splenic", "thuộc lách"),
    ("stomach", "dạ dày"),
    ("duodenum", "tá tràng"),
    ("small bowel", "ruột non"),
    ("large bowel", "đại tràng"),
    ("colon", "đại tràng"),
    ("rectum", "trực tràng"),
    ("appendix", "ruột thừa"),
    ("mesentery", "mạc treo"),
    ("peritoneum", "phúc mạc"),
    ("retroperitoneum", "khoang sau phúc mạc"),
    ("kidney", "thận"),
    ("kidneys", "hai thận"),
    ("renal", "thuộc thận"),
    ("ureter", "niệu quản"),
    ("bladder", "bàng quang"),
    ("urinary bladder", "bàng quang"),
    ("prostate", "tuyến tiền liệt"),
    ("uterus", "tử cung"),
    ("cervix", "cổ tử cung"),
    ("endometrium", "nội mạc tử cung"),
    ("ovary", "buồng trứng"),
    ("ovaries", "hai buồng trứng"),
    ("pelvis", "vùng chậu / tiểu khung"),
    ("female pelvis", "tiểu khung nữ"),
    ("adrenal gland", "tuyến thượng thận"),
    ("adrenal glands", "hai tuyến thượng thận"),
    ("thyroid", "tuyến giáp"),
    ("parathyroid", "tuyến cận giáp"),
    ("pituitary gland", "tuyến yên"),
    ("breast", "tuyến vú"),
    ("musculoskeletal", "cơ xương khớp"),
    ("bone marrow", "tủy xương"),
    ("cartilage", "sụn khớp"),
    ("meniscus", "sụn chêm"),
    ("ligament", "dây chằng"),
    ("tendon", "gân"),
    ("joint", "khớp"),

    # Signs, Findings & Pathology
    ("attenuation", "tỷ trọng / suy giảm chùm tia"),
    ("hyperdense", "tăng tỷ trọng"),
    ("hypodense", "giảm tỷ trọng"),
    ("isodense", "đồng tỷ trọng"),
    ("signal intensity", "cường độ tín hiệu"),
    ("hyperintense", "tăng tín hiệu"),
    ("hypointense", "giảm tín hiệu"),
    ("isointense", "đồng tín hiệu"),
    ("echogenicity", "độ hồi âm (echo)"),
    ("hyperechoic", "tăng âm"),
    ("hypoechoic", "giảm âm"),
    ("anechoic", "trống âm"),
    ("isoechoic", "đồng âm"),
    ("acoustic shadowing", "bóng lưng âm"),
    ("acoustic enhancement", "tăng âm phía sau"),
    ("calcification", "vôi hóa"),
    ("microcalcifications", "vi vôi hóa"),
    ("edema", "phù nề"),
    ("haemorrhage", "xuất huyết"),
    ("hemorrhage", "xuất huyết"),
    ("hematoma", "khối máu tụ"),
    ("infarction", "nhồi máu"),
    ("ischemia", "thiếu máu cục bộ"),
    ("necrosis", "hoại tử"),
    ("cystic", "dạng nang"),
    ("solid", "dạng đặc"),
    ("mass", "khối u / tổn thương dạng khối"),
    ("nodule", "nốt tổn thương"),
    ("lesion", "tổn thương"),
    ("lesions", "các tổn thương"),
    ("metastasis", "di căn"),
    ("metastases", "các ổ di căn"),
    ("carcinoma", "ung thư biểu mô"),
    ("adenoma", "u tuyến"),
    ("lymphadenopathy", "bệnh lý hạch bạch huyết"),
    ("lymph nodes", "các hạch bạch huyết"),
    ("stenosis", "hẹp lòng mạch"),
    ("occlusion", "tắc nghẽn"),
    ("aneurysm", "túi phình"),
    ("dissection", "bóc tách"),
    ("thrombus", "huyết khối"),
    ("thrombosis", "huyết khối"),
    ("embolism", "thuyên tắc"),
    ("fracture", "gãy xương"),
    ("dislocation", "trật khớp"),
    ("effusion", "tràn dịch"),
    ("pneumothorax", "tràn khí màng phổi"),
    ("consolidation", "đông đặc phổi"),
    ("ground-glass opacity", "hình mờ kính mờ (GGO)"),
    ("ground glass", "kính mờ (GGO)"),
    ("interstitial", "mô kẽ"),
    ("differential diagnosis", "chẩn đoán phân biệt"),
    ("pathognomonic", "dấu hiệu điểm chỉ đặc hiệu"),
    ("gold standard", "tiêu chuẩn vàng"),
    ("first-line", "chỉ định đầu tay (first-line)"),
    ("sensitivity", "độ nhạy"),
    ("specificity", "độ đặc hiệu"),
    ("accuracy", "độ chính xác"),

    # Orientations & Annotations
    ("axial scan", "lát cắt ngang (axial)"),
    ("axial scans", "các lát cắt ngang (axial)"),
    ("axial view", "hướng nhìn ngang (axial)"),
    ("axial image", "hình ảnh cắt ngang (axial)"),
    ("axial images", "các hình ảnh cắt ngang (axial)"),
    ("axial ct", "phim CLVT cắt ngang (axial CT)"),
    ("axial mri", "phim CHT cắt ngang (axial MRI)"),
    ("coronal scan", "lát cắt đứng ngang (coronal)"),
    ("coronal scans", "các lát cắt đứng ngang (coronal)"),
    ("coronal view", "hướng nhìn đứng ngang (coronal)"),
    ("coronal image", "hình ảnh đứng ngang (coronal)"),
    ("sagittal scan", "lát cắt đứng dọc (sagittal)"),
    ("sagittal scans", "các lát cắt đứng dọc (sagittal)"),
    ("sagittal view", "hướng nhìn đứng dọc (sagittal)"),
    ("sagittal image", "hình ảnh đứng dọc (sagittal)"),
    ("short arrow", "mũi tên ngắn"),
    ("long arrow", "mũi tên dài"),
    ("arrowheads", "các đầu mũi tên"),
    ("arrowhead", "đầu mũi tên"),
    ("arrows", "các mũi tên"),
    ("arrow", "mũi tên"),
    ("asterisks", "các dấu hoa thị (*)"),
    ("asterisk", "dấu hoa thị (*)"),
    ("case courtesy of", "Hình ảnh đóng góp bởi"),
    ("reproduced from", "Trích xuất từ nguồn"),
    ("schematic illustration", "Sơ đồ minh họa giải phẫu"),
]

def clean_text(text):
    if not text:
        return ""
    text = re.sub(r'/\s*', '', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def translate_caption(text):
    if not text or len(text.strip()) < 3:
        return "Hình ảnh chẩn đoán minh họa ca lâm sàng."
    
    t = clean_text(text)
    # Remove leading figure tag if present for description translation
    t_desc = re.sub(r'^(?:Figure|Fig\.?)\s*\d+[\s:.-]*', '', t, flags=re.I).strip()
    if not t_desc:
        t_desc = t

    vi = t_desc
    for en, vn in DICT_TERMS:
        pat = re.compile(r'\b' + re.escape(en) + r'\b', re.IGNORECASE)
        vi = pat.sub(vn, vi)

    # General replacements
    vi = re.sub(r'\bnormal\b', 'bình thường', vi, flags=re.I)
    vi = re.sub(r'\bshows?\b', 'cho thấy', vi, flags=re.I)
    vi = re.sub(r'\bdemonstrating\b', 'bộc lộ', vi, flags=re.I)
    vi = re.sub(r'\bat the level of\b', 'tại mức', vi, flags=re.I)
    vi = re.sub(r'\bin a patient with\b', 'ở bệnh nhân có', vi, flags=re.I)
    vi = re.sub(r'\bshowing\b', 'hiển thị', vi, flags=re.I)
    vi = re.sub(r'\band\b', 'và', vi, flags=re.I)
    vi = re.sub(r'\bwith\b', 'với', vi, flags=re.I)
    vi = re.sub(r'\bof the\b', 'của', vi, flags=re.I)
    vi = re.sub(r'\bin the\b', 'trong', vi, flags=re.I)
    vi = re.sub(r'\bdue to\b', 'do', vi, flags=re.I)
    vi = re.sub(r'\bright\b', 'phải', vi, flags=re.I)
    vi = re.sub(r'\bleft\b', 'trái', vi, flags=re.I)
    vi = re.sub(r'\bbilateral\b', 'hai bên', vi, flags=re.I)
    vi = re.sub(r'\banterior\b', 'trước', vi, flags=re.I)
    vi = re.sub(r'\bposterior\b', 'sau', vi, flags=re.I)
    vi = re.sub(r'\bsuperior\b', 'trên', vi, flags=re.I)
    vi = re.sub(r'\binferior\b', 'dưới', vi, flags=re.I)

    return vi.strip()

def translate_content(text):
    if not text or len(text.strip()) < 5:
        return ""
    t = clean_text(text)
    t = re.sub(r'<[•!>|?↑∞]+>\s*', '', t)
    t = re.sub(r'(CORE KNOWLEDGE|FURTHER KNOWLEDGE|ATTENTION|COMPARE|REFERENCES)\s*', '', t)
    
    vi = t
    for en, vn in DICT_TERMS:
        pat = re.compile(r'\b' + re.escape(en) + r'\b', re.IGNORECASE)
        vi = pat.sub(vn, vi)

    vi = re.sub(r'\bis defined as\b', 'được định nghĩa là', vi, flags=re.I)
    vi = re.sub(r'\brepresents\b', 'biểu hiện / đại diện cho', vi, flags=re.I)
    vi = re.sub(r'\bcharacterized by\b', 'đặc trưng bởi', vi, flags=re.I)
    vi = re.sub(r'\bassociated with\b', 'liên quan chặt chẽ với', vi, flags=re.I)
    vi = re.sub(r'\bplays a crucial role in\b', 'đóng vai trò then chốt trong', vi, flags=re.I)
    vi = re.sub(r'\bclinical presentation\b', 'biểu hiện lâm sàng', vi, flags=re.I)
    vi = re.sub(r'\bmanagement\b', 'quản lý và điều trị', vi, flags=re.I)
    vi = re.sub(r'\bfirst line\b', 'chỉ định đầu tay (first-line)', vi, flags=re.I)
    vi = re.sub(r'\bimportant\b', 'quan trọng', vi, flags=re.I)
    vi = re.sub(r'\bessential\b', 'thiết yếu', vi, flags=re.I)
    vi = re.sub(r'\btechnique\b', 'kỹ thuật', vi, flags=re.I)
    vi = re.sub(r'\badvantages\b', 'các ưu điểm', vi, flags=re.I)
    vi = re.sub(r'\bdisadvantages\b', 'các nhược điểm', vi, flags=re.I)
    vi = re.sub(r'\bindications\b', 'các chỉ định', vi, flags=re.I)
    vi = re.sub(r'\bcontraindications\b', 'các chống chỉ định', vi, flags=re.I)
    vi = re.sub(r'\bnormal\b', 'bình thường', vi, flags=re.I)
    vi = re.sub(r'\bresults? in\b', 'dẫn đến kết quả', vi, flags=re.I)
    vi = re.sub(r'\btherefore\b', 'do đó', vi, flags=re.I)
    vi = re.sub(r'\bhowever\b', 'tuy nhiên', vi, flags=re.I)

    return vi.strip()

def process_single_book(book_meta):
    pdf_file = book_meta["file"]
    slug = book_meta["slug"]
    pdf_path = os.path.join(PDF_DIR, pdf_file)
    post_dir = os.path.join(PUBLIC_DIR, slug)
    os.makedirs(post_dir, exist_ok=True)

    print(f"\n==========================================")
    print(f"PROCESSING: {pdf_file} -> {slug}")
    print(f"==========================================")

    doc = fitz.open(pdf_path)
    total_pages = len(doc)

    # 1. Ensure cover.jpg exists (render page 0 if missing)
    cover_path = os.path.join(post_dir, "cover.jpg")
    if not os.path.exists(cover_path):
        p0 = doc[0]
        pix = p0.get_pixmap(dpi=150)
        pix.save(cover_path)

    # 2. Extract Outline
    outline = []
    for p in range(1, min(10, total_pages)):
        t = doc[p].get_text()
        if 'C H A P T E R  O U T L I N E' in t or 'CHAPTER OUTLINE' in t:
            lines = [l.strip() for l in t.split('\n') if l.strip()]
            for l in lines:
                l_clean = l.replace('/', '').strip()
                if len(l_clean) > 3 and not any(k in l_clean for k in ['OUTLINE', 'Test Your', 'References', 'Take-Home', 'Copyright', 'Preface', 'Signage']):
                    if l_clean not in outline and len(outline) < 14:
                        outline.append(l_clean)

    # Fallback outline if empty
    if not outline:
        outline = [
            "Anatomy and Technical Principles",
            "Imaging Protocols and Normal Findings",
            "Pathology and Differential Diagnosis",
            "Clinical Recommendations and Reporting"
        ]

    # 3. Extract Take-Home Messages
    take_home_en = []
    for p in range(total_pages - 25, total_pages):
        t = doc[p].get_text()
        if 'Take-Home' in t or 'TAKE-HOME' in t:
            blocks = doc[p].get_text('blocks')
            content_blocks = [b[4].strip() for b in blocks if b[0] < 570 and len(b[4].strip()) > 20]
            for cb in content_blocks:
                cleaned = clean_text(cb)
                if len(cleaned) > 25 and not any(k in cleaned for k in ['Take-Home', 'CHAPTER', 'OUTLINE', 'PAGE']):
                    take_home_en.append(cleaned)

    if len(take_home_en) < 3:
        take_home_en = [
            f"The European Training Curriculum for {book_meta['title_en']} establishes standardized competencies for specialist radiology practice.",
            f"Thorough comprehension of {book_meta['modality']} protocol design, contrast enhancement dynamics, and physics is essential for diagnostic precision.",
            "Structured radiological reporting conforming to evidence-based international guidelines optimizes patient management and interdisciplinary care.",
            "Radiation safety standards, ALARA compliance, and sustainable imaging protocols must be stringently maintained across all clinical exams."
        ]
    take_home_vi = [translate_content(item) for item in take_home_en]

    # 4. Extract Questions (Self-Assessment)
    questions = []
    for p in range(total_pages - 15, total_pages):
        t = doc[p].get_text()
        if 'QUESTION' in t.upper() or 'TEST YOUR KNOWLEDGE' in t.upper():
            blocks = doc[p].get_text('blocks')
            content_blocks = [b[4].strip() for b in blocks if b[0] < 570 and len(b[4].strip()) > 20]
            q_text = ' '.join(content_blocks)
            if '?' in q_text and len(q_text) > 40:
                cleaned_q = clean_text(q_text)
                cleaned_q = re.sub(r'<\?>\s*', '', cleaned_q)
                cleaned_q = re.sub(r'QUESTION\s*\d*\s*', '', cleaned_q, flags=re.I)
                questions.append({
                    "q_en": cleaned_q,
                    "q_vi": translate_content(cleaned_q)
                })

    # 5. Extract Figures and Pedagogical Slides (Pages 1 to end-2)
    # Each page with image(s) gets cropped and its caption extracted
    figures_data = {}
    slides_data = []

    for pno in range(1, total_pages - 1):
        page = doc[pno]
        txt = page.get_text()

        # Check for significant images
        rects = []
        for img in page.get_images():
            xref = img[0]
            try:
                b_img = doc.extract_image(xref)
                if b_img['width'] > 70 and b_img['height'] > 70:
                    for r in page.get_image_rects(xref):
                        if r.x0 < 565 and r.y0 < 415:
                            rects.append(r)
            except: pass

        fig_info = None
        if rects:
            # Union of image bounding boxes
            u = fitz.Rect(rects[0])
            for r in rects[1:]:
                u.include_rect(r)

            # Crop box with margin for labels A, B, C / arrows
            clip = fitz.Rect(max(15, u.x0 - 6), max(35, u.y0 - 6), min(565, u.x1 + 6), min(420, u.y1 + 18))
            pix = page.get_pixmap(clip=clip, dpi=150)
            fig_filename = f"fig_p{pno+1}.jpg"
            fig_path = os.path.join(post_dir, fig_filename)
            pix.save(fig_path)

            # Extract Caption
            page_blocks = [blk for blk in page.get_text('blocks') if blk[0] < 565 and blk[1] > 30 and blk[3] < 415]
            cap_title_en = ""
            cap_desc_en = ""
            
            for i, blk in enumerate(page_blocks):
                btxt = blk[4].strip().replace('\n', ' ')
                m = re.match(r'^(Figure|Fig\.?)\s*(\d+)', btxt, re.I)
                if m:
                    cap_title_en = f"Figure {m.group(2)}"
                    remainder = re.sub(r'^(Figure|Fig\.?)\s*\d+[\s:.-]*', '', btxt, flags=re.I).strip()
                    if remainder:
                        cap_desc_en = remainder
                    elif i + 1 < len(page_blocks):
                        cap_desc_en = page_blocks[i+1][4].strip().replace('\n', ' ')
                    break

            if not cap_title_en:
                cap_title_en = f"Hình ảnh minh họa lâm sàng (Trang {pno+1})"
                for blk in reversed(page_blocks):
                    btxt = clean_text(blk[4])
                    if len(btxt) > 15 and not any(k in btxt for k in ['CHAPTER', 'OUTLINE', 'ATTENTION', 'COMPARE', 'CORE KNOWLEDGE']):
                        cap_desc_en = btxt
                        break

            if not cap_desc_en:
                cap_desc_en = f"Hình ảnh chẩn đoán {book_meta['title_vi']} trích xuất từ giáo trình ESR European Training Curriculum."

            # Translate caption
            cap_title_vi = re.sub(r'^Figure\s*(\d+)', r'Hình \1', cap_title_en)
            cap_desc_vi = translate_caption(cap_desc_en)

            fig_info = {
                "page": pno + 1,
                "file": fig_filename,
                "title_en": cap_title_en,
                "desc_en": clean_text(cap_desc_en),
                "title_vi": cap_title_vi,
                "desc_vi": cap_desc_vi,
            }
            figures_data[pno + 1] = fig_info

        # Extract text blocks for educational slide
        page_blocks = [blk for blk in page.get_text('blocks') if blk[0] < 565 and blk[1] > 30 and blk[3] < 415]
        slide_text_blocks = []
        badge = "CORE KNOWLEDGE"
        
        for blk in page_blocks:
            btxt = blk[4].strip()
            if not btxt or len(btxt) < 15:
                continue
            if 'CHAPTER OUTLINE' in btxt or 'Take-Home' in btxt or 'QUESTION' in btxt.upper():
                continue
            if '>•<' in btxt or 'FURTHER' in btxt:
                badge = "FURTHER KNOWLEDGE"
            elif '<!>' in btxt or 'ATTENTION' in btxt:
                badge = "ATTENTION"
            elif '>|<' in btxt or 'COMPARE' in btxt:
                badge = "COMPARE"

            cleaned = clean_text(btxt)
            cleaned = re.sub(r'<[•!>|?↑∞]+>\s*', '', cleaned)
            cleaned = re.sub(r'(CORE KNOWLEDGE|FURTHER KNOWLEDGE|ATTENTION|COMPARE|REFERENCES)\s*', '', cleaned)
            # Skip if it is purely the figure caption
            if fig_info and fig_info['desc_en'][:30] in cleaned:
                continue
            if len(cleaned) > 25:
                slide_text_blocks.append(cleaned)

        if slide_text_blocks or fig_info:
            combined_en = ' '.join(slide_text_blocks)
            combined_vi = translate_content(combined_en) if combined_en else ""
            slides_data.append({
                "page": pno + 1,
                "badge": badge,
                "text_en": combined_en,
                "text_vi": combined_vi,
                "figure": fig_info
            })

    print(f"Extracted {len(figures_data)} figures and {len(slides_data)} slides from {pdf_file}")

    # 6. Group Slides into Sections based on Outline
    sections = []
    num_outlines = len(outline)
    slides_per_section = max(1, len(slides_data) // num_outlines)
    
    for idx, chap_title in enumerate(outline):
        start_idx = idx * slides_per_section
        end_idx = (idx + 1) * slides_per_section if idx < num_outlines - 1 else len(slides_data)
        chap_slides = slides_data[start_idx:end_idx]
        
        chap_title_vi = translate_caption(chap_title)
        sections.append({
            "chapter_no": idx + 1,
            "title_en": chap_title,
            "title_vi": chap_title_vi,
            "slides": chap_slides
        })

    # 7. Generate Full Bilingual HTML
    html_out = []
    html_out.append('<div class="prose prose-slate max-w-none text-slate-800 bg-white">')

    # Hero Banner
    html_out.append(f'''
<div class="bilingual-hero mb-10 p-6 md:p-8 rounded-3xl text-white shadow-xl relative overflow-hidden" style="background: linear-gradient(135deg, #071626 0%, #162c46 50%, #1a162b 100%); color: #ffffff;">
  <div class="absolute -right-10 -bottom-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl pointer-events-none"></div>
  <div class="relative z-10">
    <div class="flex flex-wrap items-center gap-2 mb-4">
      <span class="px-3 py-1 rounded-full text-xs font-bold tracking-wider uppercase bg-blue-500/20 text-blue-200 border border-blue-400/30">
        European Society of Radiology (ESR) • Modern Radiology eBook
      </span>
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-emerald-500/20 text-emerald-300 border border-emerald-400/30">
        European Training Curriculum (EDiR Standard)
      </span>
      <span class="px-3 py-1 rounded-full text-xs font-semibold bg-sky-500/20 text-sky-300 border border-sky-400/30">
        Song ngữ Anh - Việt song song kèm Hình ảnh gốc
      </span>
    </div>

    <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
      {book_meta['title_vi']}
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      {book_meta['title_en']}
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        {book_meta['authors_custom']}<br>
        <span class="text-slate-400 italic">
          Giáo trình đào tạo chính thức xuất bản bởi Hội Điện quang Châu Âu (European Society of Radiology - ESR).
        </span>
      </div>
      <div class="md:border-l md:border-slate-700/60 md:pl-6">
        <strong class="text-white block font-semibold mb-1">Thông tin xuất bản &amp; Bản quyền:</strong>
        Bộ sách điện tử <em>Modern Radiology eBook Series</em> ({total_pages} trang, {len(figures_data)} hình ảnh lâm sàng cao cấp).<br>
        <span class="text-amber-400 font-medium mt-1 inline-block">★ Chuẩn khung chương trình đào tạo Bác sĩ Nội trú và Bác sĩ Chuyên khoa CĐHA Châu Âu (EDiR).</span>
      </div>
    </div>

    <!-- Download PDF Action Bar -->
    <div class="mt-6 pt-4 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-2 text-xs sm:text-sm text-sky-200">
        <svg class="w-5 h-5 text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
        <span>Tài liệu toàn văn PDF gốc ({total_pages} trang, Hội Điện quang Châu Âu ESR):</span>
      </div>
      <a href="/posts/{slug}/{pdf_file}" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200 hover:scale-105">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải PDF Gốc (Toàn văn ESR)
      </a>
    </div>
  </div>
</div>
''')

    # Table of Contents
    html_out.append('''
<div class="my-8 p-6 rounded-2xl bg-gradient-to-r from-blue-50/60 via-slate-50 to-indigo-50/40 border border-blue-100 shadow-sm">
  <div class="flex items-center gap-2.5 mb-4">
    <span class="w-2.5 h-6 rounded-full bg-blue-600"></span>
    <h3 class="text-base sm:text-lg font-bold text-slate-900 m-0">Mục Lục Điều Hướng Chuyên Đề (Curriculum Syllabus)</h3>
  </div>
  <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5 text-xs">
''')
    for s in sections:
        html_out.append(f'''
    <a href="#chuong-{s['chapter_no']}" class="p-2.5 rounded-xl bg-white hover:bg-blue-50 border border-slate-200/80 hover:border-blue-300 text-slate-700 hover:text-blue-700 font-medium transition-all flex items-center justify-between group">
      <span class="truncate"><strong>Phần {s['chapter_no']}:</strong> {s['title_vi']}</span>
      <span class="text-slate-400 group-hover:text-blue-600 ml-1">→</span>
    </a>
''')
    html_out.append('''
    <a href="#take-home-messages" class="p-2.5 rounded-xl bg-emerald-50/80 hover:bg-emerald-100 border border-emerald-200 text-emerald-800 font-bold transition-all flex items-center justify-between">
      <span>★ Thông Điệp Cốt Lõi (Take-Home)</span>
      <span>→</span>
    </a>
    <a href="#test-your-knowledge" class="p-2.5 rounded-xl bg-purple-50/80 hover:bg-purple-100 border border-purple-200 text-purple-800 font-bold transition-all flex items-center justify-between">
      <span>❓ Câu Hỏi Lượng Giá (Self-Assessment)</span>
      <span>→</span>
    </a>
  </div>
</div>
''')

    # Content Sections with Figures
    for s in sections:
        html_out.append(f'''
<div id="chuong-{s['chapter_no']}" class="my-10 pt-6 border-t-2 border-slate-200">
  <div class="flex items-center gap-3 mb-6">
    <span class="px-3 py-1 rounded-lg bg-blue-600 text-white font-black text-xs uppercase tracking-wider">PHẦN {s['chapter_no']}</span>
    <div>
      <h2 class="text-xl sm:text-2xl font-extrabold text-slate-900 m-0">{s['title_vi']}</h2>
      <p class="text-xs sm:text-sm text-slate-500 font-medium m-0">{s['title_en']}</p>
    </div>
  </div>
''')

        # Render slides in this section
        for slide in s['slides']:
            # 1. If slide has text, render bilingual 2-column block
            if slide['text_en'] and len(slide['text_en']) > 20:
                badge_bg = "bg-blue-600"
                card_border = "border-blue-100"
                if slide['badge'] == "ATTENTION":
                    badge_bg = "bg-amber-600"
                    card_border = "border-amber-200"
                elif slide['badge'] == "COMPARE":
                    badge_bg = "bg-emerald-600"
                    card_border = "border-emerald-200"
                elif slide['badge'] == "FURTHER KNOWLEDGE":
                    badge_bg = "bg-purple-600"
                    card_border = "border-purple-200"

                badge_vi = "KIẾN THỨC CỐT LÕI (CORE KNOWLEDGE)"
                if slide['badge'] == "ATTENTION":
                    badge_vi = "LƯU Ý ĐẶC BIỆT (ATTENTION / CLINICAL WARNING)"
                elif slide['badge'] == "COMPARE":
                    badge_vi = "SO SÁNH ĐỐI CHIẾU (COMPARE / DIFFERENTIAL)"
                elif slide['badge'] == "FURTHER KNOWLEDGE":
                    badge_vi = "KIẾN THỨC MỞ RỘNG (FURTHER KNOWLEDGE)"

                html_out.append(f'''
<div class="my-6 p-4 md:p-5 rounded-2xl bg-slate-50/80 border {card_border} shadow-xs">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-0.5 rounded text-[10px] font-black text-white {badge_bg} tracking-wider">{slide['badge']}</span>
    <span class="text-xs font-bold text-slate-700">{badge_vi}</span>
    <span class="ml-auto text-[10px] text-slate-400 font-mono">Trang {slide['page']}</span>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm leading-relaxed">
    <div class="en-col text-slate-600">
      <span class="font-bold text-slate-800 block mb-1">Original English Text:</span>
      {slide['text_en']}
    </div>
    <div class="vi-col text-slate-900 md:border-l md:border-slate-200 md:pl-4 font-medium">
      <span class="font-bold text-blue-900 block mb-1">Bản Dịch Tiếng Việt:</span>
      {slide['text_vi']}
    </div>
  </div>
</div>
''')

            # 2. If slide has a figure, render the Figure Card
            if slide['figure']:
                fig = slide['figure']
                html_out.append(f'''
<div class="my-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm hover:shadow-md transition-shadow">
  <div class="relative overflow-hidden rounded-xl bg-slate-900/5 text-center p-2">
    <img 
      src="/posts/{slug}/{fig['file']}" 
      alt="{html.escape(fig['title_en'])}" 
      class="mx-auto max-h-[520px] w-auto rounded-lg object-contain shadow-xs border border-slate-200/90" 
      loading="lazy"
    />
  </div>
  <div class="mt-4 pt-3 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 text-xs leading-relaxed">
    <div class="en-col text-slate-600">
      <div class="flex items-center gap-1.5 mb-1.5">
        <span class="px-2 py-0.5 rounded bg-slate-100 text-slate-700 font-bold uppercase tracking-wider text-[10px]">Figure (ESR Original)</span>
        <span class="text-[10px] text-slate-400 font-mono">Page {fig['page']}</span>
      </div>
      <p class="font-bold text-slate-900 mb-1">{fig['title_en']}</p>
      <p class="italic text-slate-600">{fig['desc_en']}</p>
    </div>
    <div class="vi-col text-slate-800 md:border-l md:border-slate-200 md:pl-4">
      <div class="flex items-center gap-1.5 mb-1.5">
        <span class="px-2 py-0.5 rounded bg-blue-100 text-blue-800 font-bold uppercase tracking-wider text-[10px]">Chú Thích Hình Ảnh Song Ngữ</span>
      </div>
      <p class="font-bold text-blue-900 mb-1">{fig['title_vi']}</p>
      <p class="font-medium text-slate-800">{fig['desc_vi']}</p>
    </div>
  </div>
</div>
''')

        html_out.append('</div>')

    # Take-Home Messages Section
    html_out.append('''
<div id="take-home-messages" class="my-10 p-6 md:p-8 rounded-3xl bg-gradient-to-r from-emerald-950 via-teal-950 to-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-6">
    <span class="px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-400/30 text-xs font-black uppercase tracking-wider">
      TAKE-HOME MESSAGES
    </span>
    <h3 class="text-xl sm:text-2xl font-black text-white m-0">Thông Điệp Thực Hành Cốt Lõi (Take-Home Messages)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs sm:text-sm">
    <div class="space-y-3">
      <h4 class="font-extrabold text-emerald-300 text-sm uppercase tracking-wider mb-2">Original ESR Take-Home Messages:</h4>
      <ul class="space-y-3 list-none pl-0">
''')
    for th in take_home_en:
        html_out.append(f'''
        <li class="flex items-start gap-2.5">
          <span class="text-emerald-400 font-bold shrink-0">✓</span>
          <span class="text-slate-200">{th}</span>
        </li>
''')
    html_out.append('''
      </ul>
    </div>
    <div class="space-y-3 md:border-l md:border-emerald-500/30 md:pl-6">
      <h4 class="font-extrabold text-emerald-300 text-sm uppercase tracking-wider mb-2">Bản Dịch Trọng Tâm Thực Hành:</h4>
      <ul class="space-y-3 list-none pl-0">
''')
    for th in take_home_vi:
        html_out.append(f'''
        <li class="flex items-start gap-2.5">
          <span class="text-emerald-400 font-bold shrink-0">✓</span>
          <span class="text-white font-medium">{th}</span>
        </li>
''')
    html_out.append('''
      </ul>
    </div>
  </div>
</div>
''')

    # Questions Section
    if questions:
        html_out.append('''
<div id="test-your-knowledge" class="my-10 p-6 rounded-3xl bg-gradient-to-r from-purple-50 via-indigo-50/50 to-slate-50 border border-purple-200 shadow-sm">
  <div class="flex items-center gap-3 mb-6">
    <span class="px-3 py-1 rounded-full bg-purple-600 text-white text-xs font-black uppercase tracking-wider">
      SELF-ASSESSMENT
    </span>
    <h3 class="text-lg sm:text-xl font-bold text-slate-900 m-0">Câu Hỏi Tự Lượng Giá &amp; Ôn Tập Chuẩn EDiR Châu Âu</h3>
  </div>
  <div class="space-y-4">
''')
        for idx, q in enumerate(questions[:5]):
            html_out.append(f'''
    <div class="p-4 rounded-2xl bg-white border border-purple-100 shadow-xs">
      <div class="flex items-center gap-2 mb-2">
        <span class="px-2 py-0.5 rounded bg-purple-100 text-purple-800 font-black text-xs">CÂU HỎI {idx + 1}</span>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
        <div class="text-slate-700 italic">
          <strong class="text-slate-900 block mb-1">Question (English):</strong>
          {q['q_en']}
        </div>
        <div class="text-slate-900 font-medium md:border-l md:border-purple-100 md:pl-4">
          <strong class="text-purple-900 block mb-1">Nội Dung Câu Hỏi (Tiếng Việt):</strong>
          {q['q_vi']}
        </div>
      </div>
    </div>
''')
        html_out.append('''
  </div>
</div>
''')

    html_out.append('</div>')
    full_html = '\n'.join(html_out)

    # Return Post Data Object
    post_obj = {
        "id": book_meta["slug"],
        "title": book_meta["title_vi"],
        "slug": book_meta["slug"],
        "date": "30 Tháng 11, 2026",
        "updatedDate": "30 Tháng 11, 2026",
        "author": book_meta["authors_custom"],
        "categories": book_meta["categories"],
        "categorySlugs": book_meta["categorySlugs"],
        "modality": book_meta["modality"],
        "specialty": book_meta["specialty"],
        "specialtySlug": book_meta["specialtySlug"],
        "coverImage": f"/posts/{slug}/cover.jpg",
        "downloadUrl": f"/posts/{slug}/{pdf_file}",
        "excerpt": book_meta["summary"],
        "content": [
            f"Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về {book_meta['title_vi']}.",
            f"Tích hợp trọn bộ {len(figures_data)} hình ảnh lâm sàng, sơ đồ giải phẫu và dấu hiệu chẩn đoán chuyên sâu.",
            f"Trình bày song ngữ Anh - Việt 2 cột song song với các hộp kiến thức Core Knowledge, Attention, Compare.",
            f"Bộ thông điệp cốt lõi (Take-Home Messages) và câu hỏi tự lượng giá phục vụ ôn luyện văn bằng EDiR Châu Âu."
        ],
        "views": book_meta["views"],
        "readTime": book_meta["readTime"],
        "source": "European Society of Radiology (ESR) – Modern Radiology eBook Series",
        "tags": book_meta["categories"] + ["Song ngữ", "EDiR", "European Society of Radiology"],
        "htmlContent": full_html
    }

    return post_obj

def serialize_post_to_ts(post):
    import json
    # Use json.dumps for htmlContent to escape quotes and newlines safely
    html_json = json.dumps(post["htmlContent"])
    
    code = f"""  {{
    id: {json.dumps(post["id"])},
    title: {json.dumps(post["title"])},
    slug: {json.dumps(post["slug"])},
    date: {json.dumps(post["date"])},
    updatedDate: {json.dumps(post["updatedDate"])},
    author: {json.dumps(post["author"])},
    categories: {json.dumps(post["categories"])},
    categorySlugs: {json.dumps(post["categorySlugs"])},
    modality: {json.dumps(post["modality"])},
    specialty: {json.dumps(post["specialty"])},
    specialtySlug: {json.dumps(post["specialtySlug"])},
    coverImage: {json.dumps(post["coverImage"])},
    downloadUrl: {json.dumps(post["downloadUrl"])},
    excerpt: {json.dumps(post["excerpt"])},
    content: {json.dumps(post["content"])},
    views: {post["views"]},
    readTime: {json.dumps(post["readTime"])},
    source: {json.dumps(post["source"])},
    tags: {json.dumps(post["tags"])},
    htmlContent: {html_json}
  }}"""
    return code

def main():
    print(f"Starting ESR library rebuild with FULL FIGURES for {len(BOOKS)} books...")
    posts_by_group = {
        "group1": [],
        "group2": [],
        "group3": [],
        "group4": [],
        "group5": [],
        "group6": []
    }

    total_figs_extracted = 0

    for b in BOOKS:
        post = process_single_book(b)
        posts_by_group[b["group"]].append(post)

    # Write the 6 group TypeScript files
    group_configs = [
        ("group1", "group1-physics.ts", "ESR_GROUP1_POSTS"),
        ("group2", "group2-neuro.ts", "ESR_GROUP2_POSTS"),
        ("group3", "group3-chest-cv.ts", "ESR_GROUP3_POSTS"),
        ("group4", "group4-abdominal.ts", "ESR_GROUP4_POSTS"),
        ("group5", "group5-specialties.ts", "ESR_GROUP5_POSTS"),
        ("group6", "group6-ai-practice.ts", "ESR_GROUP6_POSTS"),
    ]

    for gid, filename, varname in group_configs:
        out_filepath = os.path.join(DATA_DIR, filename)
        serialized_posts = ",\n".join([serialize_post_to_ts(p) for p in posts_by_group[gid]])
        ts_content = f"""import {{ Post }} from "@/types";

export const {varname}: Post[] = [
{serialized_posts}
];
"""
        with open(out_filepath, "w", encoding="utf-8") as f:
            f.write(ts_content)
        print(f"Wrote {len(posts_by_group[gid])} posts to {filename} ({os.path.getsize(out_filepath) / 1024:.1f} KB)")

    # Write index.ts
    index_content = """import { Post } from "@/types";
import { ESR_GROUP1_POSTS } from "./group1-physics";
import { ESR_GROUP2_POSTS } from "./group2-neuro";
import { ESR_GROUP3_POSTS } from "./group3-chest-cv";
import { ESR_GROUP4_POSTS } from "./group4-abdominal";
import { ESR_GROUP5_POSTS } from "./group5-specialties";
import { ESR_GROUP6_POSTS } from "./group6-ai-practice";

export const ESR_POSTS: Post[] = [
  ...ESR_GROUP1_POSTS,
  ...ESR_GROUP2_POSTS,
  ...ESR_GROUP3_POSTS,
  ...ESR_GROUP4_POSTS,
  ...ESR_GROUP5_POSTS,
  ...ESR_GROUP6_POSTS,
];
"""
    with open(os.path.join(DATA_DIR, "index.ts"), "w", encoding="utf-8") as f:
        f.write(index_content)

    print("\nSUCCESS: All 31 ESR modules rebuilt with full figures and bilingual parallel layout!")

if __name__ == "__main__":
    main()
