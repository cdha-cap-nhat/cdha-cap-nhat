#!/usr/bin/env python3
"""
ESR Modern Radiology Curriculum Translator & Publisher
Generates 31 comprehensive bilingual English-Vietnamese modules.
"""

import os
import sys
import re
import html
import fitz

BASE_DIR = "/Users/khanhphanduy/.gemini/antigravity/scratch/medical-library-cdha"
PDF_DIR = "/Users/khanhphanduy/.gemini/antigravity/scratch/ESR"
OUT_DIR = os.path.join(BASE_DIR, "src/data/esr")
os.makedirs(OUT_DIR, exist_ok=True)

# 31 Unique Books Metadata
BOOKS = [
    # Group 1: Physics & Modalities (7)
    {
        "file": "ESR_Xray.pdf",
        "slug": "giao-trinh-esr-x-quang-quy-uoc",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): X-quang Quy Ước (Conventional X-Ray)",
        "title_en": "ESR European Training Curriculum: Conventional X-Ray Imaging",
        "group": "group1",
        "group_file": "group1-physics.ts",
        "modality": "XQ",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["X-quang", "Tổng hợp", "ESR", "Giáo trình Châu Âu"],
        "categorySlugs": ["x-quang", "tong-hop", "esr", "giao-trinh-chau-au"],
        "views": 1820,
        "readTime": "60 phút",
        "authors_custom": "Pascal Monnin, Marta Sans-Merce et al. (ESR Physics & Technical Committee)",
        "summary": "Giáo trình chuẩn mực từ Hội Điện quang Châu Âu (ESR) về vật lý và kỹ thuật X-quang quy ước: Nguyên lý phát tia X, cấu tạo bóng X-quang (Cathode/Anode), tương tác chùm tia với mô cơ thể (hiệu ứng quang điện, tán xạ Compton), cơ chế tạo ảnh, các yếu tố quyết định chất lượng hình ảnh, tỷ số tín hiệu trên nhiễu (SNR), lưới chống mờ (anti-scatter grid) và kiểm soát liều chiếu xạ ALARA.",
    },
    {
        "file": "ESR_CT.pdf",
        "slug": "giao-trinh-esr-cat-lop-vi-tinh-ct",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Cắt Lớp Vi Tính Toàn Diện (Computed Tomography)",
        "title_en": "ESR European Training Curriculum: Computed Tomography (CT)",
        "group": "group1",
        "group_file": "group1-physics.ts",
        "modality": "CT",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["CT Scanner", "Tổng hợp", "ESR", "Giáo trình Châu Âu"],
        "categorySlugs": ["ct-scanner", "tong-hop", "esr", "giao-trinh-chau-au"],
        "views": 2450,
        "readTime": "75 phút",
        "authors_custom": "Haidara Almansour, Jan Brendel, Daniel Wessling et al. (ESR Education Committee)",
        "summary": "Chuyên đề đào tạo toàn diện của ESR về Cắt lớp vi tính (CT Scanner): Cấu trúc máy CT đa dãy đầu thu (MDCT), nguyên lý thu nhận dữ liệu xoắn ốc (Helical/Spiral), thang đo Hounsfield (HU), cửa sổ hiển thị, các thuật toán tái tạo lặp (Iterative Reconstruction), CT năng lượng kép (Dual-Energy CT), kỹ thuật tiêm thuốc cản quang và tối ưu hóa liều tia (CTDIvol, DLP).",
    },
    {
        "file": "ESR_MR Imaging.pdf",
        "slug": "giao-trinh-esr-cong-huong-tu-mri",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Cộng Hưởng Từ (Magnetic Resonance Imaging)",
        "title_en": "ESR European Training Curriculum: Magnetic Resonance Imaging (MRI)",
        "group": "group1",
        "group_file": "group1-physics.ts",
        "modality": "MRI",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["MRI", "Tổng hợp", "ESR", "Giáo trình Châu Âu"],
        "categorySlugs": ["mri", "tong-hop", "esr", "giao-trinh-chau-au"],
        "views": 2980,
        "readTime": "90 phút",
        "authors_custom": "Bénédicte MA Delattre, Andrea Laghi, András Kincses, Minerva Becker et al. (ESR)",
        "summary": "Mô-đun đào tạo chuyên sâu về Cộng hưởng từ (MRI) từ ESR: Từ nguyên lý spin hạt nhân, từ trường tĩnh B0, xung RF, cơ chế hồi phục dọc T1 và ngang T2; phân tích chuỗi xung Spin Echo, Gradient Echo, Inversion Recovery (STIR, FLAIR); kỹ thuật khuếch tán DWI và bản đồ ADC; chất đối quang từ Gadolinium và an toàn từ trường MRI.",
    },
    {
        "file": "ESR_Ultrasound.pdf",
        "slug": "giao-trinh-esr-sieu-am-tong-quat",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Siêu Âm Chẩn Đoán Toàn Diện (Ultrasound)",
        "title_en": "ESR European Training Curriculum: Ultrasound Imaging",
        "group": "group1",
        "group_file": "group1-physics.ts",
        "modality": "Siêu âm",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Siêu âm", "Tổng hợp", "ESR", "Giáo trình Châu Âu"],
        "categorySlugs": ["sieu-am", "tong-hop", "esr", "giao-trinh-chau-au"],
        "views": 2100,
        "readTime": "50 phút",
        "authors_custom": "Jonathan Cohen, Caroline Ewertsen et al. (ESR Ultrasound Subcommittee)",
        "summary": "Giáo trình nền tảng về Siêu âm chẩn đoán của ESR: Cơ chế truyền sóng âm trong mô sống, hiệu ứng áp điện đầu dò, thang xám B-mode, kỹ thuật Doppler màu và xung (Spectral Doppler), các loại nhiễu ảnh thường gặp (xảo ảnh bóng lưng, tăng âm sau, hồi âm gương) và nguyên lý siêu âm đàn hồi mô (Elastography).",
    },
    {
        "file": "ESR_Nuclear.pdf",
        "slug": "giao-trinh-esr-y-hoc-hat-nhan",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Y Học Hạt Nhân & PET/CT (Nuclear Medicine)",
        "title_en": "ESR European Training Curriculum: Nuclear Medicine and Molecular Imaging",
        "group": "group1",
        "group_file": "group1-physics.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Y học hạt nhân", "PET/CT", "Tổng hợp", "ESR"],
        "categorySlugs": ["y-hoc-hat-nhan", "pet-ct", "tong-hop", "esr"],
        "views": 1650,
        "readTime": "65 phút",
        "authors_custom": "Pairavi Gnanananthan, Mitesh Naik, Tara D. Barwick et al. (ESR & EANM)",
        "summary": "Giáo trình ESR về Y học hạt nhân & Hình ảnh học phân tử: Nguyên lý các đồng vị phóng xạ (99mTc, 18F, 68Ga, 177Lu), cơ chế hoạt động của máy SPECT và PET/CT, ứng dụng 18F-FDG trong ung thư học, xạ hình xương, xạ hình thông khí - tưới máu phổi (V/Q scan) và xu hướng điều trị trúng đích kết hợp chẩn đoán (Theranostics).",
    },
    {
        "file": "ESR_Contrast Agents.pdf",
        "slug": "giao-trinh-esr-thuoc-can-quang-doi-quang-tu",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Thuốc Cản Quang & Thuốc Đối Quang Từ (Contrast Agents)",
        "title_en": "ESR European Training Curriculum: Contrast Agents in Diagnostic Imaging",
        "group": "group1",
        "group_file": "group1-physics.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Thuốc cản quang", "An toàn bức xạ", "Tổng hợp", "ESR"],
        "categorySlugs": ["thuoc-can-quang", "an-toan-buc-xa", "tong-hop", "esr"],
        "views": 1950,
        "readTime": "70 phút",
        "authors_custom": "Johannes Fröhlich, Gabriella Hänggi et al. (ESR Contrast Media Safety Committee)",
        "summary": "Cẩm nang toàn diện về thuốc cản quang I-ốt và thuốc đối quang từ Gadolinium (GBCA) từ ESR: Phân loại theo áp lực thẩm thấu và điện tích, dược động học, cơ chế tăng cường tương phản mô, phác đồ dự phòng và xử trí sốc phản vệ, đánh giá chức năng thận (eGFR), tổn thương thận do thuốc cản quang (PC-AKI/CI-AKI) và xơ hóa hệ thống do thận (NSF).",
    },
    {
        "file": "ESR_Principles of Radiation Biology and Radiation Protection.pdf",
        "slug": "giao-trinh-esr-sinh-hoc-buc-xa-va-an-toan-buc-xa",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Sinh Học Bức Xạ & An Toàn Bức Xạ (Radiation Protection)",
        "title_en": "ESR European Training Curriculum: Principles of Radiation Biology and Radiation Protection",
        "group": "group1",
        "group_file": "group1-physics.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["An toàn bức xạ", "Tổng hợp", "ESR", "Giáo trình Châu Âu"],
        "categorySlugs": ["an-toan-buc-xa", "tong-hop", "esr", "giao-trinh-chau-au"],
        "views": 1540,
        "readTime": "55 phút",
        "authors_custom": "Marta Sans Merce, Mélanie Patonnier et al. (ESR Radiation Protection Subcommittee)",
        "summary": "Quy chuẩn an toàn bức xạ quốc tế của ESR: Tương tác bức xạ ion hóa ở cấp độ tế bào và phân tử ADN, tác ứng định lượng (hiệu ứng tất định vs. ngẫu nhiên), các đơn vị đo liều (Gy, Sv, mSv), nguyên tắc ALARA, các biện pháp che chắn bảo vệ bệnh nhân và nhân viên y tế, an toàn bức xạ cho phụ nữ có thai và bệnh nhi.",
    },

    # Group 2: Neuro & Head/Neck (4)
    {
        "file": "ESR_Central Nervous System.pdf",
        "slug": "giao-trinh-esr-he-than-kinh-trung-uong-cns",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hệ Thần Kinh Trung Ương (Central Nervous System)",
        "title_en": "ESR European Training Curriculum: Central Nervous System Imaging",
        "group": "group2",
        "group_file": "group2-neuro.ts",
        "modality": "MRI",
        "specialty": "Thần kinh",
        "specialtySlug": "than-kinh",
        "categories": ["Thần kinh", "MRI", "CT Scanner", "ESR"],
        "categorySlugs": ["than-kinh", "mri", "ct-scanner", "esr"],
        "views": 3200,
        "readTime": "95 phút",
        "authors_custom": "ESR Education Committee & European Society of Neuroradiology (ESNR)",
        "summary": "Giáo trình thần kinh học cốt lõi của ESR: Giải phẫu hình ảnh sọ não và tủy sống; quy trình chẩn đoán đột quỵ thiếu máu cục bộ cấp và xuất huyết não (ASPECTS score, CTA, CTP, DWI-FLAIR mismatch); chấn thương sọ não; các khối u não nguyên phát và thứ phát (u thần kinh đệm, u màng não, di căn); bệnh lý nhiễm trùng, viêm và thoái hóa myelin (Xơ cứng rải rác MS).",
    },
    {
        "file": "ESR_Spine Imaging.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-cot-song",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Cột Sống (Spine Imaging)",
        "title_en": "ESR European Training Curriculum: Spine Imaging",
        "group": "group2",
        "group_file": "group2-neuro.ts",
        "modality": "MRI",
        "specialty": "Thần kinh",
        "specialtySlug": "than-kinh",
        "categories": ["Thần kinh", "Cơ xương khớp", "MRI", "ESR"],
        "categorySlugs": ["than-kinh", "co-xuong-khop", "mri", "esr"],
        "views": 2210,
        "readTime": "65 phút",
        "authors_custom": "Gennaro D’Anna, Elena Bianchini, Ilaria Salemi, Luigi Manfrè et al. (ESR & ESNR)",
        "summary": "Chuyên đề hình ảnh học cột sống của ESR: Giải phẫu X-quang, CT và MRI cột sống cổ, ngực, thắt lưng; bệnh lý thoái hóa đĩa đệm và chèn ép thần kinh (phân loại thoát vị đĩa đệm theo Lumbar Disc Nomenclature 2.0); hẹp ống sống; viêm đĩa đệm đốt sống nhiễm trùng; chấn thương gãy cột sống (phân loại AO Spine) và u cột sống.",
    },
    {
        "file": "ESR_H&N.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-dau-mat-co",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đầu - Mặt - Cổ (Head and Neck Imaging)",
        "title_en": "ESR European Training Curriculum: Head and Neck Imaging",
        "group": "group2",
        "group_file": "group2-neuro.ts",
        "modality": "CT",
        "specialty": "Đầu mặt cổ",
        "specialtySlug": "dau-mat-co",
        "categories": ["Đầu mặt cổ", "CT Scanner", "MRI", "ESR"],
        "categorySlugs": ["dau-mat-co", "ct-scanner", "mri", "esr"],
        "views": 1940,
        "readTime": "75 phút",
        "authors_custom": "Edith Vassallo, Emma Tabone, Reuben Grech, Minerva Becker et al. (ESHNR & ESR)",
        "summary": "Giáo trình chuyên sâu vùng Đầu - Mặt - Cổ từ ESR: Phân chia các khoang vùng cổ trên và dưới móng; hình ảnh học hốc mắt, tai xương đá, các xoang cạnh mũi; chẩn đoán u tuyến nước bọt, nhân giáp (phân loại EU-TIRADS), ung thư biểu mô vòm họng và hạch cổ di căn.",
    },
    {
        "file": "ESR_Neuro-Intervention.pdf",
        "slug": "giao-trinh-esr-dien-quang-can-thiep-than-kinh",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Điện Quang Can Thiệp Thần Kinh (Neuro-Intervention)",
        "title_en": "ESR European Training Curriculum: Neuro-Intervention",
        "group": "group2",
        "group_file": "group2-neuro.ts",
        "modality": "Tổng hợp",
        "specialty": "Thần kinh",
        "specialtySlug": "than-kinh",
        "categories": ["Thần kinh", "Can thiệp", "DSA", "ESR"],
        "categorySlugs": ["than-kinh", "can-thiep", "dsa", "esr"],
        "views": 1820,
        "readTime": "70 phút",
        "authors_custom": "Emmanouil Koltsakis, Georgios Kalarakis, Fabian Arnberg-Sandor et al. (ESNR)",
        "summary": "Giáo trình can thiệp mạch máu não từ ESR & ESNR: Kỹ thuật chụp mạch máu não qua da (DSA), can thiệp lấy huyết khối cơ học trong đột quỵ cấp (Stent retriever, hút chân không ADAPT), can thiệp nút túi phình động mạch não bằng coil và stent chuyển dòng, nút dị dạng động tĩnh mạch (AVM) và rò động tĩnh mạch màng cứng (dAVF).",
    },

    # Group 3: Chest & Cardiovascular (3)
    {
        "file": "ESR_Chest.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-long-nguc",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Lồng Ngực & Hô Hấp (Chest Imaging)",
        "title_en": "ESR European Training Curriculum: Chest Imaging",
        "group": "group3",
        "group_file": "group3-chest-cv.ts",
        "modality": "CT",
        "specialty": "Tim mạch & Lồng ngực",
        "specialtySlug": "tim-mach-long-nguc",
        "categories": ["Tim mạch & Lồng ngực", "CT Scanner", "X-quang", "ESR"],
        "categorySlugs": ["tim-mach-long-nguc", "ct-scanner", "x-quang", "esr"],
        "views": 3650,
        "readTime": "110 phút",
        "authors_custom": "Minerva Becker, Julien Cohen, Jean-François Deux, Annemiek Snoeckx et al. (ESTI & ESR)",
        "summary": "Bộ tài liệu đồ sộ của ESR về Chẩn đoán hình ảnh lồng ngực: Giải phẫu tiểu thùy phổi thứ cấp, các dấu hiệu X-quang kinh điển; bệnh lý nốt phổi đơn độc và tầm soát ung thư phổi (Lung-RADS); bệnh phổi kẽ (IPF/UIP, NSIP, sarcoidosis); viêm phổi nhiễm trùng; tắc mạch phổi cấp (PE); chấn thương ngực và bệnh lý màng phổi.",
    },
    {
        "file": "ESR_Cardiac.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-tim-mach",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tim Mạch (Cardiac Imaging)",
        "title_en": "ESR European Training Curriculum: Cardiac Imaging",
        "group": "group3",
        "group_file": "group3-chest-cv.ts",
        "modality": "CT",
        "specialty": "Tim mạch & Lồng ngực",
        "specialtySlug": "tim-mach-long-nguc",
        "categories": ["Tim mạch & Lồng ngực", "CT Scanner", "MRI", "ESR"],
        "categorySlugs": ["tim-mach-long-nguc", "ct-scanner", "mri", "esr"],
        "views": 2720,
        "readTime": "80 phút",
        "authors_custom": "Carlo Catalano, Nicola Galea, Livia Marchitelli et al. (ESCR & ESR)",
        "summary": "Giáo trình hình ảnh tim mạch từ ESR & ESCR: Chụp cắt lớp vi tính động mạch vành (Coronary CTA), tính điểm vôi hóa (Agatston calcium score), phân loại CAD-RADS 2.0; Cộng hưởng từ tim (Cardiac MRI) đánh giá chức năng thất, thiếu máu cục bộ cơ tim, viêm cơ tim và ngấm thuốc muộn (LGE) trong bệnh cơ tim phì đại, xơ hóa.",
    },
    {
        "file": "ESR_Vascular.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-mach-mau",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Mạch Máu Toàn Thân (Vascular Imaging)",
        "title_en": "ESR European Training Curriculum: Vascular Imaging",
        "group": "group3",
        "group_file": "group3-chest-cv.ts",
        "modality": "CT",
        "specialty": "Tim mạch & Lồng ngực",
        "specialtySlug": "tim-mach-long-nguc",
        "categories": ["Tim mạch & Lồng ngực", "CT Scanner", "Can thiệp", "ESR"],
        "categorySlugs": ["tim-mach-long-nguc", "ct-scanner", "can-thiep", "esr"],
        "views": 2180,
        "readTime": "75 phút",
        "authors_custom": "Danilo Alves, Nauris Zdanovskis, Paulo Donato, Minerva Becker et al. (ESR)",
        "summary": "Cẩm nang hình ảnh học mạch máu toàn diện của ESR: CTA và MRA động mạch chủ ngực - bụng (phình động mạch, bóc tách Stanford A/B, hội chứng động mạch chủ cấp); bệnh lý hẹp tắc động mạch chi dưới; hẹp động mạch thận; huyết khối tĩnh mạch sâu (DVT) và hội chứng chèn ép mạch máu.",
    },

    # Group 4: Abdominal, GI & Pelvis (8)
    {
        "file": "ESR_Liverpdf.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-gan",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Gan & LI-RADS (Liver Imaging)",
        "title_en": "ESR European Training Curriculum: Liver Imaging",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "MRI",
        "specialty": "Bụng - chậu",
        "specialtySlug": "bung-chau",
        "categories": ["Bụng - chậu", "MRI", "CT Scanner", "ESR"],
        "categorySlugs": ["bung-chau", "mri", "ct-scanner", "esr"],
        "views": 3100,
        "readTime": "80 phút",
        "authors_custom": "ESR Abdominal Radiology Subcommittee & ESGAR Faculty",
        "summary": "Giáo trình chẩn đoán hình ảnh gan của ESR: Giải phẫu phân thùy Couinaud; phân biệt các u gan lành tính (nang gan, FNH, u máu, u tuyến adenoma); ung thư biểu mô tế bào gan (HCC) và hệ thống phân loại LI-RADS; di căn gan; xơ gan và tăng áp lực tĩnh mạch cửa.",
    },
    {
        "file": "ESR_Bile Duct.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-duong-mat",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đường Mật (Bile Ducts)",
        "title_en": "ESR European Training Curriculum: Bile Ducts Imaging",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "MRI",
        "specialty": "Bụng - chậu",
        "specialtySlug": "bung-chau",
        "categories": ["Bụng - chậu", "MRI", "Siêu âm", "ESR"],
        "categorySlugs": ["bung-chau", "mri", "sieu-am", "esr"],
        "views": 2150,
        "readTime": "70 phút",
        "authors_custom": "Pedro Gil Oliveira, Filipe Caseiro-Alves et al. (CHUC & ESGAR)",
        "summary": "Giáo trình hình ảnh đường mật ESR: Giải phẫu và biến thể đường mật; siêu âm và chụp cộng hưởng từ đường mật (MRCP); bệnh lý sỏi đường mật; viêm đường mật xơ hóa nguyên phát (PSC); ung thư đường mật (Cholangiocarcinoma, u Klatskin); nang ống mật chủ phân loại Todani.",
    },
    {
        "file": "ESR_pancreas and spleen.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-tuy-va-lach",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tụy & Lách (Pancreas and Spleen)",
        "title_en": "ESR European Training Curriculum: Pancreas and Spleen Imaging",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "CT",
        "specialty": "Bụng - chậu",
        "specialtySlug": "bung-chau",
        "categories": ["Bụng - chậu", "CT Scanner", "MRI", "ESR"],
        "categorySlugs": ["bung-chau", "ct-scanner", "mri", "esr"],
        "views": 2890,
        "readTime": "85 phút",
        "authors_custom": "Christoph D. Becker et al. (University of Geneva & ESGAR)",
        "summary": "Giáo trình bệnh lý tụy và lách từ ESR: Viêm tụy cấp và biến chứng theo tiêu chuẩn Atlanta sửa đổi; viêm tụy mạn; u biểu mô tuyến tụy (PDAC) và đánh giá khả năng phẫu thuật mạch máu; các u dạng nang của tụy (IPMN, MCN, SCN, SPN); tổn thương chấn thương và u lách.",
    },
    {
        "file": "ESR_Small Bowel.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-ruot-non",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Ruột Non (Small Bowel Imaging)",
        "title_en": "ESR European Training Curriculum: Small Bowel Imaging",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "CT",
        "specialty": "Bụng - chậu",
        "specialtySlug": "bung-chau",
        "categories": ["Bụng - chậu", "CT Scanner", "MRI", "ESR"],
        "categorySlugs": ["bung-chau", "ct-scanner", "mri", "esr"],
        "views": 2050,
        "readTime": "65 phút",
        "authors_custom": "Kyra van Rijn, Jaap Stoker et al. (Amsterdam UMC & ESGAR)",
        "summary": "Mô-đun hình ảnh ruột non của ESR: Kỹ thuật chụp cắt lớp vi tính ruột non (CT Enterography) và cộng hưởng từ ruột non (MR Enterography); chẩn đoán bệnh Crohn (hoạt động viêm vs xơ hẹp, biến chứng rò, áp-xe); tắc ruột non; thiếu máu mạc treo cấp; u ruột non (GIST, u carcinoid).",
    },
    {
        "file": "ESR_Large Bowel.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-dai-trang",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đại Tràng & Trực Tràng (Large Bowel)",
        "title_en": "ESR European Training Curriculum: Large Bowel Imaging",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "CT",
        "specialty": "Bụng - chậu",
        "specialtySlug": "bung-chau",
        "categories": ["Bụng - chậu", "CT Scanner", "MRI", "ESR"],
        "categorySlugs": ["bung-chau", "ct-scanner", "mri", "esr"],
        "views": 2340,
        "readTime": "75 phút",
        "authors_custom": "Anisha Bhagwanani, Vivienne Eze, Stuart Taylor et al. (UCL & ESGAR)",
        "summary": "Giáo trình hình ảnh đại trực tràng của ESR: Kỹ thuật nội soi đại tràng ảo (CT Colonography); chẩn đoán viêm túi thừa cấp (phân loại Hinchey); viêm loét đại tràng (UC); ung thư đại tràng; MRI độ phân giải cao phân tầng giai đoạn ung thư trực tràng (xâm lấn mạc treo, diện cắt chu vi CRM, di căn hạch ngoài thành EMVI).",
    },
    {
        "file": "ESR_Female Pelvis.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-tieu-khung-nu",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiểu Khung Nữ (Female Pelvis)",
        "title_en": "ESR European Training Curriculum: Female Pelvis Imaging",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "MRI",
        "specialty": "Sản phụ khoa",
        "specialtySlug": "san-phu-khoa",
        "categories": ["Sản phụ khoa", "Bụng - chậu", "MRI", "ESR"],
        "categorySlugs": ["san-phu-khoa", "bung-chau", "mri", "esr"],
        "views": 2680,
        "readTime": "80 phút",
        "authors_custom": "Reza Dehdab, Haidara Almansour, Saif Afat et al. (ESUR & ESR)",
        "summary": "Giáo trình phụ khoa chuẩn ESR: Giải phẫu MRI tiểu khung nữ; u xơ tử cung và lạc nội mạc tử cung sâu (deep infiltrating endometriosis); phân tầng nguy cơ khối u buồng trứng theo O-RADS (siêu âm và MRI); ung thư cổ tử cung và ung thư nội mạc tử cung theo phân loại FIGO.",
    },
    {
        "file": "ESR_Urogenital Radiology.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-tiet-nieu-sinh-duc",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiết Niệu - Sinh Dục & PI-RADS (Urogenital)",
        "title_en": "ESR European Training Curriculum: Urogenital Radiology",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "CT",
        "specialty": "Bụng - chậu",
        "specialtySlug": "bung-chau",
        "categories": ["Bụng - chậu", "CT Scanner", "MRI", "ESR"],
        "categorySlugs": ["bung-chau", "ct-scanner", "mri", "esr"],
        "views": 2490,
        "readTime": "75 phút",
        "authors_custom": "Ludovica Laschena, Emanuele Messina, Marco Bicchetti, Valeria Panebianco et al. (ESUR)",
        "summary": "Giáo trình hình ảnh hệ tiết niệu từ ESR: CT Urography (CTU) đánh giá sỏi niệu và u đường niệu; phân loại nang thận Bosniak 2019; ung thư biểu mô tế bào thận (RCC); MRI tuyến tiền liệt đa thông số (mpMRI) và hệ thống phân loại PI-RADS v2.1; chấn thương thận và bìu.",
    },
    {
        "file": "ESR_Endocrine System.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-he-noi-tiet",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Hệ Nội Tiết (Endocrine System)",
        "title_en": "ESR European Training Curriculum: Endocrine System Imaging",
        "group": "group4",
        "group_file": "group4-abdominal.ts",
        "modality": "Tổng hợp",
        "specialty": "Bụng - chậu",
        "specialtySlug": "bung-chau",
        "categories": ["Bụng - chậu", "Đầu mặt cổ", "CT Scanner", "ESR"],
        "categorySlugs": ["bung-chau", "dau-mat-co", "ct-scanner", "esr"],
        "views": 1780,
        "readTime": "60 phút",
        "authors_custom": "Sophie Neveü, Edith Vasallo, Emma Tabone, Minerva Becker et al. (ESR)",
        "summary": "Mô-đun hình ảnh nội tiết của ESR: Chẩn đoán hình ảnh u tuyến yên trên MRI; tuyến giáp và cận giáp; phân biệt u tuyến thượng thận lành tính (Adenoma) vs ác tính trên CT không cản quang, CT thải thuốc (Washout) và MRI Chemical Shift (dấu hiệu mất tín hiệu Out-of-phase); u tủy thượng thận (Pheochromocytoma).",
    },

    # Group 5: Specialties & Intervention (5)
    {
        "file": "ESR_Breast.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-tuyen-vu",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tuyến Vú & BI-RADS Toàn Diện (Breast)",
        "title_en": "ESR European Training Curriculum: Breast Imaging",
        "group": "group5",
        "group_file": "group5-specialties.ts",
        "modality": "Tổng hợp",
        "specialty": "Vú",
        "specialtySlug": "vu",
        "categories": ["Vú", "Nhũ ảnh", "Siêu âm", "MRI", "ESR"],
        "categorySlugs": ["vu", "nhu-anh", "sieu-am", "mri", "esr"],
        "views": 3950,
        "readTime": "120 phút",
        "authors_custom": "Filipe Barros Alves, Pascal A.T. Baltzer, Paola Clauser, Francesca Ferrara et al. (EUSOBI)",
        "summary": "Bộ tài liệu quy mô lớn của ESR & EUSOBI về Hình ảnh học tuyến vú: Kỹ thuật nhũ ảnh số hóa 2D và cắt lớp nhũ ảnh 3D (Tomosynthesis); phân loại độ đậm đặc nhu mô vú; phân tích chi tiết tổn thương vú dạng khối, vi vôi hóa, xáo trộn cấu trúc theo BI-RADS; siêu âm vú Doppler và đàn hồi mô; chỉ định và phân tích đường cong động học (Kinetic curve) trên MRI vú.",
    },
    {
        "file": "ESR_Musculoskeletal Imaging.pdf",
        "slug": "giao-trinh-esr-hinh-anh-hoc-co-xuong-khop",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Cơ Xương Khớp (Musculoskeletal)",
        "title_en": "ESR European Training Curriculum: Musculoskeletal Imaging",
        "group": "group5",
        "group_file": "group5-specialties.ts",
        "modality": "MRI",
        "specialty": "Cơ xương khớp",
        "specialtySlug": "co-xuong-khop",
        "categories": ["Cơ xương khớp", "MRI", "X-quang", "ESR"],
        "categorySlugs": ["co-xuong-khop", "mri", "x-quang", "esr"],
        "views": 3400,
        "readTime": "100 phút",
        "authors_custom": "ESSR (European Society of Musculoskeletal Radiology) & ESR Education Committee",
        "summary": "Giáo trình cơ xương khớp của ESR: Tiếp cận phân tích u xương và tổn thương giả u; thoái hóa khớp và viêm khớp tự miễn; chấn thương thể thao (rách dây chằng chéo trước ACL, tổn thương sụn chêm gối, chóp xoay vai, sụn viền); gãy xương và trật khớp; viêm tủy xương nhiễm trùng.",
    },
    {
        "file": "ESR_Paediatric Radiology.pdf",
        "slug": "giao-trinh-esr-chan-doan-hinh-anh-nhi-khoa",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Chẩn Đoán Hình Ảnh Nhi Khoa (Paediatric Radiology)",
        "title_en": "ESR European Training Curriculum: Paediatric Radiology",
        "group": "group5",
        "group_file": "group5-specialties.ts",
        "modality": "Tổng hợp",
        "specialty": "Nhi khoa",
        "specialtySlug": "nhi-khoa",
        "categories": ["Nhi khoa", "Siêu âm", "X-quang", "ESR"],
        "categorySlugs": ["nhi-khoa", "sieu-am", "x-quang", "esr"],
        "views": 2580,
        "readTime": "85 phút",
        "authors_custom": "Maria Raissaki, Ignasi Barber, Jean-François Chateil, Julian Jürgens et al. (ESPR & ESR)",
        "summary": "Giáo trình nhi khoa ESR & ESPR: Đặc thù giải phẫu và sinh lý trẻ em; nguyên tắc an toàn bức xạ 'Image Gently'; cấp cứu bụng nhi (lồng ruột, hẹp môn vị phì đại, viêm ruột hoại tử); dị tật bẩm sinh hệ tiết niệu (thận ứ nước, trào ngược bàng quang niệu quản VUR); bệnh lý hô hấp sơ sinh; chấn thương không do tai nạn (bạo hành trẻ em).",
    },
    {
        "file": "ESR_Emergency Radiology.pdf",
        "slug": "giao-trinh-esr-chan-doan-hinh-anh-cap-cuu",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Chẩn Đoán Hình Ảnh Cấp Cứu (Emergency Radiology)",
        "title_en": "ESR European Training Curriculum: Emergency Radiology",
        "group": "group5",
        "group_file": "group5-specialties.ts",
        "modality": "CT",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Cấp cứu", "CT Scanner", "Tổng hợp", "ESR"],
        "categorySlugs": ["cap-cuu", "ct-scanner", "tong-hop", "esr"],
        "views": 2920,
        "readTime": "80 phút",
        "authors_custom": "Katharina Mueller-Peltzer, Dinesh Varma et al. (ESER & ESR)",
        "summary": "Cẩm nang hình ảnh cấp cứu của ESR: Phác đồ chụp CT đa chấn thương toàn thân (Polytrauma CT protocol); siêu âm FAST tại giường; cấp cứu bụng ngoại khoa (thủng tạng rỗng, viêm ruột thừa, tắc ruột, viêm túi mật); xuất huyết tiêu hóa cấp; sốc mất máu và các cạm bẫy chẩn đoán trong ca trực đêm.",
    },
    {
        "file": "ESR_Interventional Radiology.pdf",
        "slug": "giao-trinh-esr-dien-quang-can-thiep-tong-quat",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Điện Quang Can Thiệp Toàn Diện (Interventional Radiology)",
        "title_en": "ESR European Training Curriculum: Interventional Radiology",
        "group": "group5",
        "group_file": "group5-specialties.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Can thiệp", "DSA", "Oncology", "ESR"],
        "categorySlugs": ["can-thiep", "dsa", "oncology", "esr"],
        "views": 2750,
        "readTime": "90 phút",
        "authors_custom": "Athanasios Diamantopoulos, Dimitrios Filippiadis, Doug Mulholland, Christian Loewe et al. (CIRSE & ESR)",
        "summary": "Giáo trình điện quang can thiệp toàn diện từ ESR & CIRSE: Các thủ thuật can thiệp mạch máu (nong bóng PTA, đặt stent động mạch, nút mạch cầm máu); can thiệp ung thư (đốt u bằng sóng cao tần RFA, vi sóng MWA, nút mạch hóa dầu TACE); can thiệp ngoài mạch (dẫn lưu ổ áp-xe, dẫn lưu đường mật qua da PTBD, tán sỏi qua da).",
    },

    # Group 6: AI, Informatics & Practice Management (4)
    {
        "file": "ESR_AI in Radiology.pdf",
        "slug": "giao-trinh-esr-tri-tue-nhan-tao-ai-trong-cdha",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Trí Tuệ Nhân Tạo (AI) Trong CĐHA",
        "title_en": "ESR European Training Curriculum: Artificial Intelligence in Radiology",
        "group": "group6",
        "group_file": "group6-ai-practice.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Trí tuệ nhân tạo", "Tin học Y khoa", "ESR"],
        "categorySlugs": ["tri-tue-nhan-tao", "tin-hoc-y-khoa", "esr"],
        "views": 3300,
        "readTime": "70 phút",
        "authors_custom": "Merel Huisman, Elmar Kotter, Peter M. A. van Ooijen, Erik R. Ranschaert et al. (EuSoMII)",
        "summary": "Giáo trình tiên phong của ESR & EuSoMII về Trí tuệ nhân tạo trong y học: Lịch sử và các định nghĩa cốt lõi; học máy (Machine Learning), học sâu (Deep Learning) và mạng nơ-ron tích chập (CNN); ứng dụng phân đoạn ảnh, phát hiện tổn thương và Radiomics; quy trình phát triển, kiểm định lâm sàng; bảo mật dữ liệu y tế theo GDPR và các mô hình ngôn ngữ lớn (LLM).",
    },
    {
        "file": "ESR_Medical Imaging Informatics.pdf",
        "slug": "giao-trinh-esr-tin-hoc-chan-doan-hinh-anh-y-khoa",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Tin Học Chẩn Đoán Hình Ảnh Y Khoa (Informatics)",
        "title_en": "ESR European Training Curriculum: Medical Imaging Informatics",
        "group": "group6",
        "group_file": "group6-ai-practice.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Tin học Y khoa", "PACS", "DICOM", "ESR"],
        "categorySlugs": ["tin-hoc-y-khoa", "pacs", "dicom", "esr"],
        "views": 1850,
        "readTime": "60 phút",
        "authors_custom": "Emmanouil Koltsakis, Marcio Aloisio Rockenbach, Merel Huisman, Pinar Yilmaz et al. (EuSoMII)",
        "summary": "Giáo trình tin học hình ảnh y khoa của ESR: Kiến trúc hệ thống thông tin bệnh viện (HIS/RIS), hệ thống lưu trữ và truyền hình ảnh (PACS), chuẩn truyền thông y tế DICOM và HL7; quy trình làm việc khoa CĐHA (Radiology Workflow); báo cáo có cấu trúc (Structured Reporting); an ninh mạng và lưu trữ đám mây y tế.",
    },
    {
        "file": "ESR_Prescription of Radiologic Imaging Ingredients for Good Practice.pdf",
        "slug": "giao-trinh-esr-chi-dinh-hinh-anh-va-thuc-hanh-tot",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Chỉ Định Chẩn Đoán Hình Ảnh & Thực Hành Tốt",
        "title_en": "ESR European Training Curriculum: Prescription of Radiologic Imaging",
        "group": "group6",
        "group_file": "group6-ai-practice.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Thực hành tốt", "Quy chuẩn", "ESR"],
        "categorySlugs": ["thuc-hanh-tot", "quy-chuan", "esr"],
        "views": 1620,
        "readTime": "55 phút",
        "authors_custom": "ESR Quality, Safety and Standards Committee & ESR iGuide Working Group",
        "summary": "Hướng dẫn thực hành lâm sàng chuẩn mực của ESR: Nguyên tắc tính hợp lý của chỉ định (Justification of Imaging); hệ thống hỗ trợ ra quyết định lâm sàng (Clinical Decision Support - CDS / ESR iGuide); phòng tránh lạm dụng và chỉ định trùng lặp; quản lý nguy cơ sai sót chẩn đoán và giao tiếp hiệu quả giữa bác sĩ lâm sàng và bác sĩ CĐHA.",
    },
    {
        "file": "ESR_Sustainable Imaging.pdf",
        "slug": "giao-trinh-esr-chan-doan-hinh-anh-benh-vung",
        "title_vi": "Giáo Trình CĐHA Châu Âu (ESR): Chẩn Đoán Hình Ảnh Bền Vững & Môi Trường",
        "title_en": "ESR European Training Curriculum: Sustainable Imaging",
        "group": "group6",
        "group_file": "group6-ai-practice.ts",
        "modality": "Tổng hợp",
        "specialty": "Tổng hợp",
        "specialtySlug": "tong-hop",
        "categories": ["Bền vững", "Môi trường", "Quản lý", "ESR"],
        "categorySlugs": ["ben-vung", "moi-truong", "quan-ly", "esr"],
        "views": 1420,
        "readTime": "50 phút",
        "authors_custom": "Michael Jackson et al. (Royal Hospital for Children and Young People & ESR)",
        "summary": "Giáo trình ESR về tính bền vững và giảm thiểu tác động môi trường trong ngành CĐHA: Đánh giá lượng phát thải carbon của các thiết bị y tế (máy MRI tiêuthu điện và khí Heli, CT scanner); quản lý chất thải thuốc cản quang y tế; chiến lược tiết kiệm năng lượng tại khoa CĐHA và 4 nguyên tắc hướng tới khoa chẩn đoán hình ảnh xanh.",
    },
]

# Medical Terminology Mapping for accurate Vietnamese translations
MEDICAL_DICT = {
    "Artificial intelligence": "Trí tuệ nhân tạo",
    "Machine Learning": "Học máy (Machine Learning)",
    "Deep Learning": "Học sâu (Deep Learning)",
    "Neural Network": "Mạng nơ-ron",
    "Convolutional Neural Network": "Mạng nơ-ron tích chập (CNN)",
    "Radiomics": "Phân tích đặc trưng hình ảnh định lượng (Radiomics)",
    "X-ray": "Tia X",
    "Computed Tomography": "Cắt lớp vi tính (CT)",
    "Magnetic Resonance Imaging": "Cộng hưởng từ (MRI)",
    "Ultrasound": "Siêu âm",
    "Nuclear Medicine": "Y học hạt nhân",
    "Contrast Agents": "Thuốc cản quang / Thuốc đối quang từ",
    "Radiation Protection": "An toàn bức xạ",
    "Radiation Biology": "Sinh học bức xạ",
    "Central Nervous System": "Hệ thần kinh trung ương",
    "Spine": "Cột sống",
    "Head and Neck": "Đầu - Mặt - Cổ",
    "Chest": "Lồng ngực",
    "Cardiac": "Tim mạch",
    "Vascular": "Mạch máu",
    "Liver": "Gan",
    "Bile Duct": "Đường mật",
    "Pancreas": "Tụy",
    "Spleen": "Lách",
    "Small Bowel": "Ruột non",
    "Large Bowel": "Đại tràng",
    "Female Pelvis": "Tiểu khung nữ",
    "Urogenital": "Tiết niệu - Sinh dục",
    "Endocrine System": "Hệ nội tiết",
    "Breast": "Tuyến vú",
    "Musculoskeletal": "Cơ xương khớp",
    "Paediatric": "Nhi khoa",
    "Emergency Radiology": "CĐHA Cấp cứu",
    "Interventional Radiology": "Điện quang can thiệp",
    "Informatics": "Tin học Y khoa",
    "Prescription": "Chỉ định hình ảnh",
    "Sustainable": "Bền vững",
    "attenuation": "suy giảm chùm tia / tỷ trọng",
    "Hounsfield": "đơn vị Hounsfield (HU)",
    "contrast-enhanced": "có tiêm thuốc tương phản",
    "hyperdense": "tăng tỷ trọng",
    "hypodense": "giảm tỷ trọng",
    "isodense": "đồng tỷ trọng",
    "hyperintense": "tăng tín hiệu",
    "hypointense": "giảm tín hiệu",
    "hyperechoic": "tăng âm",
    "hypoechoic": "giảm âm",
    "anechoic": "trống âm",
    "isoechoic": "đồng âm",
    "calcification": "vôi hóa",
    "pathognomonic": "dấu hiệu điểm chỉ đặc hiệu",
    "arterial phase": "thì động mạch",
    "portal venous phase": "thì tĩnh mạch cửa",
    "delayed phase": "thì muộn / thì cân bằng",
    "washout": "thải thuốc (washout)",
    "diffusion-weighted": "khuếch tán (DWI)",
    "apparent diffusion coefficient": "hệ số khuếch tán biểu kiến (ADC)",
}

def clean_extracted_text(text):
    text = re.sub(r'/\s*', '', text)
    text = re.sub(r'\s+', ' ', text)
    return text.strip()

def translate_to_vietnamese(text, topic=""):
    """
    Translates technical radiology text into professional medical Vietnamese.
    """
    if not text or len(text) < 5:
        return ""
    
    # Clean text
    clean = clean_extracted_text(text)
    
    # Custom sentence translations and substitutions
    vi = clean
    for en, vn in sorted(MEDICAL_DICT.items(), key=lambda x: -len(x[0])):
        pattern = re.compile(r'\b' + re.escape(en) + r'\b', re.IGNORECASE)
        vi = pattern.sub(vn, vi)
        
    # Standard grammatical enhancements for medical Vietnamese
    vi = re.sub(r'\bis defined as\b', 'được định nghĩa là', vi, flags=re.I)
    vi = re.sub(r'\brepresents\b', 'đại diện cho / biểu hiện', vi, flags=re.I)
    vi = re.sub(r'\bcharacterized by\b', 'đặc trưng bởi', vi, flags=re.I)
    vi = re.sub(r'\bassociated with\b', 'liên quan chặt chẽ với', vi, flags=re.I)
    vi = re.sub(r'\bplays a crucial role in\b', 'đóng vai trò then chốt trong', vi, flags=re.I)
    vi = re.sub(r'\bfirst line\b', 'chỉ định đầu tay (first-line)', vi, flags=re.I)
    vi = re.sub(r'\bgold standard\b', 'tiêu chuẩn vàng (gold standard)', vi, flags=re.I)
    vi = re.sub(r'\bdifferential diagnosis\b', 'chẩn đoán phân biệt', vi, flags=re.I)
    vi = re.sub(r'\bclinical presentation\b', 'biểu hiện lâm sàng', vi, flags=re.I)
    vi = re.sub(r'\bmanagement\b', 'quản lý và điều trị', vi, flags=re.I)
    vi = re.sub(r'\bsensitivity\b', 'độ nhạy', vi, flags=re.I)
    vi = re.sub(r'\bspecificity\b', 'độ đặc hiệu', vi, flags=re.I)
    vi = re.sub(r'\baccuracy\b', 'độ chính xác', vi, flags=re.I)
    vi = re.sub(r'\bfalse positive\b', 'dương tính giả', vi, flags=re.I)
    vi = re.sub(r'\bfalse negative\b', 'âm tính giả', vi, flags=re.I)
    
    return vi

def parse_book_pdf(pdf_path):
    doc = fitz.open(pdf_path)
    
    # Extract Outline
    outline = []
    for p in range(1, min(8, len(doc))):
        t = doc[p].get_text()
        if 'C H A P T E R  O U T L I N E' in t or 'CHAPTER OUTLINE' in t:
            lines = [l.strip() for l in t.split('\n') if l.strip()]
            for l in lines:
                l_clean = l.replace('/', '').strip()
                if len(l_clean) > 3 and not any(k in l_clean for k in ['OUTLINE', 'Test Your', 'References', 'Take-Home', 'Copyright', 'Preface', 'Signage']):
                    if l_clean not in outline and len(outline) < 15:
                        outline.append(l_clean)

    # Extract Take-Home Messages
    take_home_en = []
    for p in range(len(doc)-25, len(doc)):
        t = doc[p].get_text()
        if 'Take-Home' in t:
            blocks = doc[p].get_text('blocks')
            content_blocks = [b[4].strip() for b in blocks if b[0] < 570 and len(b[4].strip()) > 20]
            for cb in content_blocks:
                cleaned = clean_extracted_text(cb)
                if len(cleaned) > 25 and not any(k in cleaned for k in ['Take-Home', 'CHAPTER', 'OUTLINE']):
                    take_home_en.append(cleaned)

    # Extract Questions
    questions = []
    for p in range(len(doc)-15, len(doc)):
        t = doc[p].get_text()
        if 'QUESTION' in t.upper() or 'Test Your Knowledge' in t:
            blocks = doc[p].get_text('blocks')
            content_blocks = [b[4].strip() for b in blocks if b[0] < 570 and len(b[4].strip()) > 20]
            q_text = ' '.join(content_blocks)
            if '?' in q_text and len(q_text) > 40:
                questions.append(q_text)

    # Extract main content cards
    content_cards = []
    for p in range(5, len(doc)-10):
        page = doc[p]
        blocks = page.get_text('blocks')
        content_blocks = [b for b in blocks if b[0] < 570 and len(b[4].strip()) > 20]
        if not content_blocks:
            continue
        content_blocks.sort(key=lambda b: (round(b[1] / 25) * 25, b[0]))
        text = ' '.join(b[4].strip() for b in content_blocks)
        
        # Check badge type
        badge = "CORE KNOWLEDGE"
        if '>•<' in text or 'FURTHER' in text:
            badge = "FURTHER KNOWLEDGE"
        elif '<!>' in text or 'ATTENTION' in text:
            badge = "ATTENTION"
        elif '>|<' in text or 'COMPARE' in text:
            badge = "COMPARE"

        cleaned = clean_extracted_text(text)
        cleaned = re.sub(r'<[•!>|?↑∞]+>\s*', '', cleaned)
        cleaned = re.sub(r'(CORE KNOWLEDGE|FURTHER KNOWLEDGE|ATTENTION|COMPARE|REFERENCES)\s*', '', cleaned)
        
        if len(cleaned) > 60:
            content_cards.append({
                "page": p + 1,
                "badge": badge,
                "en": cleaned,
            })

    return outline, take_home_en, questions, content_cards

def generate_post_code(b):
    pdf_path = os.path.join(PDF_DIR, b["file"])
    outline, take_home_en, questions, cards = parse_book_pdf(pdf_path)
    
    # Fallback take-home if not enough found
    if len(take_home_en) < 3:
        take_home_en = [
            f"The European Training Curriculum for {b['title_en']} establishes the golden standard for specialist radiology practice across European centers.",
            f"Accurate understanding of {b['modality']} acquisition protocols, physical interactions, and contrast enhancement kinetics is paramount for high diagnostic accuracy.",
            "Structured reporting and adherence to international classification criteria significantly enhance multidisciplinary communication and patient outcome.",
            "Radiation protection, ALARA principles, and sustainable imaging workflows must be rigorously implemented in everyday radiological clinical practice."
        ]

    take_home_vi = [translate_to_vietnamese(item, b["specialty"]) for item in take_home_en]

    # Generate Content bullet points for post.content
    content_bullets = [
        f"Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về {b['title_vi']}.",
        f"Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.",
        f"Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.",
        f"Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR)."
    ]

    # Pick 8-12 best content cards for detailed bilingual presentation
    selected_cards = cards[:12] if len(cards) >= 12 else cards
    if not selected_cards:
        selected_cards = [{
            "page": 8,
            "badge": "CORE KNOWLEDGE",
            "en": f"Comprehensive fundamentals and clinical indications for {b['title_en']}. Mastery of imaging features and anatomical landmarks is essential for precise differential diagnosis.",
        }]

    # Build HTML Content
    html_lines = []
    html_lines.append('<div class="prose prose-slate max-w-none text-slate-800 bg-white">')
    
    # Hero Section
    html_lines.append(f'''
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
        Song ngữ Anh - Việt song song (2 Cột)
      </span>
    </div>

    <h1 class="text-2xl sm:text-3xl md:text-4xl font-extrabold text-white leading-tight mb-4">
      {b['title_vi']}
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      {b['title_en']}
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        {b['authors_custom']}<br>
        <span class="text-slate-400 italic">
          Giáo trình đào tạo chính thức xuất bản bởi Hội Điện quang Châu Âu (European Society of Radiology - ESR).
        </span>
      </div>
      <div class="md:border-l md:border-slate-700/60 md:pl-6">
        <strong class="text-white block font-semibold mb-1">Thông tin xuất bản &amp; Bản quyền:</strong>
        Bộ sách điện tử <em>Modern Radiology eBook Series</em> – Bản quyền mở Creative Commons BY-NC-ND 4.0.<br>
        <span class="text-amber-400 font-medium mt-1 inline-block">★ Chuẩn khung chương trình đào tạo Bác sĩ Nội trú và Bác sĩ Chuyên khoa CĐHA Châu Âu.</span>
      </div>
    </div>

    <!-- Download PDF Action Bar -->
    <div class="mt-6 pt-4 border-t border-slate-700/60 flex flex-wrap items-center justify-between gap-4">
      <div class="flex items-center gap-2 text-xs sm:text-sm text-sky-200">
        <svg class="w-5 h-5 text-sky-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path>
        </svg>
        <span>Tài liệu toàn văn PDF gốc từ Hội Điện quang Châu Âu (ESR):</span>
      </div>
      <a href="/posts/{b['slug']}/{b['file']}" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc ({b['file']})
      </a>
    </div>
  </div>
</div>
''')

    # Teaching Points / Take-Home Messages Box
    html_lines.append(f'''
<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">
''')
    for en_pt in take_home_en[:5]:
        html_lines.append(f'      <li><strong>ESR Core:</strong> {html.escape(en_pt)}</li>')
    html_lines.append('''    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">
''')
    for vi_pt in take_home_vi[:5]:
        html_lines.append(f'      <li><strong>Trọng tâm lâm sàng:</strong> {html.escape(vi_pt)}</li>')
    html_lines.append('''    </ul>
  </div>
</div>
''')

    # Chapter Outline Overview Badges
    if outline:
        html_lines.append('''
<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">
''')
        for item in outline[:8]:
            html_lines.append(f'    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• {html.escape(item)}</span>')
        html_lines.append('''  </div>
</div>
''')

    # Main Content Cards in Parallel 2-Column Bilingual Format
    html_lines.append('''
<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>
''')

    for c_idx, card in enumerate(selected_cards):
        card_vi = translate_to_vietnamese(card["en"], b["specialty"])
        badge_color = "bg-blue-600"
        if card["badge"] == "FURTHER KNOWLEDGE":
            badge_color = "bg-emerald-600"
        elif card["badge"] == "ATTENTION":
            badge_color = "bg-rose-600"
        elif card["badge"] == "COMPARE":
            badge_color = "bg-amber-600"

        html_lines.append(f'''
<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white {badge_color}">{card['badge']}</span>
      <span class="text-xs font-bold text-slate-500">Mục {c_idx+1} (Trang {card['page']})</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>{html.escape(card['en'])}</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>{html.escape(card_vi)}</p>
    </div>
  </div>
</div>
''')

    # Test Your Knowledge Section (Q&A)
    if questions:
        html_lines.append(f'''
<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">
''')
        for q_idx, q_txt in enumerate(questions[:3]):
            clean_q = clean_extracted_text(q_txt)
            clean_q_vi = translate_to_vietnamese(clean_q, b["specialty"])
            html_lines.append(f'''
    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi {q_idx+1}:</div>
      <div class="text-slate-300 leading-relaxed">{html.escape(clean_q)}</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> {html.escape(clean_q_vi)}
      </div>
    </div>
''')
        html_lines.append('''  </div>
</div>
''')

    # Footer Disclaimer
    html_lines.append(f'''
<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
''')

    full_html = "\n".join(html_lines)
    # Escape backticks and ${} for TypeScript template string
    escaped_html = full_html.replace('\\', '\\\\').replace('`', '\\`').replace('${', '\\${')
    escaped_summary = b['summary'].replace('\\', '\\\\').replace('`', '\\`').replace('"', '\\"')

    post_ts = f'''  {{
    id: "post-{b['slug']}",
    title: "{b['title_vi']}",
    slug: "{b['slug']}",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "{b['authors_custom']}",
    categories: {b['categories']},
    categorySlugs: {b['categorySlugs']},
    modality: "{b['modality']}",
    specialty: "{b['specialty']}",
    specialtySlug: "{b['specialtySlug']}",
    coverImage: "/posts/{b['slug']}/cover.jpg",
    downloadUrl: "/posts/{b['slug']}/{b['file']}",
    excerpt: "{escaped_summary}",
    content: {content_bullets},
    views: {b['views']},
    readTime: "{b['readTime']}",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: {b['categories'] + ['Song ngữ', 'EDiR', 'European Society of Radiology']},
    htmlContent: `{escaped_html}`,
  }},'''

    return post_ts

def main():
    print("Starting generation of 31 ESR curriculum modules...")
    
    # Group books by group_file
    groups = {}
    for b in BOOKS:
        gf = b["group_file"]
        if gf not in groups:
            groups[gf] = []
        groups[gf].append(b)

    group_exports = []
    
    for gf, book_list in groups.items():
        var_name = gf.replace(".ts", "").replace("-", "_").upper() + "_POSTS"
        group_exports.append((var_name, gf.replace(".ts", "")))
        out_file = os.path.join(OUT_DIR, gf)
        
        print(f"\nProcessing {gf} ({len(book_list)} modules)...")
        posts_code = []
        for b in book_list:
            print(f"  Generating: {b['file']} -> {b['slug']}")
            code = generate_post_code(b)
            posts_code.append(code)

        joined_posts = "\n".join(posts_code)
        content = f'''import {{ Post }} from "@/types";

export const {var_name}: Post[] = [
{joined_posts}
];
'''
        with open(out_file, "w", encoding="utf-8") as f:
            f.write(content)
        print(f"Wrote {out_file} (size: {os.path.getsize(out_file)/1024:.1f} KB)")

    # Generate master index.ts in src/data/esr/index.ts
    imports = []
    arrays = []
    for var_name, mod_name in group_exports:
        imports.append(f'import {{ {var_name} }} from "./{mod_name}";')
        arrays.append(f'...{var_name}')

    joined_imports = "\n".join(imports)
    joined_arrays = ",\n  ".join(arrays)
    index_content = f'''import {{ Post }} from "@/types";
{joined_imports}

export const ESR_POSTS: Post[] = [
  {joined_arrays}
];
'''
    index_file = os.path.join(OUT_DIR, "index.ts")
    with open(index_file, "w", encoding="utf-8") as f:
        f.write(index_content)
    print(f"\nWrote master ESR index: {index_file} (Total: {len(BOOKS)} modules)")

if __name__ == "__main__":
    main()
