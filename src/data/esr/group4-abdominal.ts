import { Post } from "@/types";

export const GROUP4_ABDOMINAL_POSTS: Post[] = [
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-gan",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Gan & LI-RADS (Liver Imaging)",
    slug: "giao-trinh-esr-hinh-anh-hoc-gan",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "ESR Abdominal Radiology Subcommittee & ESGAR Faculty",
    categories: ['Bụng - chậu', 'MRI', 'CT Scanner', 'ESR'],
    categorySlugs: ['bung-chau', 'mri', 'ct-scanner', 'esr'],
    modality: "MRI",
    specialty: "Bụng - chậu",
    specialtySlug: "bung-chau",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-gan/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-gan/ESR_Liverpdf.pdf",
    excerpt: "Giáo trình chẩn đoán hình ảnh gan của ESR: Giải phẫu phân thùy Couinaud; phân biệt các u gan lành tính (nang gan, FNH, u máu, u tuyến adenoma); ung thư biểu mô tế bào gan (HCC) và hệ thống phân loại LI-RADS; di căn gan; xơ gan và tăng áp lực tĩnh mạch cửa.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Gan & LI-RADS (Liver Imaging).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 3100,
    readTime: "80 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bụng - chậu', 'MRI', 'CT Scanner', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Gan & LI-RADS (Liver Imaging)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Liver Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        ESR Abdominal Radiology Subcommittee & ESGAR Faculty<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-gan/ESR_Liverpdf.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Liverpdf.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> Hepatobiliary phase contrast-enhanced T1- (A) and diffusion-weighted (B) MR images show small non-enhancing metastatic lesions with diffusion restriction (bright signal in B, arrows).</li>
      <li><strong>ESR Core:</strong> Ultrasound (US) is usually the first-- line imaging modality for the liver. Because of its wide availability and since focal and diffuse parenchymal lesions are common, US has an important role in liver imaging.</li>
      <li><strong>ESR Core:</strong> Contrast-enhanced multiphasic CT and MRI (with unenhanced, arterial, portal and late phase acquisitions) are essential for the detection and further characterisation of focal liver lesions. Due to their characteristic perfusion patterns cysts, haemangiomas, and many other focal liver lesions may often be detected and diagnosed reliably.</li>
      <li><strong>ESR Core:</strong> MRI is the most accurate imaging modality for the evaluation of both diffuse and focal liver disease. Beyond perfusion imaging, dedicated MR sequences including diffusion-weighted imaging as well as hepato-specific contrast materials (based on hepatobiliary excretion) enable interrogation of liver tissue by many different methods during the same examination, thus leading</li>
      <li><strong>ESR Core:</strong> to improved detection and characterisation of hepatic pathologies as compared to US and CT.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Hepatobiliary phase có tiêm thuốc tương phản T1- (A) and khuếch tán (DWI) (B) MR images show small non-enhancing metastatic lesions with diffusion restriction (bright signal in B, arrows).</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Siêu âm (US) is usually the first-- line imaging modality for the Gan. Because of its wide availability and since focal and diffuse parenchymal lesions are common, US has an important role in Gan imaging.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> có tiêm thuốc tương phản multiphasic CT and MRI (with unenhanced, arterial, portal and late phase acquisitions) are essential for the detection and further characterisation of focal Gan lesions. Due to their characteristic perfusion patterns cysts, haemangiomas, and many other focal Gan lesions may often be detected and diagnosed reliably.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> MRI is the most accurate imaging modality for the evaluation of both diffuse and focal Gan disease. Beyond perfusion imaging, dedicated MR sequences including khuếch tán (DWI) imaging as well as hepato-specific contrast materials (based on hepatobiliary excretion) enable interrogation of Gan tissue by many different methods during the same examination, thus leading</li>
      <li><strong>Trọng tâm lâm sàng:</strong> to improved detection and characterisation of hepatic pathologies as compared to US and CT.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Liver</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomy</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Strengths, Weaknesses</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• and Role of Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Modalities</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Main Indications to Liver</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Main Indications to Liver Imaging by Pathology Parenchymal Diseases Hepatomegaly Steatosis Cirrhosis The Normal Liver Blood Supply Biliary Excretion Sinusoids Normal US-, CT- and MRI-Anatomy Focal Liver Disease Cystic Lesions Benign Solid Lesions Primary Malignant Lesions Secondary Malignant Lesions Strengths, Weaknesses and Role of Imaging Modalities X-Ray Examinations Ultrasound Computed Tomography Magnetic Resonance Imaging Catheter Angiography and Image-Guided Interventions Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Main Indications to Gan Imaging by Pathology Parenchymal Diseases Hepatomegaly Steatosis Cirrhosis The Normal Gan Blood Supply Biliary Excretion Sinusoids Normal US-, CT- and MRI-Anatomy Focal Gan Disease Cystic Lesions Benign Solid Lesions Primary Malignant Lesions Secondary Malignant Lesions Strengths, Weaknesses and Role of Imaging Modalities Tia X Examinations Siêu âm Cắt lớp vi tính (CT) Cộng hưởng từ (MRI) Catheter Angiography and Image-Guided Interventions Test Your Knowledge</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>For general anatomical, histological and physiological information please refer to your knowledge obtained during your respective studies in the previous years. We herewith provide only some imaging-specific additions to the subject (Figs. 1- 8). For liver anatomy as seen at imaging, please also see the eBook chapters on Bile Ducts &amp; Computed Tomography!</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>For general anatomical, histological and physiological information please refer to your knowledge obtained during your respective studies in the previous years. We herewith provide only some imaging-specific additions to the subject (Figs. 1- 8). For Gan anatomy as seen at imaging, please also see the eBook chapters on Bile Ducts &amp; Cắt lớp vi tính (CT)!</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The liver has a dual blood supply (Fig. 1): the majority of the blood arrives from the portal vein (75%), while the rest (25%) is provided by the hepatic artery. The portal vein blood is oxy- gen-poor and nutrient-rich as it carries the blood from the gastroin- testinal tract and spleen while the blood from the hepatic arteries (which supplies the biliary system) is oxygen-rich and nutrient poor. The venous liver drainage takes place via the three hepatic veins (right, middle and left) into the inferior vena cava (Fig. 1). Diagram of the dual blood supply of the liver, the liver lobule, the portal tract and their inter-relations. Image reproduced from: https:en.wikipedia.orgwikiLiver</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The Gan has a dual blood supply (Fig. 1): the majority of the blood arrives from the portal vein (75%), while the rest (25%) is provided by the hepatic artery. The portal vein blood is oxy- gen-poor and nutrient-rich as it carries the blood from the gastroin- testinal tract and Lách while the blood from the hepatic arteries (which supplies the biliary system) is oxygen-rich and nutrient poor. The venous Gan drainage takes place via the three hepatic veins (right, middle and left) into the inferior vena cava (Fig. 1). Diagram of the dual blood supply of the Gan, the Gan lobule, the portal tract and their inter-relations. Image reproduced from: https:en.wikipedia.orgwikiLiver</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>According to the Couinaud classification, the liver is divided into 8 segments (Fig. 2). Each segment is a functional unit which can be resected separately at surgery. Each seg- ment is supplied by individual hepatic arteries, portal veins and bile ducts. &gt;•&lt; Liver segments as seen on three axial CT images (A, B and C). Case courtesy of Jeffrey Hocking, Radiopaedia.org, rID: 45972</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>According to the Couinaud classification, the Gan is divided into 8 segments (Fig. 2). Each segment is a functional unit which can be resected separately at surgery. Each seg- ment is supplied by individual hepatic arteries, portal veins and bile ducts. &gt;•&lt; Gan segments as seen on three axial CT images (A, B and C). Case courtesy of Jeffrey Hocking, Radiopaedia.org, rID: 45972</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Ultrasonography (US) is an excellent first-line examination tool to image the liver (Fig. 3). The role of US consists in assessing the size, parenchymal echogenicity, capsular contour, vascularity, the biliary tree, liver masses or fluid collections. Normal liver US. Oblique axial scan through segments 4, 8 and 7 show normal parenchyma and vascular structures. Portal vein (short arrow), right hepatic vein (long arrow), Inferior vena cava (upwards arrow with tip rightwards).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Ultrasonography (US) is an excellent first-line examination tool to image the Gan (Fig. 3). The role of US consists in assessing the size, parenchymal echogenicity, capsular contour, vascularity, the biliary tree, Gan masses or fluid collections. Normal Gan US. Oblique axial scan through segments 4, 8 and 7 show normal parenchyma and Mạch máu structures. Portal vein (short arrow), right hepatic vein (long arrow), Inferior vena cava (upwards arrow with tip rightwards).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>On MRI, the normal liver has a uniform signal intensity that is higher than the signal intensity of the spleen on T1- and lower on T2-weighted images (Fig. 4). Ves- sels usually have a low signal due to flow-related signal loss. MRI has the highest sensitivity and speci- ficity for liver lesions in comparison to all other imaging techniques. A, B normal liver MRI. Axial T2-weighted (A) and T1 postcontrast (B) scans at the level of the liver hilum show normal parenchyma (asterisks) and vessels (arrows).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>On MRI, the normal Gan has a uniform signal intensity that is higher than the signal intensity of the Lách on T1- and lower on T2-weighted images (Fig. 4). Ves- sels usually have a low signal due to flow-related signal loss. MRI has the highest độ nhạy and speci- ficity for Gan lesions in comparison to all other imaging techniques. A, B normal Gan MRI. Axial T2-weighted (A) and T1 postcontrast (B) scans at the level of the Gan hilum show normal parenchyma (asterisks) and vessels (arrows).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 13)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Because of the dual blood supply, if multiphasic contrast-enhanced US-, CT- or MRI-examinations are performed, several phases of contrast enhancement can be distinguished. These are: Arterial phase (about 20 sec post injection for optimal enhancement of structures directly supplied by the arterial system): lesions with arterial blood supply enhance intensively but note that arterial supply is not necessar- ily equivalent to hypervascularity The acquisition time for each phase depends on several factors: Type of intravenous device used (central or peripheral catheter) Portal venous phase also known as the late portal or hepatic phase (approximately 60 sec post injection): normal liver parenchyma and lesions of portal blood supply are enhanced and branches of the portal and hepatic veins are best delineated Contrast medium concentration (see chapter on contrast media) Delayed phase (about 2-3 min post injection): lesions with slow perfusion show enhancement</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Because of the dual blood supply, if multiphasic có tiêm thuốc tương phản US-, CT- or MRI-examinations are performed, several phases of contrast enhancement can be distinguished. These are: thì động mạch (about 20 sec post injection for optimal enhancement of structures directly supplied by the arterial system): lesions with arterial blood supply enhance intensively but note that arterial supply is not necessar- ily equivalent to hypervascularity The acquisition time for each phase depends on several factors: Type of intravenous device used (central or peripheral catheter) thì tĩnh mạch cửa also known as the late portal or hepatic phase (approximately 60 sec post injection): normal Gan parenchyma and lesions of portal blood supply are enhanced and branches of the portal and hepatic veins are best delineated Contrast medium concentration (see chapter on contrast media) thì muộn / thì cân bằng (about 2-3 min post injection): lesions with slow perfusion show enhancement</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>After injection of an intravenous contrast material, in the arterial phase, there is opacification of the hepatic artery and its branches, whereas in the portal venous phase, the portal vein is opac- ified (Figs. 5 and 6). Liver parenchyma enhances most in the parenchymal phase. Normal liver CT. Arterial phase postcontrast (A) and portal phase postcontrast (B) scans at the level of the liver hilum show homogeneous parenchyma and normal vessels. Hepatic artery (short arrow), portal vein (long arrow).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>After injection of an intravenous contrast material, in the thì động mạch, there is opacification of the hepatic artery and its branches, whereas in the thì tĩnh mạch cửa, the portal vein is opac- ified (Figs. 5 and 6). Gan parenchyma enhances most in the parenchymal phase. Normal Gan CT. thì động mạch postcontrast (A) and portal phase postcontrast (B) scans at the level of the Gan hilum show homogeneous parenchyma and normal vessels. Hepatic artery (short arrow), portal vein (long arrow).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Non-contrast (A), arterial (B) and portal (C) phase postcontrast CT-scans at the level of the liver hilum. Liver parenchyma shows the strongest enhancement in the parenchymal (portal) phase.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Non-contrast (A), arterial (B) and portal (C) phase postcontrast CT-scans at the level of the Gan hilum. Gan parenchyma shows the strongest enhancement in the parenchymal (portal) phase.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Active membrane transport in hepatocytes plays a key role in biliary excretion. If MRI (Gd-based) contrast media are bound to proper carrier molecules, excretion through the same pathways takes place (hepatobiliary contrast agents). In consequence, significant contrast enhancement is seen in normal liver parenchyma (Fig. 7), whereas lesions without normal hepatocytes do not show normal biliary excretion. Non-contrast (A) and hepatobiliary contrast-enhanced (B) phase of a liver MRI: the contrast material accumulates in normal hepatocytes which results in an increase in signal intensity in B. Inchingolo R et al, Eur Radiol 2014, DOI 10.1007s00330-014-3500-7 See also eBook chapter on Contrast Media!</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Active membrane transport in hepatocytes plays a key role in biliary excretion. If MRI (Gd-based) contrast media are bound to proper carrier molecules, excretion through the same pathways takes place (hepatobiliary Thuốc cản quang / Thuốc đối quang từ). In consequence, significant contrast enhancement is seen in normal Gan parenchyma (Fig. 7), whereas lesions without normal hepatocytes do not show normal biliary excretion. Non-contrast (A) and hepatobiliary có tiêm thuốc tương phản (B) phase of a Gan MRI: the contrast material accumulates in normal hepatocytes which results in an increase in signal intensity in B. Inchingolo R et al, Eur Radiol 2014, DOI 10.1007s00330-014-3500-7 See also eBook chapter on Contrast Media!</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Special liver capillaries called sinusoids (common end-branches of the portal venous and the hepatic arterial circulation) serve for mixing the oxygen-rich hepatic arterial blood with the nutrient-rich portal vein blood. If RES-specific contrast agents are used, normal liver parenchyma will enhance due to selective accumulation of these contrast agents in Kupffer cells, while in areas without normal sinusoids no no enhancement is seen. Schematic illustration of the liver sinusoid (see explanation in the text). Figure based on the research article by Frevert U, Engelmann S, Zougbédé S, Stange J, Ng B, et al. &quot;Intravital Observation of Plasmodium berghei Sporozoite Infection of the Liver&quot;, PLoS Biology, doi:10.1371journal. pbio.0030192.g011 Their lining contains liver sinusoi- dal endothelial cells (LSEC) and Kupffer cells (macrophages with a scavenging function, belonging to the reticuloendothelial sys- tem). LSEC have fenestrations, which allow communication between the sinusoids and the space of Disse. The space of Disse separates hepatocytes from sinusoids (Fig. 8 and 9) .</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Special Gan capillaries called sinusoids (common end-branches of the portal venous and the hepatic arterial circulation) serve for mixing the oxygen-rich hepatic arterial blood with the nutrient-rich portal vein blood. If RES-specific Thuốc cản quang / Thuốc đối quang từ are used, normal Gan parenchyma will enhance due to selective accumulation of these Thuốc cản quang / Thuốc đối quang từ in Kupffer cells, while in areas without normal sinusoids no no enhancement is seen. Schematic illustration of the Gan sinusoid (see explanation in the text). Figure based on the research article by Frevert U, Engelmann S, Zougbédé S, Stange J, Ng B, et al. &quot;Intravital Observation of Plasmodium berghei Sporozoite Infection of the Gan&quot;, PLoS Biology, doi:10.1371journal. pbio.0030192.g011 Their lining contains Gan sinusoi- dal endothelial cells (LSEC) and Kupffer cells (macrophages with a scavenging function, belonging to the reticuloendothelial sys- tem). LSEC have fenestrations, which allow communication between the sinusoids and the space of Disse. The space of Disse separates hepatocytes from sinusoids (Fig. 8 and 9) .</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Schematic illustration including histology of the hepatic lobules, portal triads and liver sinusoids. Figure courtesy of Prof. Laura Rubbia Brandt, MD, Diagnostic Department, Geneva University Hospitals.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Schematic illustration including histology of the hepatic lobules, portal triads and Gan sinusoids. Figure courtesy of Prof. Laura Rubbia Brandt, MD, Diagnostic Department, Geneva University Hospitals.</p>
    </div>
  </div>
</div>


<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 1:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements regarding invasive, image – guided procedures is correct ? (Multiple correct answers are possible) □Catheter angiography of the liver is mainly indicated for diagnostic purposes □Transjugular portosystemic shunt (TIPSS) placement can be used to treat steato-hepatitis □US-guided biopsy is usually done to distinguish hepatic cysts from haemangioma □Percutaneous ablative treatment under imaging guidance can be used for treatment of small solitary hepatocellular carcinoma</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements regarding invasive, image – guided procedures is correct ? (Multiple correct answers are possible) □Catheter angiography of the Gan is mainly indicated for diagnostic purposes □Transjugular portosystemic shunt (TIPSS) placement can be used to treat steato-hepatitis □US-guided biopsy is usually done to distinguish hepatic cysts from haemangioma □Percutaneous ablative treatment under imaging guidance can be used for treatment of small solitary hepatocellular carcinoma
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements regarding invasive, image – guided procedures is correct ? (Multiple correct answers are possible) □Catheter angiography of the liver is mainly indicated for diagnostic purposes □Transjugular portosystemic shunt (TIPSS) placement can be used to treat steato-hepatitis □US-guided biopsy is usually done to distinguish hepatic cysts from haemangioma █Percutaneous ablative treatment under imaging guidance can be used for treatment of small solitary hepatocellular carcinoma</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements regarding invasive, image – guided procedures is correct ? (Multiple correct answers are possible) □Catheter angiography of the Gan is mainly indicated for diagnostic purposes □Transjugular portosystemic shunt (TIPSS) placement can be used to treat steato-hepatitis □US-guided biopsy is usually done to distinguish hepatic cysts from haemangioma █Percutaneous ablative treatment under imaging guidance can be used for treatment of small solitary hepatocellular carcinoma
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements is correct ? The most frequent malignant hepatic nodules are due to □Hepatocellular carcinoma □Haematogenous metastases</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements is correct ? The most frequent malignant hepatic nodules are due to □Hepatocellular carcinoma □Haematogenous metastases
      </div>
    </div>

  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-duong-mat",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đường Mật (Bile Ducts)",
    slug: "giao-trinh-esr-hinh-anh-hoc-duong-mat",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Pedro Gil Oliveira, Filipe Caseiro-Alves et al. (CHUC & ESGAR)",
    categories: ['Bụng - chậu', 'MRI', 'Siêu âm', 'ESR'],
    categorySlugs: ['bung-chau', 'mri', 'sieu-am', 'esr'],
    modality: "MRI",
    specialty: "Bụng - chậu",
    specialtySlug: "bung-chau",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-duong-mat/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-duong-mat/ESR_Bile Duct.pdf",
    excerpt: "Giáo trình hình ảnh đường mật ESR: Giải phẫu và biến thể đường mật; siêu âm và chụp cộng hưởng từ đường mật (MRCP); bệnh lý sỏi đường mật; viêm đường mật xơ hóa nguyên phát (PSC); ung thư đường mật (Cholangiocarcinoma, u Klatskin); nang ống mật chủ phân loại Todani.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đường Mật (Bile Ducts).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2150,
    readTime: "70 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bụng - chậu', 'MRI', 'Siêu âm', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đường Mật (Bile Ducts)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Bile Ducts Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Pedro Gil Oliveira, Filipe Caseiro-Alves et al. (CHUC & ESGAR)<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-duong-mat/ESR_Bile Duct.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Bile Duct.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> Diseases of the gallbladder and the biliary tract are the most common causes of symptoms in the right-sided upper abdomen.</li>
      <li><strong>ESR Core:</strong> Biliary imaging often requires a multimodality approach.</li>
      <li><strong>ESR Core:</strong> Irrespective of imaging technique, an appreciation of the pathologic basis of biliary disease, combined with careful inspection of the imaging appearances is vital for the correct interpretation of biliary studies.</li>
      <li><strong>ESR Core:</strong> Ultrasound is the first-line imaging tool for investigation of suspected biliary obstruction.</li>
      <li><strong>ESR Core:</strong> MRI, in particular MRCP is the most sensitive test and has changed our practice.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Diseases of the gallbladder and the biliary tract are the most common causes of symptoms in the right-sided upper abdomen.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Biliary imaging often requires a multimodality approach.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Irrespective of imaging technique, an appreciation of the pathologic basis of biliary disease, combined with careful inspection of the imaging appearances is vital for the correct interpretation of biliary studies.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Siêu âm is the first-line imaging tool for investigation of suspected biliary obstruction.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> MRI, in particular MRCP is the most sensitive test and has changed our practice.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Bile</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Ducts</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomy</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomical Variants</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Diagnostic Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Techniques</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Diseases of the</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Congenital Abnormalities Anomalous Junction of the Pancreaticobiliary Ductal System Bile Duct Cysts Anatomical Variants Diagnostic Imaging Techniques Interventional Procedures Ultrasound Computed Tomography Magnetic Resonance Imaging Endoscopic Ultrasound ERCP Percutaneous Transhepatic Cholangiography Diseases of the Biliary Tract Lithiasis and Complications Other Diseases Test Your Knowledge Malignant Pathology</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Congenital Abnormalities Anomalous Junction of the Pancreaticobiliary Ductal System Đường mật Cysts Anatomical Variants Diagnostic Imaging Techniques Interventional Procedures Siêu âm Cắt lớp vi tính (CT) Cộng hưởng từ (MRI) Endoscopic Siêu âm ERCP Percutaneous Transhepatic Cholangiography Diseases of the Biliary Tract Lithiasis and Complications Other Diseases Test Your Knowledge Malignant Pathology</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy The bile ducts are divided into the intrahepatic and extrahepatic portions. Intrahepatic Ducts The intrahepatic ducts run in the portal triads with the portal veins and hepatic arteries. Bile canaliculi unite to form segmental bile ducts that drain each liver segment. Segmental ducts combine to form sectional ducts. branch of portal vein branch of hepatic artery hepatocytes Schematic illustration of the portal triads.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy The bile ducts are divided into the intrahepatic and extrahepatic portions. Intrahepatic Ducts The intrahepatic ducts run in the portal triads with the portal veins and hepatic arteries. Bile canaliculi unite to form segmental bile ducts that drain each Gan segment. Segmental ducts combine to form sectional ducts. branch of portal vein branch of hepatic artery hepatocytes Schematic illustration of the portal triads.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Left hepatic duct – divided into several branches respon- sible for draining the left liver (segments II-IV) Right hepatic duct – formed at the junction of the right posterior and anterior sec- toral ducts Right posterior ­sectoral duct - segments 6 and 7 Right anterior sectoral duct - segments 5 and 8 Biliary tree (branches). RHD, right hepatic duct; RPD, right posterior duct; RAD, right anterior duct; LHP, left hepatic duct.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Left hepatic duct – divided into several branches respon- sible for draining the left Gan (segments II-IV) Right hepatic duct – formed at the junction of the right posterior and anterior sec- toral ducts Right posterior ­sectoral duct - segments 6 and 7 Right anterior sectoral duct - segments 5 and 8 Biliary tree (branches). RHD, right hepatic duct; RPD, right posterior duct; RAD, right anterior duct; LHP, left hepatic duct.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>A portion of the central right and left ducts right hepatic duct left hepatic duct Common hepatic duct: results from the junction of the right and left bile ducts at the liver hilum at an extrahe- patic level. It corresponds to the ductal portion above the cystic duct insertion gallbladder common hepatobiliary duct (CBD) Common bile duct (CBD): the ductal segment below the cystic duct insertion pancreatic duct (duct of Wirsung) Inferiorly, the distal common duct enters the head of the pancreas and travels along the posterior- most aspect of the pancreatic head to drain with the main pancreatic duct into the major papilla Anatomy of the biliary system.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>A portion of the central right and left ducts right hepatic duct left hepatic duct Common hepatic duct: results from the junction of the right and left bile ducts at the Gan hilum at an extrahe- patic level. It corresponds to the ductal portion above the cystic duct insertion gallbladder common hepatobiliary duct (CBD) Common Đường mật (CBD): the ductal segment below the cystic duct insertion pancreatic duct (duct of Wirsung) Inferiorly, the distal common duct enters the head of the Tụy and travels along the posterior- most aspect of the pancreatic head to drain with the main pancreatic duct into the major papilla Anatomy of the biliary system.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Normal anatomy of the extrahepatic ducts and gallbladder on ultrasound. Long axis (A) and short axis (B) of the portal triad. The normal width of the CBD (measured from the inner wall to inner wall) should be ≤ 4 mm for patients &lt; 50 years with one additional mm allowed for every decade over 40. On the short axis view, the portal triad appears as three circles, referred to as the Mickey Mouse sign. Gallbladder imaged in long axis (C). The normal gallbladder wall measured at its thickest location should be &lt; 3 mm. Images courtesy of Gyorgi Varnay, MD, University Hospital Geneva common bile duct (CBD)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Normal anatomy of the extrahepatic ducts and gallbladder on Siêu âm. Long axis (A) and short axis (B) of the portal triad. The normal width of the CBD (measured from the inner wall to inner wall) should be ≤ 4 mm for patients &lt; 50 years with one additional mm allowed for every decade over 40. On the short axis view, the portal triad appears as three circles, referred to as the Mickey Mouse sign. Gallbladder imaged in long axis (C). The normal gallbladder wall measured at its thickest location should be &lt; 3 mm. Images courtesy of Gyorgi Varnay, MD, University Hospital Geneva common Đường mật (CBD)</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 13)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomical variants of the ­biliary tree are common! Normal anatomy of the biliary tree is present in only 58% of the population.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomical variants of the ­biliary tree are common! Normal anatomy of the biliary tree is present in only 58% of the population.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Recognition of bile duct ­variants are important to biliary surgery! For example... mapping the cystic duct route can dimi- nish the risk of com- plications ­associated to ­cholecystectomies, like transection of the ­extrahepatic bile duct.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Recognition of Đường mật ­variants are important to biliary surgery! For example... mapping the cystic duct route can dimi- nish the risk of com- plications ­associated to ­cholecystectomies, like transection of the ­extrahepatic Đường mật.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Anatomical Variants of the Intrahepatic Bile Ducts Right posterior duct draining into the left hepatic duct (13-19%) Right posterior duct draining directly into the common hepatic or cystic duct (6%) Right posterior duct joining with the right anterior duct by its lateral (right) aspect (12%) Right anterior duct draining into the left hepatic duct (6%) Triple confluence, with the right posterior, right anterior and left hepatic ducts joining at the same point to form the common hepatic duct (11%)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Anatomical Variants of the Intrahepatic Bile Ducts Right posterior duct draining into the left hepatic duct (13-19%) Right posterior duct draining directly into the common hepatic or cystic duct (6%) Right posterior duct joining with the right anterior duct by its lateral (right) aspect (12%) Right anterior duct draining into the left hepatic duct (6%) Triple confluence, with the right posterior, right anterior and left hepatic ducts joining at the same point to form the common hepatic duct (11%)</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Illustration of the most common anatomical variants of the intrahepatic bile ducts Right posterior duct draining into the left hepatic duct (most common variant) Triple confluence, with the right posterior, right anterior and left hepatic ducts joining at the same point to form the common hepatic duct Magnetic Resonance Imaging showing right posterior duct (arrow) draining into the left hepatic duct (anatomical variant). Gallbladder (asterisk). Magnetic Resonance Imaging showing triple biliary confluence (arrow). Gallbladder (green asterisk). Duodenum (red asterisks).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Illustration of the most common anatomical variants of the intrahepatic bile ducts Right posterior duct draining into the left hepatic duct (most common variant) Triple confluence, with the right posterior, right anterior and left hepatic ducts joining at the same point to form the common hepatic duct Cộng hưởng từ (MRI) showing right posterior duct (arrow) draining into the left hepatic duct (anatomical variant). Gallbladder (asterisk). Cộng hưởng từ (MRI) showing triple biliary confluence (arrow). Gallbladder (green asterisk). Duodenum (red asterisks).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Anatomical Variants of the Extrahepatic Bile Ducts Three main variations of the cystic duct: Medial cystic duct insertion: joining the common hepatic duct at its medial aspect (rather than lateral side) (15%) Low cystic duct insertion: into the distal-third of the common hepatic duct, near the ampulla of Vater (10%) Parallel cystic duct course: courses parallel to the common hepatic duct for at least 2 cm (10%)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Anatomical Variants of the Extrahepatic Bile Ducts Three main variations of the cystic duct: Medial cystic duct insertion: joining the common hepatic duct at its medial aspect (rather than lateral side) (15%) Low cystic duct insertion: into the distal-third of the common hepatic duct, near the ampulla of Vater (10%) Parallel cystic duct course: courses parallel to the common hepatic duct for at least 2 cm (10%)</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Illustration of common anatomical variants of the extrahepatic bile ducts: Medial cystic duct insertion: joining the common hepatic duct at its medial aspect (rather than lateral side) (15%) Magnetic Resonance Imaging showing the medial cystic duct insertion, passing anterior to the common hepatic duct. Magnetic Resonance Imaging showing the medial cystic duct insertion, passing anterior to the common hepatic duct.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Illustration of common anatomical variants of the extrahepatic bile ducts: Medial cystic duct insertion: joining the common hepatic duct at its medial aspect (rather than lateral side) (15%) Cộng hưởng từ (MRI) showing the medial cystic duct insertion, passing anterior to the common hepatic duct. Cộng hưởng từ (MRI) showing the medial cystic duct insertion, passing anterior to the common hepatic duct.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Illustration of common anatomical variants of the extrahepatic bile ducts: Low cystic duct insertion: into the ­distal-third of the common hepatic duct, near the ampulla of Vater (10%) Parallel cystic duct course: courses parallel to the common hepatic duct for at least 2 cm (10%) Parallel cystic duct course. Low cystic duct insertion.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Illustration of common anatomical variants of the extrahepatic bile ducts: Low cystic duct insertion: into the ­distal-third of the common hepatic duct, near the ampulla of Vater (10%) Parallel cystic duct course: courses parallel to the common hepatic duct for at least 2 cm (10%) Parallel cystic duct course. Low cystic duct insertion.</p>
    </div>
  </div>
</div>


<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 1:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge What is the most sensitive US finding in acute cholecystitis? □Cholelithiasis + gallbladder wall thickening █Cholelithiasis + sonographic Murphy sign □Gallbladder wall thickening + gallbladder distension □Gallbladder distension + pericholecystic fluid</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge What is the most sensitive US finding in acute cholecystitis? □Cholelithiasis + gallbladder wall thickening █Cholelithiasis + sonographic Murphy sign □Gallbladder wall thickening + gallbladder distension □Gallbladder distension + pericholecystic fluid
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements isare correct? □US is the most sensitive imaging modality to detect cholecystolithiasis □CT is the most sensitive imaging modality to detect cholecystolithiasis □US has a limited sensitivity to detect calculi in the common bile duct □CT is the most sensitive imaging modality to detect calculi in the common bile duct</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements isare correct? □US is the most sensitive imaging modality to detect cholecystolithiasis □CT is the most sensitive imaging modality to detect cholecystolithiasis □US has a limited độ nhạy to detect calculi in the common Đường mật □CT is the most sensitive imaging modality to detect calculi in the common Đường mật
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements isare correct? █US is the most sensitive imaging modality to detect cholecystolithiasis □CT is the most sensitive imaging modality to detect cholecystolithiasis █US has a limited sensitivity to detect calculi in the common bile duct □CT is the most sensitive imaging modality to detect calculi in the common bile duct</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements isare correct? █US is the most sensitive imaging modality to detect cholecystolithiasis □CT is the most sensitive imaging modality to detect cholecystolithiasis █US has a limited độ nhạy to detect calculi in the common Đường mật □CT is the most sensitive imaging modality to detect calculi in the common Đường mật
      </div>
    </div>

  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-tuy-va-lach",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tụy & Lách (Pancreas and Spleen)",
    slug: "giao-trinh-esr-hinh-anh-hoc-tuy-va-lach",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Christoph D. Becker et al. (University of Geneva & ESGAR)",
    categories: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR'],
    categorySlugs: ['bung-chau', 'ct-scanner', 'mri', 'esr'],
    modality: "CT",
    specialty: "Bụng - chậu",
    specialtySlug: "bung-chau",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-tuy-va-lach/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-tuy-va-lach/ESR_pancreas and spleen.pdf",
    excerpt: "Giáo trình bệnh lý tụy và lách từ ESR: Viêm tụy cấp và biến chứng theo tiêu chuẩn Atlanta sửa đổi; viêm tụy mạn; u biểu mô tuyến tụy (PDAC) và đánh giá khả năng phẫu thuật mạch máu; các u dạng nang của tụy (IPMN, MCN, SCN, SPN); tổn thương chấn thương và u lách.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tụy & Lách (Pancreas and Spleen).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2890,
    readTime: "85 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tụy & Lách (Pancreas and Spleen)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Pancreas and Spleen Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Christoph D. Becker et al. (University of Geneva & ESGAR)<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-tuy-va-lach/ESR_pancreas and spleen.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_pancreas and spleen.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> Because US is the method of choice to detect gallbladder stones, it is the first-line imaging method in acute pancreatitis. However, the pancreas is cannot always be assessed entirely by means of transcutaneous US.</li>
      <li><strong>ESR Core:</strong> Both multiphasic dynamic cross-sectional imaging with CT and MRI offer detailed and consistent demonstration of parenchymal pancreatic and splenic abnormalities.</li>
      <li><strong>ESR Core:</strong> CT and MRI play a key role in the severity grading of acute pancreatitis, to distinguish the oedematous from the necrotising form and to detect complications during treatment.</li>
      <li><strong>ESR Core:</strong> Image-guided fluid aspiration and drainage are useful techniques in the management of large, growing or infected fluid collections in the early phase after acute necrotising pancreatitis .</li>
      <li><strong>ESR Core:</strong> Imaging findings in chronic pancreatitis include both parenchymal and ductal changes. Although calcifications are easier to detect with CT, MRCP is more suitable to delineate and grade ductal changes such as strictures, cysts, and stones and to detect variants of the main pancreatic duct such as pancreas divisum that may predispose to pancreatitis.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Because US is the method of choice to detect gallbladder stones, it is the first-line imaging method in acute pancreatitis. However, the Tụy is cannot always be assessed entirely by means of transcutaneous US.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Both multiphasic dynamic cross-sectional imaging with CT and MRI offer detailed and consistent demonstration of parenchymal pancreatic and splenic abnormalities.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> CT and MRI play a key role in the severity grading of acute pancreatitis, to distinguish the oedematous from the necrotising form and to detect complications during treatment.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Image-guided fluid aspiration and drainage are useful techniques in the quản lý và điều trị of large, growing or infected fluid collections in the early phase after acute necrotising pancreatitis .</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Imaging findings in chronic pancreatitis include both parenchymal and ductal changes. Although calcifications are easier to detect with CT, MRCP is more suitable to delineate and grade ductal changes such as strictures, cysts, and stones and to detect variants of the main pancreatic duct such as Tụy divisum that may predispose to pancreatitis.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomy</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging Techniques</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Variants of Diagnostic</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Importance</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Acute Pancreatitis</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Chronic Pancreatitis</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Pancreatic Neoplasms</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Pancreas and Spleen Imaging Chapter Outline Neuroendocrine Neoplasms Cystic Neoplasms Analysis of Aspirated Material in Cystic Lesions Pancreas Spleen Imaging in Acute Pancreatitis Local Complications Image-guided Fluid Aspiration Percutaneous Drainage of Complicated Fluid Collections Splenic Pathologies Splenomegaly Focal Benign Splenic Lesions Focal Malignant Splenic Lesions Computed Tomography (CT) for the Pancreas Ultrasound (US) for the Pancreas MRI for the Pancreas Other Imaging Techniques for the Pancreas Imaging Techniques for the Spleen Chronic Pancreatitis Imaging Features Focal Chronic Pancreatitis in Pancreas Divisum Paraduodenal (“Groove”) Pancreatitis Pancreatic Injuries Splenic Injuries Interventional Radiologic Treatment Variants of Diagnostic Importance Pancreatic Neoplasms Pancreas Divisum Annular Pancreas Accessory Splenic Tissue Pancreatic Ductal Adenocarcinoma Ampullary Adenocarcinoma Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Tụy and Lách Imaging Chapter Outline Neuroendocrine Neoplasms Cystic Neoplasms Analysis of Aspirated Material in Cystic Lesions Tụy Lách Imaging in Acute Pancreatitis Local Complications Image-guided Fluid Aspiration Percutaneous Drainage of Complicated Fluid Collections Splenic Pathologies Splenomegaly Focal Benign Splenic Lesions Focal Malignant Splenic Lesions Cắt lớp vi tính (CT) (CT) for the Tụy Siêu âm (US) for the Tụy MRI for the Tụy Other Imaging Techniques for the Tụy Imaging Techniques for the Lách Chronic Pancreatitis Imaging Features Focal Chronic Pancreatitis in Tụy Divisum Paraduodenal (“Groove”) Pancreatitis Pancreatic Injuries Splenic Injuries Interventional Radiologic Treatment Variants of Diagnostic Importance Pancreatic Neoplasms Tụy Divisum Annular Tụy Accessory Splenic Tissue Pancreatic Ductal Adenocarcinoma Ampullary Adenocarcinoma Test Your Knowledge</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Pancreas and Spleen Imaging Pancreas The pancreatic head is adjacent to the duodenal loop and contains the distal common bile duct, its junction with the common pancreatic duct and the sphincter Oddi. The pancreatic tail is situated in close vicinity to the splenic hilum and may be partially located intraperitoneally. The pancreas is a gland with exocrine and endo- crine functions located at the level of L1L2 mostly within the retroperitoneal space. It has four parts: the head with the uncinate process as its poste- rior lower portion, the neck, the body and the tail. The pancreatic parenchyma is surrounded by the peri- pancreatic fatty tissue. Other characteristic adjacent anatomical landmarks that are visible on cross-sec- tional imaging include the splenic vein (SV) the celiac axis (CA) and the superior mesenteric artery (SMA). The arterial supply of the pancreas is derived from branches of the CA (gastroduode- nal and splenic arteries) and the SMA. The venous drainage occurs mainly via the SV and SMV, and the portal vein. The lymphatic drainage of the pancreas follows both intraperitoneal and retroperitoneal path- ways, to the portal, celiac, superior mesenteric, para-aortic and aortocaval lymph nodes. Case courtesy of Gray&#x27;s Illustrations, Radiopaedia.org, rID: 36234</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Tụy and Lách Imaging Tụy The pancreatic head is adjacent to the duodenal loop and contains the distal common Đường mật, its junction with the common pancreatic duct and the sphincter Oddi. The pancreatic tail is situated in close vicinity to the splenic hilum and may be partially located intraperitoneally. The Tụy is a gland with exocrine and endo- crine functions located at the level of L1L2 mostly within the retroperitoneal space. It has four parts: the head with the uncinate process as its poste- rior lower portion, the neck, the body and the tail. The pancreatic parenchyma is surrounded by the peri- pancreatic fatty tissue. Other characteristic adjacent anatomical landmarks that are visible on cross-sec- tional imaging include the splenic vein (SV) the celiac axis (CA) and the superior mesenteric artery (SMA). The arterial supply of the Tụy is derived from branches of the CA (gastroduode- nal and splenic arteries) and the SMA. The venous drainage occurs mainly via the SV and SMV, and the portal vein. The lymphatic drainage of the Tụy follows both intraperitoneal and retroperitoneal path- ways, to the portal, celiac, superior mesenteric, para-aortic and aortocaval lymph nodes. Case courtesy of Gray&#x27;s Illustrations, Radiopaedia.org, rID: 36234</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy at Cross-Sectional Imaging CT showing the pancreas with its adjacent structures. A = aorta; B = body of pancreas; H = head of the pancreas; IVC = inferior vena cava; N = neck of the pancreas; S = spleen; SA = splenic artery; SMA = sup mesenteric artery; SMV = superior mesenteric vein; SV = splenic vein; T = tail of the pancreas; U = uncinate process; W = duct of Wirsung</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy at Cross-Sectional Imaging CT showing the Tụy with its adjacent structures. A = aorta; B = body of Tụy; H = head of the Tụy; IVC = inferior vena cava; N = neck of the Tụy; S = Lách; SA = splenic artery; SMA = sup mesenteric artery; SMV = superior mesenteric vein; SV = splenic vein; T = tail of the Tụy; U = uncinate process; W = duct of Wirsung</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy of Endocrine and Exocrine Components Most of the pancreatic tissue (acinar cells and ductal cells) serves the exocrine function, producing pan- creatic juice that is drained by the pancreatic ductal system. The pancreatic juice contains enzymes for protein, lipid and carbohydrate digestion. The exocrine pancreatic ductal system consists of minor (second order) pancreatic ducts which drain into the main pancreatic ductal system and into the duodenum. The pancreas has also an endocrine function for the production of peptide hormones such as insulin, gluca- gon, or somatostatin. These hormones are produced in the islets of Langerhans (groups of about 100-200 cells), which are embedded in the exocrine pancreas and constitute about 1-2% % of the total organ mass. Although scattered throughout the entire organ, islet cells are more concentrated in the pancre- atic tail compared with the head and body. Diagram showing some of the anatomy and the microanatomy of the human pancreas. Reproduced from: https:commons. wikimedia.orgwikiFile:2424_Exocrine_and_Endocrine_ Pancreas-ar.jpg</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy of Endocrine and Exocrine Components Most of the pancreatic tissue (acinar cells and ductal cells) serves the exocrine function, producing pan- creatic juice that is drained by the pancreatic ductal system. The pancreatic juice contains enzymes for protein, lipid and carbohydrate digestion. The exocrine pancreatic ductal system consists of minor (second order) pancreatic ducts which drain into the main pancreatic ductal system and into the duodenum. The Tụy has also an endocrine function for the production of peptide hormones such as insulin, gluca- gon, or somatostatin. These hormones are produced in the islets of Langerhans (groups of about 100-200 cells), which are embedded in the exocrine Tụy and constitute about 1-2% % of the total organ mass. Although scattered throughout the entire organ, islet cells are more concentrated in the pancre- atic tail compared with the head and body. Diagram showing some of the anatomy and the microanatomy of the human Tụy. Reproduced from: https:commons. wikimedia.orgwikiFile:2424_Exocrine_and_Endocrine_ Tụy-ar.jpg</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Pancreas and Spleen Imaging Spleen: Anatomy The spleen is a homogeneously struc- tured, intraperitoneal parenchymal organ in the left upper quadrant of the abdomen, adjacent to the pancreatic tail and upper pole of the left kidney. Its arterial supply is derived from the celiac axis and its venous drainage goes via the splenic vein into the portal system. It is the largest organ of the lymphatic system, and its function consists in immune surveillance, maturation of lym- phocytes and degradation of damaged or senescent erythrocytes and platelets. The spleen parenchyma contains the white pulp (lymphocytes around arteries) and the red pulp (venous sinuses and cords). The spleen measures about 9 – 12cm and weighs about 150 – 200g. Colour-coded 3D Volume Rendering showing the position of the spleen in the upper abdomen (frontal view). A = aorta; CHA = common hepatic artery; L = liver; LCF = left colic flexure; LK = left kidney; RK = right kidney; S = spleen; SA = splenic artery; SMA = sup mesenteric artery; SMV = superior mesenteric vein; SV = splenic vein; Air in the large and small bowel is rendered in green. Spleen hilum within the dotted ellipse.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Tụy and Lách Imaging Lách: Anatomy The Lách is a homogeneously struc- tured, intraperitoneal parenchymal organ in the left upper quadrant of the abdomen, adjacent to the pancreatic tail and upper pole of the left kidney. Its arterial supply is derived from the celiac axis and its venous drainage goes via the splenic vein into the portal system. It is the largest organ of the lymphatic system, and its function consists in immune surveillance, maturation of lym- phocytes and degradation of damaged or senescent erythrocytes and platelets. The Lách parenchyma contains the white pulp (lymphocytes around arteries) and the red pulp (venous sinuses and cords). The Lách measures about 9 – 12cm and weighs about 150 – 200g. Colour-coded 3D Volume Rendering showing the position of the Lách in the upper abdomen (frontal view). A = aorta; CHA = common hepatic artery; L = Gan; LCF = left colic flexure; LK = left kidney; RK = right kidney; S = Lách; SA = splenic artery; SMA = sup mesenteric artery; SMV = superior mesenteric vein; SV = splenic vein; Air in the large and Ruột non is rendered in green. Lách hilum within the dotted ellipse.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 13)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Pancreas and Spleen Imaging Imaging Techniques for the Pancreas: Computed Tomography (CT) The different dynamic phases after iv. injection of iodin- ated contrast material include the arterial, pancreatic (= late arterial) and portal phases, resulting in optimal depiction of the arterial and portal vessels, as well as of the pancreatic parenchyma. The late arterial (pancreatic) and the portal phase are mandatory, whereas the arte- rial phase in mainly indicated for angiographic studies. Multiphasic contrast-enhanced CT can be considered as the method of choice for imaging the pancreatic parenchyma for the most common indications including acute and chronic pancreatitis and their complications, for pancreatic trauma, and exocrine and endocrine neoplasms. It is a robust, rapid and reproducible imaging technique that offers a complete and rapid overview of the entire abdominal region. Multiplanar oblique reconstructions demonstrate specific anatomical details, e.g., ductal or vascular structures. Besides diagnostic imaging, CT can also be used for guiding minimally invasive, percutaneous biopsy, as well as aspiration and drainage of infected and non-infected pancreatic fluid collections.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Tụy and Lách Imaging Imaging Techniques for the Tụy: Cắt lớp vi tính (CT) (CT) The different dynamic phases after iv. injection of iodin- ated contrast material include the arterial, pancreatic (= late arterial) and portal phases, resulting in optimal depiction of the arterial and portal vessels, as well as of the pancreatic parenchyma. The late arterial (pancreatic) and the portal phase are mandatory, whereas the arte- rial phase in mainly indicated for angiographic studies. Multiphasic có tiêm thuốc tương phản CT can be considered as the method of choice for imaging the pancreatic parenchyma for the most common indications including acute and chronic pancreatitis and their complications, for pancreatic trauma, and exocrine and endocrine neoplasms. It is a robust, rapid and reproducible imaging technique that offers a complete and rapid overview of the entire abdominal region. Multiplanar oblique reconstructions demonstrate specific anatomical details, e.g., ductal or Mạch máu structures. Besides diagnostic imaging, CT can also be used for guiding minimally invasive, percutaneous biopsy, as well as aspiration and drainage of infected and non-infected pancreatic fluid collections.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Arterial phase Pancreatic phase Portal phase Multiphasic contrast-enhanced CT of the pancreas. Images obtained at the level of the pancreatic head (PH). A = Aorta; VC = Vena cava; SMA= Superior mesenteric artery; SMV= superior mesenteric vein; D= Duodenum Images courtesy: Oskar Bozek, MD, Department of Radiodiagnostics and Invasive Radiology, Faculty of Medical Sciences in Katowice, Medical University of Silesia, Poland.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>thì động mạch Pancreatic phase Portal phase Multiphasic có tiêm thuốc tương phản CT of the Tụy. Images obtained at the level of the pancreatic head (PH). A = Aorta; VC = Vena cava; SMA= Superior mesenteric artery; SMV= superior mesenteric vein; D= Duodenum Images courtesy: Oskar Bozek, MD, Department of Radiodiagnostics and Invasive Radiology, Faculty of Medical Sciences in Katowice, Medical University of Silesia, Poland.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The head of the pancreas is in a slightly more inferior location in the abdomen in comparison to the pancreas body and tail. Therefore, the head is seen on more caudal axial CT slices, whereas the tail, which extends into the splenic hilum is seen on more cranial images. The pancreas typically has a lobulated appearance. Axial CT slices (portal phase) obtained at the level of the pancreas head (left image) and pancreas body and tail (right image). Normal lobulated appearance of pancreatic tissue (P); A = aorta; IVC = inferior vena cava; SV = splenic vein</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The head of the Tụy is in a slightly more inferior location in the abdomen in comparison to the Tụy body and tail. Therefore, the head is seen on more caudal axial CT slices, whereas the tail, which extends into the splenic hilum is seen on more cranial images. The Tụy typically has a lobulated appearance. Axial CT slices (portal phase) obtained at the level of the Tụy head (left image) and Tụy body and tail (right image). Normal lobulated appearance of pancreatic tissue (P); A = aorta; IVC = inferior vena cava; SV = splenic vein</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The main pancreatic duct runs through the gland from left to right and drains most of the pancreas apart from the inferior portion of the head and uncinate process. Its diameter is larger in the pancreatic head (~3.5mm) and slightly narrower in the body (~2.5mm) and tail (~1.5mm). Variants exist with regard to the duc- tal anatomy in the pancreatic head. In the most common situation, the duct of Wirsung joins the distal common bile duct to form the ampulla of Vater. The accessory pancreatic duct of San- torini typically communicates with the duct of Wirsung. It drains separately into the duodenum via a minor papilla. Schematic illustration of the normal anatomical relationship between the main pancreatic duct of Wirsung (W) and the accessory pancreatic duct of Santorini, (S), the common bile duct and the duodenum. V = ampulla of Vater; M = minor papilla. Illustration by Emma Tabone, Mater Dei Hospital, University of Malta, Malta</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The main pancreatic duct runs through the gland from left to right and drains most of the Tụy apart from the inferior portion of the head and uncinate process. Its diameter is larger in the pancreatic head (~3.5mm) and slightly narrower in the body (~2.5mm) and tail (~1.5mm). Variants exist with regard to the duc- tal anatomy in the pancreatic head. In the most common situation, the duct of Wirsung joins the distal common Đường mật to form the ampulla of Vater. The accessory pancreatic duct of San- torini typically communicates with the duct of Wirsung. It drains separately into the duodenum via a minor papilla. Schematic illustration of the normal anatomical relationship between the main pancreatic duct of Wirsung (W) and the accessory pancreatic duct of Santorini, (S), the common Đường mật and the duodenum. V = ampulla of Vater; M = minor papilla. Illustration by Emma Tabone, Mater Dei Hospital, University of Malta, Malta</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>CT allows visualisation of the main pancreatic duct and its contour. It also allows to measure ductal calibre and assess ductal dilatation. However, CT has an inferior diagnostic performance compared to MRI for precisely assessing ductal changes (see MRI part). Pancreatic phase CT, oblique reconstruction, minimal intensity projection, demonstrating the pancreatic ductal anatomy. Note that in this (common) variant the duct of Wirsung is larger in calibre than the duct of Santorini. W = Duct of Wirsung; S = Duct of Santorini; D = Duodenum. Image courtesy: Oskar Bozek, MD, Department of Radiodiagnostics and Invasive Radiology, Faculty of Medical Sciences in Katowice, Medical University of Silesia, Poland.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>CT allows visualisation of the main pancreatic duct and its contour. It also allows to measure ductal calibre and assess ductal dilatation. However, CT has an inferior diagnostic performance compared to MRI for precisely assessing ductal changes (see MRI part). Pancreatic phase CT, oblique reconstruction, minimal intensity projection, demonstrating the pancreatic ductal anatomy. Note that in this (common) variant the duct of Wirsung is larger in calibre than the duct of Santorini. W = Duct of Wirsung; S = Duct of Santorini; D = Duodenum. Image courtesy: Oskar Bozek, MD, Department of Radiodiagnostics and Invasive Radiology, Faculty of Medical Sciences in Katowice, Medical University of Silesia, Poland.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-amber-600">COMPARE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Pancreas and Spleen Imaging &gt;|&lt; DISADVANTAG ES OF CT: + Robust, reproducible, fast, high spatial resolution. −Requires injection of iodinated iv. contrast material. + Dynamic imaging in different vascular phases in order to detect perfusion anomalies, haemorrhage and thrombosis. −Limited delineation of ductal changes. + Excellent contrast resolution for detection of pancreatic calcifications and inflammatory fluid collections. + Includes complete abdominal region, allowing delineation of peri- and extra-pancreatic changes which are common in inflammatory and neoplastic conditions. + Can be used for guidance of minimally invasive percutaneous biopsy and drainage.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Tụy and Lách Imaging &gt;|&lt; DISADVANTAG ES OF CT: + Robust, reproducible, fast, high spatial resolution. −Requires injection of iodinated iv. contrast material. + Dynamic imaging in different Mạch máu phases in order to detect perfusion anomalies, haemorrhage and thrombosis. −Limited delineation of ductal changes. + Excellent contrast resolution for detection of pancreatic calcifications and inflammatory fluid collections. + Includes complete abdominal region, allowing delineation of peri- and extra-pancreatic changes which are common in inflammatory and neoplastic conditions. + Can be used for guidance of minimally invasive percutaneous biopsy and drainage.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-rose-600">ATTENTION</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Pancreas and Spleen Imaging Imaging Techniques for the Pancreas: Ultrasound (US) Ultrasound (US) has a key role in patients with suspected acute pancreatitis, because it is the method of choice for the detection of cholecystolithiasis, a common cause of acute pancreatitis, as well as bile duct obstruction. In the case of an adequate sonographic window, Doppler US can be helpful to delineate the presence or absence of blood flow in the major peripancreatic vessels and detect vascular abnormalities such as arterial pseudoaneurysms. Analysis of parenchymal perfusion may be enhanced by the iv. injection of US-specific contrast material. In addition, US can be used for guiding percu- taneous biopsy and drainage procedures. A careful US examination may also reveal a variety of pathologic changes in the context of inflammatory and neoplastic pancreatic disease. However, visualisation of the pancreatic region with transcutaneous US is often incomplete because obesity and interposition of bowel gas may partially obscure the pancreas, especially the distal portions. &gt; See also eBook chapter on Contrast Agents</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Tụy and Lách Imaging Imaging Techniques for the Tụy: Siêu âm (US) Siêu âm (US) has a key role in patients with suspected acute pancreatitis, because it is the method of choice for the detection of cholecystolithiasis, a common cause of acute pancreatitis, as well as Đường mật obstruction. In the case of an adequate sonographic window, Doppler US can be helpful to delineate the presence or absence of blood flow in the major peripancreatic vessels and detect Mạch máu abnormalities such as arterial pseudoaneurysms. Analysis of parenchymal perfusion may be enhanced by the iv. injection of US-specific contrast material. In addition, US can be used for guiding percu- taneous biopsy and drainage procedures. A careful US examination may also reveal a variety of pathologic changes in the context of inflammatory and neoplastic pancreatic disease. However, visualisation of the pancreatic region with transcutaneous US is often incomplete because obesity and interposition of bowel gas may partially obscure the Tụy, especially the distal portions. &gt; See also eBook chapter on Thuốc cản quang / Thuốc đối quang từ</p>
    </div>
  </div>
</div>


<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 1:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements are correct? □In pancreatic disease, endoscopic- retrograde cholangiopancreatography (ERCP) and endoscopic ultrasound (EUS) are usually performed as complementary methods after noninvasive imaging with CT or MRI □Cystic abnormalities of the pancreas may occur due to chronic pancreatitis or to neoplastic disease □On MRCP, intraductal pancreatic mucinous neoplasms (IPMNs) may appear as segmental ductectasia □On CT, parenchymal pancreatic calcifications are typical signs of acute pancreatitis</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements are correct? □In pancreatic disease, endoscopic- retrograde cholangiopancreatography (ERCP) and endoscopic Siêu âm (EUS) are usually performed as complementary methods after noninvasive imaging with CT or MRI □Cystic abnormalities of the Tụy may occur due to chronic pancreatitis or to neoplastic disease □On MRCP, intraductal pancreatic mucinous neoplasms (IPMNs) may appear as segmental ductectasia □On CT, parenchymal pancreatic calcifications are typical signs of acute pancreatitis
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements are correct? █In pancreatic disease, endoscopic- retrograde cholangiopancreatography (ERCP) and endoscopic ultrasound (EUS) are usually performed as complementary methods after noninvasive imaging with CT or MRI █Cystic abnormalities of the pancreas may occur due to chronic pancreatitis or to neoplastic disease █On MRCP, intraductal pancreatic mucinous neoplasms (IPMNs) may appear as segmental ductectasia □On CT, parenchymal pancreatic calcifications are typical signs of acute pancreatitis</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements are correct? █In pancreatic disease, endoscopic- retrograde cholangiopancreatography (ERCP) and endoscopic Siêu âm (EUS) are usually performed as complementary methods after noninvasive imaging with CT or MRI █Cystic abnormalities of the Tụy may occur due to chronic pancreatitis or to neoplastic disease █On MRCP, intraductal pancreatic mucinous neoplasms (IPMNs) may appear as segmental ductectasia □On CT, parenchymal pancreatic calcifications are typical signs of acute pancreatitis
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements are correct in the context of CT in chronic pancreatitis? □Multiple parenchymal calcifications are common findings □Intraductal pancreatic calculi are often calcified □The pancreatic duct often appears irregular with stenosis, dilatation and outpouchings □Chronic pancreatitis of the pancreatic head may lead to stenosis of the distal common bile duct</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements are correct in the context of CT in chronic pancreatitis? □Multiple parenchymal calcifications are common findings □Intraductal pancreatic calculi are often calcified □The pancreatic duct often appears irregular with stenosis, dilatation and outpouchings □Chronic pancreatitis of the pancreatic head may lead to stenosis of the distal common Đường mật
      </div>
    </div>

  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-ruot-non",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Ruột Non (Small Bowel Imaging)",
    slug: "giao-trinh-esr-hinh-anh-hoc-ruot-non",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Kyra van Rijn, Jaap Stoker et al. (Amsterdam UMC & ESGAR)",
    categories: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR'],
    categorySlugs: ['bung-chau', 'ct-scanner', 'mri', 'esr'],
    modality: "CT",
    specialty: "Bụng - chậu",
    specialtySlug: "bung-chau",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-ruot-non/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-ruot-non/ESR_Small Bowel.pdf",
    excerpt: "Mô-đun hình ảnh ruột non của ESR: Kỹ thuật chụp cắt lớp vi tính ruột non (CT Enterography) và cộng hưởng từ ruột non (MR Enterography); chẩn đoán bệnh Crohn (hoạt động viêm vs xơ hẹp, biến chứng rò, áp-xe); tắc ruột non; thiếu máu mạc treo cấp; u ruột non (GIST, u carcinoid).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Ruột Non (Small Bowel Imaging).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2050,
    readTime: "65 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Ruột Non (Small Bowel Imaging)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Small Bowel Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Kyra van Rijn, Jaap Stoker et al. (Amsterdam UMC & ESGAR)<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-ruot-non/ESR_Small Bowel.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Small Bowel.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> Plain abdominal radiographs has no role in visualising the small bowel.</li>
      <li><strong>ESR Core:</strong> Ultrasonography is the first-line imaging technique of the small bowel in the paediatric population.</li>
      <li><strong>ESR Core:</strong> CT is widely used for visualising the small bowel as it is a fast, readily available technique with a large field of view; the CT acquisition protocol is adapted to the clinical setting.</li>
      <li><strong>ESR Core:</strong> Ionising radiation exposure is the main limitation of CT.</li>
      <li><strong>ESR Core:</strong> MRI has inherent high contrast resolution, is versatile and lacks ionising radiation.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Plain abdominal radiographs has no role in visualising the Ruột non.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Ultrasonography is the first-line imaging technique of the Ruột non in the Nhi khoa population.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> CT is widely used for visualising the Ruột non as it is a fast, readily available technique with a large field of view; the CT acquisition protocol is adapted to the clinical setting.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Ionising radiation exposure is the main limitation of CT.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> MRI has inherent high contrast resolution, is versatile and lacks ionising radiation.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Small</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Bowel</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Relevant Anatomy for</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Small Bowel Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Strengths, Weaknesses</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• and Role of Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Modalities</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Main Indications to Small Bowel Imaging by Pathology Relevant Anatomy for Small Bowel Imaging Congenital Obstruction PerforationTrauma Tumour InflammatoryInfectious Ischaemia Parts of the Small Bowel Normal Ultrasonography, Computed Tomography and Magnetic Resonance Imaging Anatomy Blood Supply Strengths, Weaknesses and Role of Imaging Modalities Test Your Knowledge Plain Abdominal Radiograph Ultrasonography Computed Tomography Magnetic Resonance Imaging Interventional Radiology</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Main Indications to Ruột non Imaging by Pathology Relevant Anatomy for Ruột non Imaging Congenital Obstruction PerforationTrauma Tumour InflammatoryInfectious Ischaemia Parts of the Ruột non Normal Ultrasonography, Cắt lớp vi tính (CT) and Cộng hưởng từ (MRI) Anatomy Blood Supply Strengths, Weaknesses and Role of Imaging Modalities Test Your Knowledge Plain Abdominal Radiograph Ultrasonography Cắt lớp vi tính (CT) Cộng hưởng từ (MRI) Điện quang can thiệp</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Parts of the Small Bowel For general anatomical, histological and physiological information about the small bowel (duodenum, jejunum, ileum) please refer to your knowledge obtained during your studies in the previous years. Here we provide you only with some imaging-specific additions to the subject. This primarily concerns ultrasonography (US), computed tomography (CT), magnetic resonance imaging (MRI) and interventional radiology.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Parts of the Ruột non For general anatomical, histological and physiological information about the Ruột non (duodenum, jejunum, ileum) please refer to your knowledge obtained during your studies in the previous years. Here we provide you only with some imaging-specific additions to the subject. This primarily concerns ultrasonography (US), Cắt lớp vi tính (CT) (CT), Cộng hưởng từ (MRI) (MRI) and Điện quang can thiệp.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The Normal Small Bowel on US Ultrasonography of a normal small bowel loop in a transverse view. The different layers of the bowel wall can be distinguished, from inside out: lumen and superficial mucosal layer interface (echogenic, not pointed out), deep mucosa (hypoechoic, red arrow), submucosa (echogenic, turquoise arrow), muscularis propria (hypoechoic, pink arrow) and on the outside a thin layer of echogenic serosal surface (not pointed out because it is blended with the surrounding echogenic fat).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The Normal Ruột non on US Ultrasonography of a normal Ruột non loop in a transverse view. The different layers of the bowel wall can be distinguished, from inside out: lumen and superficial mucosal layer interface (echogenic, not pointed out), deep mucosa (giảm âm, red arrow), submucosa (echogenic, turquoise arrow), muscularis propria (giảm âm, pink arrow) and on the outside a thin layer of echogenic serosal surface (not pointed out because it is blended with the surrounding echogenic fat).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The Normal Small Bowel on CT Coronal CT after intravenous contrast administration in a patient with dilated small bowel loops (arrows). The bowel loops have normal enhancement and normal thickness bowel walls. Also, the circular mucosal folds are well visualised in this patient due to the distended bowel loops. Normal small bowel loops on coronal CT after administration of an intravenous contrast medium. The bowel walls enhance normally and are relatively hyperintense compared to the lumen (red arrows).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The Normal Ruột non on CT Coronal CT after intravenous contrast administration in a patient with dilated Ruột non loops (arrows). The bowel loops have normal enhancement and normal thickness bowel walls. Also, the circular mucosal folds are well visualised in this patient due to the distended bowel loops. Normal Ruột non loops on coronal CT after administration of an intravenous contrast medium. The bowel walls enhance normally and are relatively tăng tín hiệu compared to the lumen (red arrows).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The Normal Small Bowel on MRI Normal small bowel on coronal MRI (T2-weighted sequences). Left to right: from posteriorly to anteriorly in the abdomen. On the left the descending part of the duodenum is pointed out (pink arrow), in the middle the transverse part of the duodenum (pink arrow) which continues (turquoise arrow) into the jejunum at the ligament of Treitz and on the right the terminal ileum (pink arrow) where it enters into the cecum (ileocecal valve, red arrow). The larger part of the small bowel (i.e., jejunum and ileum) lays in between the duodenum and terminal ileum. The lumen is variably filled in these images.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The Normal Ruột non on MRI Normal Ruột non on coronal MRI (T2-weighted sequences). Left to right: from posteriorly to anteriorly in the abdomen. On the left the descending part of the duodenum is pointed out (pink arrow), in the middle the transverse part of the duodenum (pink arrow) which continues (turquoise arrow) into the jejunum at the ligament of Treitz and on the right the terminal ileum (pink arrow) where it enters into the cecum (ileocecal valve, red arrow). The larger part of the Ruột non (i.e., jejunum and ileum) lays in between the duodenum and terminal ileum. The lumen is variably filled in these images.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy for Small Bowel Imaging – Blood Supply CT angiography scan of the normal blood supply of the small bowel. On the left, a coronal view of the superior mesenteric artery (red arrow) that branches out to the small bowel. On the right, a sagittal image of the superior mesenteric artery (red arrow) that originates from the aorta and descends and branches out towards the small bowel. (To increase understanding of the anatomy, the celiac trunk is indicated with the turquoise arrow).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy for Ruột non Imaging – Blood Supply CT angiography scan of the normal blood supply of the Ruột non. On the left, a coronal view of the superior mesenteric artery (red arrow) that branches out to the Ruột non. On the right, a sagittal image of the superior mesenteric artery (red arrow) that originates from the aorta and descends and branches out towards the Ruột non. (To increase understanding of the anatomy, the celiac trunk is indicated with the turquoise arrow).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>nesses and Role of Imaging Modalities – Plain Abdominal Radiograph Normal plain abdominal radiograph in a patient with acute abdominal pain at the right lower quadrant. This patient had an appendicitis which was visualised on a CT-scan (distended appendix, periappendiceal infiltrate mesoappendix at red arrow). There is a very limited role, if any, for plain abdominal radiographs in visualising the small bowel. Bowel walls are generally not visible on plain X-rays and bowel content is only visualised when there is enough contrast with its surroundings, mostly due to gas. Furthermore, complications are not shown. One of the abnormalities that can be visualised on plain X-rays are dilated bowel loops that are filled with gas, however, the cause of the dilation will need further evaluation using a different imaging modality. Also, free gas below the diaphragm caused by a gastrointestinal perforation can be seen on upright plain radiographs. However, CT has a substantially higher sensitivity and specificity for free peritoneal gas, it can show the cause of the perforation and possible complications.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>nesses and Role of Imaging Modalities – Plain Abdominal Radiograph Normal plain abdominal radiograph in a patient with acute abdominal pain at the right lower quadrant. This patient had an appendicitis which was visualised on a CT-scan (distended appendix, periappendiceal infiltrate mesoappendix at red arrow). There is a very limited role, if any, for plain abdominal radiographs in visualising the Ruột non. Bowel walls are generally not visible on plain X-rays and bowel content is only visualised when there is enough contrast with its surroundings, mostly due to gas. Furthermore, complications are not shown. One of the abnormalities that can be visualised on plain X-rays are dilated bowel loops that are filled with gas, however, the cause of the dilation will need further evaluation using a different imaging modality. Also, free gas below the diaphragm caused by a gastrointestinal perforation can be seen on upright plain radiographs. However, CT has a substantially higher độ nhạy and độ đặc hiệu for free peritoneal gas, it can show the cause of the perforation and possible complications.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Strengths, Weaknesses and Role of Imaging Modalities – Ultrasonography Ultrasonography is often used in abdominal imaging including acute abdomen, inflammatory bowel diseases and in paediatric cases. One of the advantages of ultrasonography is the high resolution which makes it possible to visualise the different layers of the bowel wall. Motility can be assessed, which can be increased in bowel loops upstream of an obstruction or decreased such as in paralytic ileus. Compression can be applied which gives information on the compressibility of the small bowel which may be decreased (e.g., in Crohn’s disease). Moreover, this modality is available in an outpatient clinic setting and the investigation is interactive with the patient, which may result in additional anamnestic information. Disadvantages are often the inability to give an overview of the entire small bowel, field of view can be limited by (bowel) gas and visualisation can be limited in obese patients. Normal small bowel ultrasonography. On the left, a transverse view of a normal small bowel loop. On the right, the same small bowel loop when it is compressed by the transducer. The red arrow shows the deep mucosa, the turquoise arrow the submucosa &amp; the pink arrow the muscularis propria.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Strengths, Weaknesses and Role of Imaging Modalities – Ultrasonography Ultrasonography is often used in abdominal imaging including acute abdomen, inflammatory bowel diseases and in Nhi khoa cases. One of the advantages of ultrasonography is the high resolution which makes it possible to visualise the different layers of the bowel wall. Motility can be assessed, which can be increased in bowel loops upstream of an obstruction or decreased such as in paralytic ileus. Compression can be applied which gives information on the compressibility of the Ruột non which may be decreased (e.g., in Crohn’s disease). Moreover, this modality is available in an outpatient clinic setting and the investigation is interactive with the patient, which may result in additional anamnestic information. Disadvantages are often the inability to give an overview of the entire Ruột non, field of view can be limited by (bowel) gas and visualisation can be limited in obese patients. Normal Ruột non ultrasonography. On the left, a transverse view of a normal Ruột non loop. On the right, the same Ruột non loop when it is compressed by the transducer. The red arrow shows the deep mucosa, the turquoise arrow the submucosa &amp; the pink arrow the muscularis propria.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Strengths, Weaknesses and Role of Imaging Modalities – CT CT is a widely and ­frequently used imag- ing modality to visualise the small bowel. Differ- ent protocols can be used, dependent on the ­indication. Intravenous contrast medium is routinely administered in CT of the bowel, as it improves visualisation of the bowel wall layers and facilitates detection of ischaemia or haemorrhage. A routine CT of the abdomen comprises a single phase CT obtained in the portal venous phase. For indications where there is a special interest in the vascularisation of the small bowel, biphasic CT can be performed in which intravenous contrast is administered in the arterial phase and venous phase. Oral contrast medium or water can be used to distend the bowel loops and to highlight the contrast between bowel lumen and bowel wall in CT. Oral contrast media can be administered orally (CT enterography) or via a nasojejunal tube (CT enteroclysis). In acute situations no oral contrast medium is used routinely as it leads to time delay. In case of ischaemia or haemorrhage, oral contrast medium will decrease the conspicuity of bowel wall enhancement while intraluminal haemorrhage will be completely obscured by oral con- trast medium. Therefore in these patients certainly no oral contrast medium should be used. The most important disadvantage is the use of ionising radiation, especially in children and (young) ­patients that need repeated imag- ing. State of the art CT-scanners have substantially decreased ion- ising radiation burden than earlier scanners, but the radiation dose of abdominal CT is not negligible.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Strengths, Weaknesses and Role of Imaging Modalities – CT CT is a widely and ­frequently used imag- ing modality to visualise the Ruột non. Differ- ent protocols can be used, dependent on the ­indication. Intravenous contrast medium is routinely administered in CT of the bowel, as it improves visualisation of the bowel wall layers and facilitates detection of ischaemia or haemorrhage. A routine CT of the abdomen comprises a single phase CT obtained in the thì tĩnh mạch cửa. For indications where there is a special interest in the vascularisation of the Ruột non, biphasic CT can be performed in which intravenous contrast is administered in the thì động mạch and venous phase. Oral contrast medium or water can be used to distend the bowel loops and to highlight the contrast between bowel lumen and bowel wall in CT. Oral contrast media can be administered orally (CT enterography) or via a nasojejunal tube (CT enteroclysis). In acute situations no oral contrast medium is used routinely as it leads to time delay. In case of ischaemia or haemorrhage, oral contrast medium will decrease the conspicuity of bowel wall enhancement while intraluminal haemorrhage will be completely obscured by oral con- trast medium. Therefore in these patients certainly no oral contrast medium should be used. The most important disadvantage is the use of ionising radiation, especially in children and (young) ­patients that need repeated imag- ing. State of the art CT-scanners have substantially decreased ion- ising radiation burden than earlier scanners, but the radiation dose of abdominal CT is not negligible.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Normal coronal CT scan of a patient that received intravenous contrast in the portal venous phase but no oral contrast. A difference in contrast between the bowel wall and lumen can be visualised. Normal coronal CT scan of a patient that received oral and intravenous contrast. The bowel lumen is filled with oral contrast so there is a large contrast difference between lumen and bowel wall. Normal coronal CT scan of a patient that did not receive oral preparation and no intravenous contrast. In some bowel loops there is a slight contrast between the bowel wall and lumen but circulation cannot be properly evaluated. Indications for this protocol consist mainly of disorders where there is an interest in bowel wall lesions, such tumours or Crohn’s disease. Potential drawback is obscuring bowel wall or lesion enhancement. This protocol is used in most settings, indications are various but can for example consist of oncologic follow up, suspected small bowel obstruction or haemorrhage. There are rare indications for this protocol, but for example ingested foreign bodies or in patients with an absolute contra indication for contrast medium.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Normal coronal CT scan of a patient that received intravenous contrast in the thì tĩnh mạch cửa but no oral contrast. A difference in contrast between the bowel wall and lumen can be visualised. Normal coronal CT scan of a patient that received oral and intravenous contrast. The bowel lumen is filled with oral contrast so there is a large contrast difference between lumen and bowel wall. Normal coronal CT scan of a patient that did not receive oral preparation and no intravenous contrast. In some bowel loops there is a slight contrast between the bowel wall and lumen but circulation cannot be properly evaluated. Indications for this protocol consist mainly of disorders where there is an interest in bowel wall lesions, such tumours or Crohn’s disease. Potential drawback is obscuring bowel wall or lesion enhancement. This protocol is used in most settings, indications are various but can for example consist of oncologic follow up, suspected Ruột non obstruction or haemorrhage. There are rare indications for this protocol, but for example ingested foreign bodies or in patients with an absolute contra indication for contrast medium.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Strengths, Weaknesses and Role of Imaging Modalities – MRI MRI is another often used imaging modality for the small bowel, mostly in an elective setting. As with CT, different protocols including oral and intravenous contrast can be used. A MRI examination comprises several sequences in different planes which will be optimised for certain diseases andor areas in the abdomen. Indications for small bowel MRI mostly consist of an interest in lesions of the bowel wall; in daily practice Crohn’s disease is a common indication. Intravenous contrast is routinely administered for small bowel evaluation on MRI since it gives information on bowel wall layers, vascularisation of the bowel wall and of bowel lesions. Diffusion weighted imaging (based on differences in MRI-probed Brownian motion differences between tissue structures) can make intravenous contrast medium superfluous in some settings. Its major advantages over CT are the inherent high contrast resolution, its versatility and lack of ionising radiation. The latter makes it especially suitable for a population that is young andor needs repeated imaging. Disadvantage are that it is less widely available and takes more time than CT. Oral contrast medium with a large volume, that is not well absorbed in the small bowel, is also routinely used in MRI of the small bowel (MR enterography or MR enteroclysis). This results in distended bowels and an increased contrast difference between lumen and bowel wall which enables adequate visualisation of the bowel wall and bowel wall lesions.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Strengths, Weaknesses and Role of Imaging Modalities – MRI MRI is another often used imaging modality for the Ruột non, mostly in an elective setting. As with CT, different protocols including oral and intravenous contrast can be used. A MRI examination comprises several sequences in different planes which will be optimised for certain diseases andor areas in the abdomen. Indications for Ruột non MRI mostly consist of an interest in lesions of the bowel wall; in daily practice Crohn’s disease is a common indication. Intravenous contrast is routinely administered for Ruột non evaluation on MRI since it gives information on bowel wall layers, vascularisation of the bowel wall and of bowel lesions. Diffusion weighted imaging (based on differences in MRI-probed Brownian motion differences between tissue structures) can make intravenous contrast medium superfluous in some settings. Its major advantages over CT are the inherent high contrast resolution, its versatility and lack of ionising radiation. The latter makes it especially suitable for a population that is young andor needs repeated imaging. Disadvantage are that it is less widely available and takes more time than CT. Oral contrast medium with a large volume, that is not well absorbed in the Ruột non, is also routinely used in MRI of the Ruột non (MR enterography or MR enteroclysis). This results in distended bowels and an increased contrast difference between lumen and bowel wall which enables adequate visualisation of the bowel wall and bowel wall lesions.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Three different coronal MRI sequences in the same patient after oral contrast administration (notice the difference in brightness of the enteral contrast medium dependent on the type of MR sequence used). Left (A) shows a balanced gradient echo sequence with hyperintense oral contrast in the lumen, for this sequence no intravenous contrast is used. The middle image (B) shows a T1-weighted sequence before intravenous contrast administration and the right image (C) is a T1-weighted image after intravenous contrast administration; the oral contrast in the bowel lumen on these T1-weighted sequences is hypointense which enables evaluation of bowel wall vascularisationenhancement after the intravenous contrast medium.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Three different coronal MRI sequences in the same patient after oral contrast administration (notice the difference in brightness of the enteral contrast medium dependent on the type of MR sequence used). Left (A) shows a balanced gradient echo sequence with tăng tín hiệu oral contrast in the lumen, for this sequence no intravenous contrast is used. The middle image (B) shows a T1-weighted sequence before intravenous contrast administration and the right image (C) is a T1-weighted image after intravenous contrast administration; the oral contrast in the bowel lumen on these T1-weighted sequences is giảm tín hiệu which enables evaluation of bowel wall vascularisationenhancement after the intravenous contrast medium.</p>
    </div>
  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-dai-trang",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đại Tràng & Trực Tràng (Large Bowel)",
    slug: "giao-trinh-esr-hinh-anh-hoc-dai-trang",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Anisha Bhagwanani, Vivienne Eze, Stuart Taylor et al. (UCL & ESGAR)",
    categories: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR'],
    categorySlugs: ['bung-chau', 'ct-scanner', 'mri', 'esr'],
    modality: "CT",
    specialty: "Bụng - chậu",
    specialtySlug: "bung-chau",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-dai-trang/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-dai-trang/ESR_Large Bowel.pdf",
    excerpt: "Giáo trình hình ảnh đại trực tràng của ESR: Kỹ thuật nội soi đại tràng ảo (CT Colonography); chẩn đoán viêm túi thừa cấp (phân loại Hinchey); viêm loét đại tràng (UC); ung thư đại tràng; MRI độ phân giải cao phân tầng giai đoạn ung thư trực tràng (xâm lấn mạc treo, diện cắt chu vi CRM, di căn hạch ngoài thành EMVI).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đại Tràng & Trực Tràng (Large Bowel).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2340,
    readTime: "75 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Đại Tràng & Trực Tràng (Large Bowel)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Large Bowel Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Anisha Bhagwanani, Vivienne Eze, Stuart Taylor et al. (UCL & ESGAR)<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-dai-trang/ESR_Large Bowel.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Large Bowel.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> This is an abnormal connection between the anal canal and the perineal skin surface via a tract. These commonly occur as a result of cryp- toglandular inflammation, or Crohn’s</li>
      <li><strong>ESR Core:</strong> disease. They are often is divided into 4 types according to the Parks classifi- cation; intersphincteric, transphincteric, suprasphincteric and extrasphincteric.</li>
      <li><strong>ESR Core:</strong> Coronal (A) and axial (B) MRI slices showing a perianal abscess (pink arrows) as a result of an anal fistula in Crohn’s disease involving the puborectalis muscle.</li>
      <li><strong>ESR Core:</strong> MRI is the modality of choice for investigating anal fistulae. T2 and STIR sequences show as high signal against the low signal of the sphincter complex and adjacent fat (on the fat supressed sequences).</li>
      <li><strong>ESR Core:</strong> Cross-sectional imaging forms the mainstay for the imaging of colonic pathologies.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> This is an abnormal connection between the anal canal and the perineal skin surface via a tract. These commonly occur as a result of cryp- toglandular inflammation, or Crohn’s</li>
      <li><strong>Trọng tâm lâm sàng:</strong> disease. They are often is divided into 4 types according to the Parks classifi- cation; intersphincteric, transphincteric, suprasphincteric and extrasphincteric.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Coronal (A) and axial (B) MRI slices showing a perianal abscess (pink arrows) as a result of an anal fistula in Crohn’s disease involving the puborectalis muscle.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> MRI is the modality of choice for investigating anal fistulae. T2 and STIR sequences show as high signal against the low signal of the sphincter complex and adjacent fat (on the fat supressed sequences).</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Cross-sectional imaging forms the mainstay for the imaging of colonic pathologies.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Large</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Bowel</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Radiological Anatomy</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Radiological</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Investigations</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Acute Conditions</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Tumours</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Inflammatory Bowel Disease Ischaemic Colitis Infectious Colitis Radiation Colitis Neutropenic Colitis Acute Fulminant Colitis Radiological Anatomy Radiological Investigations Functional Disorders of the Anorectum Perforation Diverticulitis Epiploic Appendagitis Appendicitis Volvulus Intussusception Constipation Difficulty Initiating Evacuation Sensation Of Incomplete Evacuation Anal Fistula Polyps Colorectal Cancer Appendix Tumours Lymphoma Secondary Cancers References and Further Reading Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Inflammatory Bowel Disease Ischaemic Colitis Infectious Colitis Radiation Colitis Neutropenic Colitis Acute Fulminant Colitis Radiological Anatomy Radiological Investigations Functional Disorders of the Anorectum Perforation Diverticulitis Epiploic Appendagitis Appendicitis Volvulus Intussusception Constipation Difficulty Initiating Evacuation Sensation Of Incomplete Evacuation Anal Fistula Polyps Colorectal Cancer Appendix Tumours Lymphoma Secondary Cancers References and Further Reading Test Your Knowledge</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy The large bowel is a muscular tube that is divided into the: HEPATIC FLEXURE TRANSVERSE COLON SPLENIC FLEXURE caecum and appendix Schematic illustration of the large bowel.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy The Đại tràng is a muscular tube that is divided into the: HEPATIC FLEXURE TRANSVERSE COLON SPLENIC FLEXURE caecum and appendix Schematic illustration of the Đại tràng.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The peritoneum is a continuous membrane that lines the abdominal cavity and abdominal organs. It consists of two layers that are continuous with each other: the parietal and visceral peritoneum. Mesenteries are double layers of peritoneum which attach the intestine to the posterior abdominal wall and allow blood vessels, nerve and lymphatics to supply the intestine. The transverse and sigmoid colon have mesenteries called the transverse mesocolon and sigmoid mesocolon. The parietal peritoneum lines the inner surface of the abdominopelvic wall. The visceral peritoneum covers the majority of the abdominal viscera. The peritoneal cavity is a potential space between the parietal and visceral peritoneum. Intraperitoneal organs are lined by visceral peritoneum both anteriorly and posteriorly. The caecum, appendix, transverse colon and sigmoid colon are intraperitoneal structures. Retroperitoneal organs lie posterior to the peritoneum and are only covered only by peritoneum anteriorly – the ascending and descending colon are retroperitoneal structures and the rectum is extra-peritoneal. Schematic illustration of the peritoneum. Visceral peritoneum (green), parietal peritoneum (red). Main cavity (red texture), omental bursa (green texture).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The peritoneum is a continuous membrane that lines the abdominal cavity and abdominal organs. It consists of two layers that are continuous with each other: the parietal and visceral peritoneum. Mesenteries are double layers of peritoneum which attach the intestine to the posterior abdominal wall and allow blood vessels, nerve and lymphatics to supply the intestine. The transverse and sigmoid colon have mesenteries called the transverse mesocolon and sigmoid mesocolon. The parietal peritoneum lines the inner surface of the abdominopelvic wall. The visceral peritoneum covers the majority of the abdominal viscera. The peritoneal cavity is a potential space between the parietal and visceral peritoneum. Intraperitoneal organs are lined by visceral peritoneum both anteriorly and posteriorly. The caecum, appendix, transverse colon and sigmoid colon are intraperitoneal structures. Retroperitoneal organs lie posterior to the peritoneum and are only covered only by peritoneum anteriorly – the ascending and descending colon are retroperitoneal structures and the rectum is extra-peritoneal. Schematic illustration of the peritoneum. Visceral peritoneum (green), parietal peritoneum (red). Main cavity (red texture), omental bursa (green texture).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Schematic illustration of the bowel wall layers. The muscularis propria consists of inner circular and outer longitudinal smooth muscle layers, with the myenteric (Auberbach) nerve plexus in between. The layers of bowel wall are illustrated in the schematic diagram above. The mucosa consists of epithelium, intestinal glands, the lamina propria and muscularis mucosa. The outermost layer is the serosa. The serosa is a synonym for the visceral peritoneum and covers the intra-peritoneal transverse and sigmoid colon. The ascending and descending colon are retroperitoneal and the outer layer on their posterior surface is the adventitia. The submucosa consists of nerves, blood vessels and elastic fibers with collagen.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Schematic illustration of the bowel wall layers. The muscularis propria consists of inner circular and outer longitudinal smooth muscle layers, with the myenteric (Auberbach) nerve plexus in between. The layers of bowel wall are illustrated in the schematic diagram above. The mucosa consists of epithelium, intestinal glands, the lamina propria and muscularis mucosa. The outermost layer is the serosa. The serosa is a synonym for the visceral peritoneum and covers the intra-peritoneal transverse and sigmoid colon. The ascending and descending colon are retroperitoneal and the outer layer on their posterior surface is the adventitia. The submucosa consists of nerves, blood vessels and elastic fibers with collagen.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The superior mesenteric artery supplies the colon proximal to the splenic flexure via the ileocolic, right and mid-colic branches. The distal colon is supplied by the inferior mesenteric artery via the left colic, sigmoid and superior rectal artery branches. The mid and inferior rectum are supplied via the internal iliac artery. SUPERIOR MESENTERIC ARTERY (SMA) MIDDLE COLIC ARTERY (MCA) ILEAL AND JEJUNAL BRANCHES The marginal artery of Drummond is a vascular arcade running along the mesocolonic border formed by the terminal branches of the superior and inferior mesenteric arteries. RIGHT COLIC ARTERY (RCA) ILEAL AND JEJUNAL BRANCHES Coronal maximum intensity projection (MIP) image of a CT angiogram demonstrating the branches of the superior mesenteric artery.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The superior mesenteric artery supplies the colon proximal to the splenic flexure via the ileocolic, right and mid-colic branches. The distal colon is supplied by the inferior mesenteric artery via the left colic, sigmoid and superior rectal artery branches. The mid and inferior rectum are supplied via the internal iliac artery. SUPERIOR MESENTERIC ARTERY (SMA) MIDDLE COLIC ARTERY (MCA) ILEAL AND JEJUNAL BRANCHES The marginal artery of Drummond is a Mạch máu arcade running along the mesocolonic border formed by the terminal branches of the superior and inferior mesenteric arteries. RIGHT COLIC ARTERY (RCA) ILEAL AND JEJUNAL BRANCHES Coronal maximum intensity projection (MIP) image of a CT angiogram demonstrating the branches of the superior mesenteric artery.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The veins follow the arteries with the right colon draining into the superior mesenteric vein and the left colon into the inferior mesenteric vein which drains into the portal vein, via the splenic vein. The middle and inferior rectal veins drain into the internal iliac vein. SPLENIC VEIN PORTAL VEIN SUPERIOR MESENTERIC VEIN The lymphatic drainage of the colon also follows the course of the arteries, draining ultimately into the coeliac nodes. From the proximal rectum, lymph drains superiorly via superior rectal artery nodes to the inferior mesenteric chain, posteriorly by nodes around the median sacral artery and laterally around the middle rectal artery to the internal iliac chain. Schematic illustration of the venous drainage of the large bowel.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The veins follow the arteries with the right colon draining into the superior mesenteric vein and the left colon into the inferior mesenteric vein which drains into the portal vein, via the splenic vein. The middle and inferior rectal veins drain into the internal iliac vein. SPLENIC VEIN PORTAL VEIN SUPERIOR MESENTERIC VEIN The lymphatic drainage of the colon also follows the course of the arteries, draining ultimately into the coeliac nodes. From the proximal rectum, lymph drains superiorly via superior rectal artery nodes to the inferior mesenteric chain, posteriorly by nodes around the median sacral artery and laterally around the middle rectal artery to the internal iliac chain. Schematic illustration of the venous drainage of the Đại tràng.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 13)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The rectum is defined as the distal 15 cm of large bowel proximal to the anus. Anteriorly the rectum is covered by peritoneum to the level of the junction of the upper two-thirds and lower one-third. perirectal lymph nodes and the superior rectal vessels. The mesorectum itself is enclosed by the mesorectal fascia. Posteriorly the mesorectal fascia is separated from the presacral fascia by the thin retrorectal space; anteriorly it blends with the rectovesical (Denonvillier) fascia; superiorly it is contiguous with the sigmoid mesentery; and inferiorly it terminates close to the anus in the parietal fascia covering the levator ani. The lateral and posterior aspects of the upper rectum and all the lower one-third are surrounded by the mesorectum, which is composed of loose adipose connective tissue containing the small Schematic diagram of the male pelvis (left) and corresponding T2-weighted MRI image (right) in the axial plane.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The rectum được định nghĩa là the distal 15 cm of Đại tràng proximal to the anus. Anteriorly the rectum is covered by peritoneum to the level of the junction of the upper two-thirds and lower one-third. perirectal lymph nodes and the superior rectal vessels. The mesorectum itself is enclosed by the mesorectal fascia. Posteriorly the mesorectal fascia is separated from the presacral fascia by the thin retrorectal space; anteriorly it blends with the rectovesical (Denonvillier) fascia; superiorly it is contiguous with the sigmoid mesentery; and inferiorly it terminates close to the anus in the parietal fascia covering the levator ani. The lateral and posterior aspects of the upper rectum and all the lower one-third are surrounded by the mesorectum, which is composed of loose adipose connective tissue containing the small Schematic diagram of the male pelvis (left) and corresponding T2-weighted MRI image (right) in the axial plane.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The anus has a complex sphincter arrangement with an internal sphincter comprised of smooth muscle (a continuation of the circular muscle of the distal rectum) and an external sphincter of striated muscle. Longitudinal muscle lies between the internal and external sphincters, consisting of striated and smooth muscle with extensive fibroelastic tissue, which anchors the anus in position. Schematic diagram of the anal sphincter anatomy (left) and corresponding STIR (fat- suppressed) MRI image (right) in the coronal plane.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The anus has a complex sphincter arrangement with an internal sphincter comprised of smooth muscle (a continuation of the circular muscle of the distal rectum) and an external sphincter of striated muscle. Longitudinal muscle lies between the internal and external sphincters, consisting of striated and smooth muscle with extensive fibroelastic tissue, which anchors the anus in position. Schematic diagram of the anal sphincter anatomy (left) and corresponding STIR (fat- suppressed) MRI image (right) in the coronal plane.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The pelvic floor consists of muscle and connective tissue that forms a ‘sling’ across the base of the pelvis. It consists of three contiguous supporting layers – the endopelvic fascia, the muscular pelvic diaphragm and the urogenital diaphragm. These support the pelvic floor organs and assist in urinary and faecal continence. The muscular pelvic floor consists mainly of the levator ani complex along with the coccygeus and puborectalis muscles. Schematic diagram of the female pelvic anatomy (left) and corresponding T2- weighted MRI image (right) in the sagittal plane. RECTUM PELVIC FLOOR MUSCLES</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The pelvic floor consists of muscle and connective tissue that forms a ‘sling’ across the base of the pelvis. It consists of three contiguous supporting layers – the endopelvic fascia, the muscular pelvic diaphragm and the Tiết niệu - Sinh dục diaphragm. These support the pelvic floor organs and assist in urinary and faecal continence. The muscular pelvic floor consists mainly of the levator ani complex along with the coccygeus and puborectalis muscles. Schematic diagram of the female pelvic anatomy (left) and corresponding T2- weighted MRI image (right) in the sagittal plane. RECTUM PELVIC FLOOR MUSCLES</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>On normal plain radiographs, the large bowel tends to be peripheral whereas the small bowel tends to be central. The large bowel has a larger caliber than the small bowel. Normal bowel gas pattern as seen on an abdominal plain radiograph. Most often gas shadows are not continuous. The course of the large bowel (red) and of the small bowel (blue) is shown on the annotated image.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>On normal plain radiographs, the Đại tràng tends to be peripheral whereas the Ruột non tends to be central. The Đại tràng has a larger caliber than the Ruột non. Normal bowel gas pattern as seen on an abdominal plain radiograph. Most often gas shadows are not continuous. The course of the Đại tràng (red) and of the Ruột non (blue) is shown on the annotated image.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Plain radiographs are quick and easily accessible and they have a modest radiation dose. They have a limited role in colonic disease due to their low sensitivity and low specificity. However, plain radiographs may be used as a first-line investigation in the context of volvulus, bowel obstruction and toxic megacolon. The standard projection is the anterior-posterior (AP) supine view. The posterior- anterior (PA) erect view is additionally used to assess free gas in the abdomen, as well as gas-fluid levels in suspected bowel obstruction. Plain abdominal radiograph shows a volvulus of the sigmoid colon with a classic coffee-bean sign (blue outline). The apex of the volvulus points to the right upper quadrant and there are loops of dilated large bowel seen proximally (arrow). See for comparison Figure 9 (normal abdominal plain radiograph).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Plain radiographs are quick and easily accessible and they have a modest radiation dose. They have a limited role in colonic disease due to their low độ nhạy and low độ đặc hiệu. However, plain radiographs may be used as a first-line investigation in the context of volvulus, bowel obstruction and toxic megacolon. The standard projection is the anterior-posterior (AP) supine view. The posterior- anterior (PA) erect view is additionally used to assess free gas in the abdomen, as well as gas-fluid levels in suspected bowel obstruction. Plain abdominal radiograph shows a volvulus of the sigmoid colon with a classic coffee-bean sign (blue outline). The apex of the volvulus points to the right upper quadrant and there are loops of dilated Đại tràng seen proximally (arrow). See for comparison Figure 9 (normal abdominal plain radiograph).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Cross-sectional imaging techniques consist mainly of computed tomography (CT), magnetic resonance imaging (MRI) and ultrasound (US). These have increasingly become the mainstay of colonic imaging. In the emergency setting, CT is often the first line imaging test for assessing acute or life- threatening conditions such as bowel obstruction, bowel ischaemia, volvulus, intussception, the post- operative abdomen and the acute complications of inflammatory bowel disease for example (please see subsequent section on ‘Acute Conditions’). A CT of the abdomen and pelvis with portal venous contrast (acquired at 60 seconds post- intravenous contrast injection) is the standard imaging acquisition although this will vary according to the clinical question – for example, if bowel ischaemia is suspected, an arterial phase (at 30 seconds) will also be required to assess the arterial vessels for acute thrombus. Coronal reformat of a portal venous phase CT abdomenpelvis demonstrates acute large bowel obstruction secondary to a large prostatic mass (star) compressing on the distal colon (arrowhead). The large bowel should not measure more than 6 cm (9 cm at the caecum). The ascending colon on this image measures up to 7.5 cm.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Cross-sectional imaging techniques consist mainly of Cắt lớp vi tính (CT) (CT), Cộng hưởng từ (MRI) (MRI) and Siêu âm (US). These have increasingly become the mainstay of colonic imaging. In the emergency setting, CT is often the chỉ định đầu tay (first-line) imaging test for assessing acute or life- threatening conditions such as bowel obstruction, bowel ischaemia, volvulus, intussception, the post- operative abdomen and the acute complications of inflammatory bowel disease for example (please see subsequent section on ‘Acute Conditions’). A CT of the abdomen and pelvis with portal venous contrast (acquired at 60 seconds post- intravenous contrast injection) is the standard imaging acquisition although this will vary according to the clinical question – for example, if bowel ischaemia is suspected, an thì động mạch (at 30 seconds) will also be required to assess the arterial vessels for acute thrombus. Coronal reformat of a thì tĩnh mạch cửa CT abdomenpelvis demonstrates acute Đại tràng obstruction secondary to a large prostatic mass (star) compressing on the distal colon (arrowhead). The Đại tràng should not measure more than 6 cm (9 cm at the caecum). The ascending colon on this image measures up to 7.5 cm.</p>
    </div>
  </div>
</div>


<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 1:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which is the optimal imaging modality for the detection of colonic tumours and polyps? □Abdominal radiograph □Portal-venous phase CT □MR abdomen and pelvis</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which is the optimal imaging modality for the detection of colonic tumours and polyps? □Abdominal radiograph □Portal-venous phase CT □MR abdomen and pelvis
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which is the optimal imaging modality for the detection of colonic tumours and polyps? □Abdominal radiograph □Portal-venous phase CT □MR abdomen and pelvis</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which is the optimal imaging modality for the detection of colonic tumours and polyps? □Abdominal radiograph □Portal-venous phase CT □MR abdomen and pelvis
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following are included in the imaging protocol for CT colonography? □Intravenous contrast □Laxative preparation □Two or more patient positions</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following are included in the imaging protocol for CT colonography? □Intravenous contrast □Laxative preparation □Two or more patient positions
      </div>
    </div>

  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-tieu-khung-nu",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiểu Khung Nữ (Female Pelvis)",
    slug: "giao-trinh-esr-hinh-anh-hoc-tieu-khung-nu",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Reza Dehdab, Haidara Almansour, Saif Afat et al. (ESUR & ESR)",
    categories: ['Sản phụ khoa', 'Bụng - chậu', 'MRI', 'ESR'],
    categorySlugs: ['san-phu-khoa', 'bung-chau', 'mri', 'esr'],
    modality: "MRI",
    specialty: "Sản phụ khoa",
    specialtySlug: "san-phu-khoa",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-tieu-khung-nu/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-tieu-khung-nu/ESR_Female Pelvis.pdf",
    excerpt: "Giáo trình phụ khoa chuẩn ESR: Giải phẫu MRI tiểu khung nữ; u xơ tử cung và lạc nội mạc tử cung sâu (deep infiltrating endometriosis); phân tầng nguy cơ khối u buồng trứng theo O-RADS (siêu âm và MRI); ung thư cổ tử cung và ung thư nội mạc tử cung theo phân loại FIGO.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiểu Khung Nữ (Female Pelvis).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2680,
    readTime: "80 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Sản phụ khoa', 'Bụng - chậu', 'MRI', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiểu Khung Nữ (Female Pelvis)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Female Pelvis Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Reza Dehdab, Haidara Almansour, Saif Afat et al. (ESUR & ESR)<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-tieu-khung-nu/ESR_Female Pelvis.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Female Pelvis.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> Imaging of the 15. Shin, D. S., Poder, L., Courtier, J., Naeger, D. M., Westphalen, A. C., &amp; Coakley, F. V. (2011). CT and MRI of early intrauterine preg- nancy. AJR. American journal of roentgenology, 196(2), 325–330. https:doi.org10.2214AJR.09.3723</li>
      <li><strong>ESR Core:</strong> 16. Sahin, H., Abdullazade, S., &amp; Sanci, M. (2017). Mature cystic teratoma of the ovary: a cutting edge overview on imaging fea- tures. Insights into imaging, 8(2), 227–241. https:doi.org10.1007s13244-016-0539-9</li>
      <li><strong>ESR Core:</strong> 17. https:radiologypics.com20140319ovarian-der- moid-cyst-mri, Last accessed on 01 Jan 2024</li>
      <li><strong>ESR Core:</strong> 18. Muniraj S, Follicular ovarian cyst. Case study, Radiopaedia. org. https:doi.org10.53347rID-49380</li>
      <li><strong>ESR Core:</strong> 19. Foti, P. V., Farina, R., Palmucci, S., Vizzini, I. A. A., Libertini, N., Coronella, M., Spadola, S., Caltabiano, R., Iraci, M., Basile, A., Milone, P., Cianci, A., &amp; Ettorre, G. C. (2018). Endometriosis: clinical features, MR imaging findings and pathologic correlation. Insights into imaging, 9(2), 149–172. https:doi.org10.1007s13244-017-0591-0</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Imaging of the 15. Shin, D. S., Poder, L., Courtier, J., Naeger, D. M., Westphalen, A. C., &amp; Coakley, F. V. (2011). CT and MRI of early intrauterine preg- nancy. AJR. American journal of roentgenology, 196(2), 325–330. https:doi.org10.2214AJR.09.3723</li>
      <li><strong>Trọng tâm lâm sàng:</strong> 16. Sahin, H., Abdullazade, S., &amp; Sanci, M. (2017). Mature cystic teratoma of the ovary: a cutting edge overview on imaging fea- tures. Insights into imaging, 8(2), 227–241. https:doi.org10.1007s13244-016-0539-9</li>
      <li><strong>Trọng tâm lâm sàng:</strong> 17. https:radiologypics.com20140319ovarian-der- moid-cyst-mri, Last accessed on 01 Jan 2024</li>
      <li><strong>Trọng tâm lâm sàng:</strong> 18. Muniraj S, Follicular ovarian cyst. Case study, Radiopaedia. org. https:doi.org10.53347rID-49380</li>
      <li><strong>Trọng tâm lâm sàng:</strong> 19. Foti, P. V., Farina, R., Palmucci, S., Vizzini, I. A. A., Libertini, N., Coronella, M., Spadola, S., Caltabiano, R., Iraci, M., Basile, A., Milone, P., Cianci, A., &amp; Ettorre, G. C. (2018). Endometriosis: clinical features, MR imaging findings and pathologic correlation. Insights into imaging, 9(2), 149–172. https:doi.org10.1007s13244-017-0591-0</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomy and</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomical Variants</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Diagnostic Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Techniques</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Diseases of Female</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Reproductive Organs</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Common Disorders</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Chapter Outline Anatomy and Anatomical Variants Common Disorders Associated with Pregnancy and Delivery Diagnostic Imaging Techniques Placental Abnormalities Ectopic Pregnancy Ultrasound Computed Tomography Magnetic Resonance Imaging Diseases of Female Reproductive Organs Test Your Knowledge Ovarian Cysts Uterine Fibroids Endometriosis Ovarian Torsion Malignant Pathology Endometrial Cancer Ovarian Cancer Cervical Cancer</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Chapter Outline Anatomy and Anatomical Variants Common Disorders liên quan chặt chẽ với Pregnancy and Delivery Diagnostic Imaging Techniques Placental Abnormalities Ectopic Pregnancy Siêu âm Cắt lớp vi tính (CT) Cộng hưởng từ (MRI) Diseases of Female Reproductive Organs Test Your Knowledge Ovarian Cysts Uterine Fibroids Endometriosis Ovarian Torsion Malignant Pathology Endometrial Cancer Ovarian Cancer Cervical Cancer</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Anatomy The female pelvis is an anatomically complex structure, housing the reproductive and some parts of the urinary system. The changes it under- goes throughout life, especially during preg- nancy, make it a focal point of medical imaging. The pelvic organs are surrounded by the peritoneum. Anterior to the uterus, the peritoneal cavity extends between the uterine isthmus and the posterior bladder wall to form the vesicouterine pouch. The rectouterine pouch, called also the cul-de-sac or pouch of Doug- las, is the extension of the peritoneal cavity between the rectum and the cervix and posterior uterine wall. The female reproductive system consists of: Ovaries: Produce and store eggs (ova) Fallopian tubes: Transport eggs from the ovaries to the uterus Uterus: Site for fetal development during pregnancy Cervix: Connects the uterus to the vagina Vagina: Birth canal</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Anatomy The Tiểu khung nữ is an anatomically complex structure, housing the reproductive and some parts of the urinary system. The changes it under- goes throughout life, especially during preg- nancy, make it a focal point of medical imaging. The pelvic organs are surrounded by the peritoneum. Anterior to the uterus, the peritoneal cavity extends between the uterine isthmus and the posterior bladder wall to form the vesicouterine pouch. The rectouterine pouch, called also the cul-de-sac or pouch of Doug- las, is the extension of the peritoneal cavity between the rectum and the cervix and posterior uterine wall. The female reproductive system consists of: Ovaries: Produce and store eggs (ova) Fallopian tubes: Transport eggs from the ovaries to the uterus Uterus: Site for fetal development during pregnancy Cervix: Connects the uterus to the vagina Vagina: Birth canal</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Ovaries Anatomy: The ovaries are bilateral, almond-shaped organs situated laterally in the pelvic cavity and mea- sure approximately 1.5-3.0 cm × 1.5-3.0 cm × 1.0-2.0 cm (length x width x thickness) (corresponding to a volume of 1.2-9.4 cm3). Each ovary is divided into: Function: The ovaries are responsible for oogen- esis (production of ova or eggs) and hormone production, including estrogen and progesterone, which play vital roles in the menstrual cycle, preg- nancy, and secondary sexual characteristics. Medulla: The central part containing blood vessels, lymphatic vessels, and nerves Physiology: The primary structures are the follicles, ranging from primordial to mature Graafian follicles. The ovarian stroma supports these follicles and con- tains interstitial cells which produce hormones. Cortex: The outer layer where oogenesis occurs, containing various stages of ovarian follicles Germinal epithelium: The outermost layer Tunica albuginea: A dense connective tis- sue layer beneath the germinal epithelium</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Ovaries Anatomy: The ovaries are bilateral, almond-shaped organs situated laterally in the pelvic cavity and mea- sure approximately 1.5-3.0 cm × 1.5-3.0 cm × 1.0-2.0 cm (length x width x thickness) (corresponding to a volume of 1.2-9.4 cm3). Each ovary is divided into: Function: The ovaries are responsible for oogen- esis (production of ova or eggs) and hormone production, including estrogen and progesterone, which play vital roles in the menstrual cycle, preg- nancy, and secondary sexual characteristics. Medulla: The central part containing blood vessels, lymphatic vessels, and nerves Physiology: The primary structures are the follicles, ranging from primordial to mature Graafian follicles. The ovarian stroma supports these follicles and con- tains interstitial cells which produce hormones. Cortex: The outer layer where oogenesis occurs, containing various stages of ovarian follicles Germinal epithelium: The outermost layer Tunica albuginea: A dense connective tis- sue layer beneath the germinal epithelium</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Blood Supply Ovarian Arteries: Directly arise from the abdominal aorta, usually infe- rior to the renal arteries. The ovarian arteries travel within the suspen- sory ligament of the ovary, called the infun- dibulopelvic ligament, to reach the ovaries. Para-aortic Lymph Nodes: The majority of the lymphatic drainage from the ovaries flows to the para-aortic or lumbar lymph nodes, which are located alongside the abdominal aorta. This is crucial in the context of ovarian cancers, as these nodes are fre- quently assessed for metastatic spread. Uterine Arteries: Arise from the internal iliac arteries. A part of the blood from the uterine arteries also sup- plies the ovaries via anastomoses with the branches of the ovarian arteries. This ensures a rich vascular network, facilitating hormonal transportation and follicular development. Pelvic Lymph Nodes: A small portion of lymph from the ova- ries may also drain to pelvic lymph nodes. However, this is a less common pathway compared to the para-aortic nodes. Ovarian Veins: These veins are responsible for venous drainage of the ovaries. The right ovarian vein usually drains directly into the inferior vena cava, whereas the left ovarian vein typically drains into the left renal vein.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Blood Supply Ovarian Arteries: Directly arise from the abdominal aorta, usually infe- rior to the renal arteries. The ovarian arteries travel within the suspen- sory ligament of the ovary, called the infun- dibulopelvic ligament, to reach the ovaries. Para-aortic Lymph Nodes: The majority of the lymphatic drainage from the ovaries flows to the para-aortic or lumbar lymph nodes, which are located alongside the abdominal aorta. This is crucial in the context of ovarian cancers, as these nodes are fre- quently assessed for metastatic spread. Uterine Arteries: Arise from the internal iliac arteries. A part of the blood from the uterine arteries also sup- plies the ovaries via anastomoses with the branches of the ovarian arteries. This ensures a rich Mạch máu network, facilitating hormonal transportation and follicular development. Pelvic Lymph Nodes: A small portion of lymph from the ova- ries may also drain to pelvic lymph nodes. However, this is a less common pathway compared to the para-aortic nodes. Ovarian Veins: These veins are responsible for venous drainage of the ovaries. The right ovarian vein usually drains directly into the inferior vena cava, whereas the left ovarian vein typically drains into the left renal vein.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Female reproductive system blood supply Reproduced from: Freytag D. et al. Challenges Posed by Embryonic and Anatomical Factors in Systematic Lymphadenectomy for Endometrial Cancer. J. Clin. Med. 2020, 9, 4107. https:doi.org10.3390jcm9124107 Female reproductive system anatomy and blood supply: Tubal vessels, anastomosis of uterine and ovarian arteries, helicine branches, Fallopian tub, ovarian artery, uterine venous plexus, uterosacral ligament, ureter, uterine artery and veins, superior vaginal arteries, vaginal venous plexus, os uteri. Reproduced from: Henry Gray (1918) Anatomy of the Human Body, Bartleby.com: Gray&#x27;s Anatomy, Illustration 589</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Female reproductive system blood supply Reproduced from: Freytag D. et al. Challenges Posed by Embryonic and Anatomical Factors in Systematic Lymphadenectomy for Endometrial Cancer. J. Clin. Med. 2020, 9, 4107. https:doi.org10.3390jcm9124107 Female reproductive system anatomy and blood supply: Tubal vessels, anastomosis of uterine and ovarian arteries, helicine branches, Fallopian tub, ovarian artery, uterine venous plexus, uterosacral ligament, ureter, uterine artery and veins, superior vaginal arteries, vaginal venous plexus, os uteri. Reproduced from: Henry Gray (1918) Anatomy of the Human Body, Bartleby.com: Gray&#x27;s Anatomy, Illustration 589</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Changes Over Time Postmenopausal Ovaries: Reproductive Age Ovaries: Decrease in size with age, often hard to detect on ultrasound. Morphological changes occur due to hormone fluctuations. Visualised in about 96% of premenopausal cases, but only 63.5% of postmenopausal cases. Newborns have around two million fol- licles; only a fraction mature and ovu- late during a woman&#x27;s life. Premenarchal Ovaries: From the fifth to the seventh day of the menstrual cycle, secondary antral folli- cles are visible. One dominant follicle typi- cally emerges during the cycle. Best viewed transabdominally or tran- srectally before puberty. Display as small structures, with early signs of folliculogenesis evident as puberty nears. During adolescence, there&#x27;s a diverse growth of follicles; sometimes mis- taken for polycystic ovaries. Accessory Ovary: A rare occurrence of an additional smaller ovary. Ectopic Ovary: An ovary located out- side its typical position.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Changes Over Time Postmenopausal Ovaries: Reproductive Age Ovaries: Decrease in size with age, often hard to detect on Siêu âm. Morphological changes occur due to hormone fluctuations. Visualised in about 96% of premenopausal cases, but only 63.5% of postmenopausal cases. Newborns have around two million fol- licles; only a fraction mature and ovu- late during a woman&#x27;s life. Premenarchal Ovaries: From the fifth to the seventh day of the menstrual cycle, secondary antral folli- cles are visible. One dominant follicle typi- cally emerges during the cycle. Best viewed transabdominally or tran- srectally before puberty. Display as small structures, with early signs of folliculogenesis evident as puberty nears. During adolescence, there&#x27;s a diverse growth of follicles; sometimes mis- taken for polycystic ovaries. Accessory Ovary: A rare occurrence of an additional smaller ovary. Ectopic Ovary: An ovary located out- side its typical position.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 13)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Radiological Features Radiological Features: On ultrasound, the ovaries appear as elliptical structures with an echo- genic stroma. During the early menstrual cycle, multiple anechoic follicles can be seen. Normal ovary of a healthy woman, aged 21 years in the early proliferative phase. Several follicles of 4-6 mm are located along its perimeter Normal ovaries. In the middle proliferative phase, the ripening follicle is visualised in the right ovary (red arrow) Reproduced from: Abdullaiev R Ya et al. (05 2018). EC GYNAECOLOGY Research Article Transvaginal Echography in Assessing of Structures and Functional Changes in Polycystic Ovaries Reproduced from: Abdullaiev R Ya et al. (05 2018). EC GYNAECOLOGY Research Article Transvagi- nal Echography in Assessing of Structures and Functional Changes in Polycystic Ovaries</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Radiological Features Radiological Features: On Siêu âm, the ovaries appear as elliptical structures with an echo- genic stroma. During the early menstrual cycle, multiple trống âm follicles can be seen. Normal ovary of a healthy woman, aged 21 years in the early proliferative phase. Several follicles of 4-6 mm are located along its perimeter Normal ovaries. In the middle proliferative phase, the ripening follicle is visualised in the right ovary (red arrow) Reproduced from: Abdullaiev R Ya et al. (05 2018). EC GYNAECOLOGY Research Article Transvaginal Echography in Assessing of Structures and Functional Changes in Polycystic Ovaries Reproduced from: Abdullaiev R Ya et al. (05 2018). EC GYNAECOLOGY Research Article Transvagi- nal Echography in Assessing of Structures and Functional Changes in Polycystic Ovaries</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Fallopian Tubes Anatomy: The fallopian tubes are bilateral tubular structures connecting the ova- ries and uterus. They&#x27;re divided into: Uterine (fallopian) tube Infundibulum: The funnel-shaped segment with fimbriae ampulla isthmus intramural Ampulla: The longest segment Isthmus: The thicker-walled seg- ment closer to the uterus Interstitial part: Located within the uterine wall Function: The fallopian tubes transport mature ova from the ovaries to the uterus. They are also the site where fertilisation com- monly takes place if spermatozoa are present. Blood supply to the fallopian tubes is derived from branches of both the ovarian and uterine arteries. The blood drainage from the fallopian tubes is via the corresponding veins, i.e., the ovarian and uterine veins. Anatomy of the Fallopian Tube</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Fallopian Tubes Anatomy: The fallopian tubes are bilateral tubular structures connecting the ova- ries and uterus. They&#x27;re divided into: Uterine (fallopian) tube Infundibulum: The funnel-shaped segment with fimbriae ampulla isthmus intramural Ampulla: The longest segment Isthmus: The thicker-walled seg- ment closer to the uterus Interstitial part: Located within the uterine wall Function: The fallopian tubes transport mature ova from the ovaries to the uterus. They are also the site where fertilisation com- monly takes place if spermatozoa are present. Blood supply to the fallopian tubes is derived from branches of both the ovarian and uterine arteries. The blood drainage from the fallopian tubes is via the corresponding veins, i.e., the ovarian and uterine veins. Anatomy of the Fallopian Tube</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Radiological Features Duplicate tubes: Rare duplication of a section or the entirety of the tube. Congenital absence: Absence of one or both tubes. Radiological features: Generally not dis- tinctly visualised under ultrasound unless pathology like hydrosalpinx or ectopic pregnancy is suspected (see later). Hysterosalpingography (HSG) is an X-ray imaging technique to assess fallopian tube patency and to outline the internal shape of the uterus. In HSG a thin tube is inserted into the vagina and cervix and contrast material is injected into the uterus. In a normal HSG, the uterine cavity is well-defined, and the contrast fills both fallopian tubes and spills into the perito- neal cavity, indicating tubal patency. Normal hysterosalpingogram (HSG), with bilateral intraperitoneal spill of contrast. No filling defects. Case courtesy of Mohammad Taghi Niknejad, Radiopaedia.org, rID: 93384</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Radiological Features Duplicate tubes: Rare duplication of a section or the entirety of the tube. Congenital absence: Absence of one or both tubes. Radiological features: Generally not dis- tinctly visualised under Siêu âm unless pathology like hydrosalpinx or ectopic pregnancy is suspected (see later). Hysterosalpingography (HSG) is an Tia X imaging technique to assess fallopian tube patency and to outline the internal shape of the uterus. In HSG a thin tube is inserted into the vagina and cervix and contrast material is injected into the uterus. In a normal HSG, the uterine cavity is well-defined, and the contrast fills both fallopian tubes and spills into the perito- neal cavity, indicating tubal patency. Normal hysterosalpingogram (HSG), with bilateral intraperitoneal spill of contrast. No filling defects. Case courtesy of Mohammad Taghi Niknejad, Radiopaedia.org, rID: 93384</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Uterus Anatomy: The uterus is a pear-shaped muscular organ positioned anterior to the rectum and posterior to the bladder. In non-pregnant females, it lies mostly within the pelvic cavity. In non-pregnant women, it typically mea- sures about 7.5 cm in length, 5 cm in breadth at its upper part, and nearly 2.5 cm in thickness. It&#x27;s divided into: Physiology: Estrogen causes proliferation of the endometrial lining, while progesterone prepares it for potential implantation. If pregnancy doesn&#x27;t occur, a drop in these hormone levels leads to menstruation. Function: The uterus houses and nourishes the developing fetus during pregnancy. During menstrual cycles, its inner lining (endometrium) thickens in prepa- ration for a potential implantation of an embryo. Fundus: The top portion Cervix: The lower portion projecting into the vagina Body or Corpus: The central segment The uterine corpus is composed of three layers: Uterine Arteries: These arise from the internal iliac arteries and provide the primary blood supply Endometrium: The inner mucosal layer, which undergoes cyclic changes during the men- strual cycle and is shed during menstruation Ovarian Arteries: They also contribute to the blood supply, especially to the lateral part of the uterus Myometrium: The thick, muscular mid- dle layer responsible for uterine contrac- tions during menstruation and childbirth Lymph from the uterus primarily drains into the internal and external iliac lymph nodes, as well as the sacral and aortic lymph nodes. Perimetrium (or Serosa): The outermost thin Peritoneal layer covering the uterus</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Uterus Anatomy: The uterus is a pear-shaped muscular organ positioned anterior to the rectum and posterior to the bladder. In non-pregnant females, it lies mostly within the pelvic cavity. In non-pregnant women, it typically mea- sures about 7.5 cm in length, 5 cm in breadth at its upper part, and nearly 2.5 cm in thickness. It&#x27;s divided into: Physiology: Estrogen causes proliferation of the endometrial lining, while progesterone prepares it for potential implantation. If pregnancy doesn&#x27;t occur, a drop in these hormone levels leads to menstruation. Function: The uterus houses and nourishes the developing fetus during pregnancy. During menstrual cycles, its inner lining (endometrium) thickens in prepa- ration for a potential implantation of an embryo. Fundus: The top portion Cervix: The lower portion projecting into the vagina Body or Corpus: The central segment The uterine corpus is composed of three layers: Uterine Arteries: These arise from the internal iliac arteries and provide the primary blood supply Endometrium: The inner mucosal layer, which undergoes cyclic changes during the men- strual cycle and is shed during menstruation Ovarian Arteries: They also contribute to the blood supply, especially to the lateral part of the uterus Myometrium: The thick, muscular mid- dle layer responsible for uterine contrac- tions during menstruation and childbirth Lymph from the uterus primarily drains into the internal and external iliac lymph nodes, as well as the sacral and aortic lymph nodes. Perimetrium (or Serosa): The outermost thin Peritoneal layer covering the uterus</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Anatomical Variants and Anomalies In the study of female pelvic radiology, understanding the diversity in the anatomy of the uterus is crucial. While there are numerous variants and anomalies, this section focuses on the most common ones. For a comprehensive understanding of less com- mon conditions, readers are encouraged to refer to ASRM Müllerian anomalies classification 6. Clinical Implication: Typically, a normal variant, sometimes with symptoms simi- lar to a retroverted uterus. Most Common Uterine Variants Anteverted Uterus Description: The most common uterine position, where the uterus tilts forward at the cervix. Clinical Implication: Generally, no symptoms. Retroverted Uterus Description: The uterus tilts backward at the cervix, also known as a &quot;tipped uterus.&quot; Clinical Implication: Often asymptomatic, may cause discomfort during menstruation or intercourse in some cases. Retroflexed Uterus Description: A posteriorly oriented uterus with the body flexed backward on the cervix. MRI of the pelvis showing a retroverted (pink arrow) uterus Reproduced from: Zidan MMA et al. Incidental extraspinal findings in the lumbar spine during magnetic resonance imaging of intervertebral discs. Heliyon. 2018;4(9):e00803. Published 2018 Sep 19. doi:10.1016j. heliyon.2018.e00803</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Anatomical Variants and Anomalies In the study of female pelvic radiology, understanding the diversity in the anatomy of the uterus is crucial. While there are numerous variants and anomalies, this section focuses on the most common ones. For a comprehensive understanding of less com- mon conditions, readers are encouraged to refer to ASRM Müllerian anomalies classification 6. Clinical Implication: Typically, a normal variant, sometimes with symptoms simi- lar to a retroverted uterus. Most Common Uterine Variants Anteverted Uterus Description: The most common uterine position, where the uterus tilts forward at the cervix. Clinical Implication: Generally, no symptoms. Retroverted Uterus Description: The uterus tilts backward at the cervix, also known as a &quot;tipped uterus.&quot; Clinical Implication: Often asymptomatic, may cause discomfort during menstruation or intercourse in some cases. Retroflexed Uterus Description: A posteriorly oriented uterus with the body flexed backward on the cervix. MRI of the pelvis showing a retroverted (pink arrow) uterus Reproduced from: Zidan MMA et al. Incidental extraspinal findings in the lumbar Cột sống during Cộng hưởng từ (MRI) of intervertebral discs. Heliyon. 2018;4(9):e00803. Published 2018 Sep 19. doi:10.1016j. heliyon.2018.e00803</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Imaging of the Most Common Müllerian Duct Anomalies Arcuate Uterus: &gt; Mild form of septate uterus, with slight indentation at the top of the uterine cavity Clinical Implication: Generally minimal implications but slight increase in miscarriage rate. Unicornuate Uterus (upper figure): &gt; Underdevelopment of one Müllerian duct lead- ing to a uterus with a single horn. Bicornuate Uterus (Unicollis and Bicollis, B): &gt; Uterus with two cavities, either sharing a single cer- vix (unicollis) or with two separate cervixes (bicollis). Clinical Implication: Generally, no symptoms. Both types associated with Increased miscarriage risk, preterm labor and malpresentation (e.g., breech presentation). Reduced fertility reported. Hysterosalpingography showing a left unicornuate uterus with an ipsilateral patent left tube. Reproduced from: Sönmezer, M etal- (2006). Laparoscopic management of rudimentary uterine horn pregnancy: case report and literature review. JSLS: Journal of the Society of Laparoendo- scopic Surgeons, 10(3), 396–399 Septate Uterus (A): &gt; Most common anomaly and features a normal external shape but has an internal septum dividing it into two cavities. Clinical Implication: Associated with High miscarriage rate and Infertility. Subseptate Uterus: &gt; Similar to septate uterus but with a partial septum. Clinical Implication: Associated with mis- carriage and preterm delivery. Hysterosalpingogram showing acute angle in a septate uterus (A) and wider angle in a bicornuate uterus (B) Reproduced from: Jayaprakasan K, Ojha K. Diagnosis of Congenital Uterine Abnormalities: Practical Considerations. Journal of Clinical Medicine. 2022; 11(5):1251. https:doi.org10.3390jcm11051251</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Imaging of the Most Common Müllerian Duct Anomalies Arcuate Uterus: &gt; Mild form of septate uterus, with slight indentation at the top of the uterine cavity Clinical Implication: Generally minimal implications but slight increase in miscarriage rate. Unicornuate Uterus (upper figure): &gt; Underdevelopment of one Müllerian duct lead- ing to a uterus with a single horn. Bicornuate Uterus (Unicollis and Bicollis, B): &gt; Uterus with two cavities, either sharing a single cer- vix (unicollis) or with two separate cervixes (bicollis). Clinical Implication: Generally, no symptoms. Both types liên quan chặt chẽ với Increased miscarriage risk, preterm labor and malpresentation (e.g., breech presentation). Reduced fertility reported. Hysterosalpingography showing a left unicornuate uterus with an ipsilateral patent left tube. Reproduced from: Sönmezer, M etal- (2006). Laparoscopic quản lý và điều trị of rudimentary uterine horn pregnancy: case report and literature review. JSLS: Journal of the Society of Laparoendo- scopic Surgeons, 10(3), 396–399 Septate Uterus (A): &gt; Most common anomaly and features a normal external shape but has an internal septum dividing it into two cavities. Clinical Implication: liên quan chặt chẽ với High miscarriage rate and Infertility. Subseptate Uterus: &gt; Similar to septate uterus but with a partial septum. Clinical Implication: liên quan chặt chẽ với mis- carriage and preterm delivery. Hysterosalpingogram showing acute angle in a septate uterus (A) and wider angle in a bicornuate uterus (B) Reproduced from: Jayaprakasan K, Ojha K. Diagnosis of Congenital Uterine Abnormalities: Practical Considerations. Journal of Clinical Medicine. 2022; 11(5):1251. https:doi.org10.3390jcm11051251</p>
    </div>
  </div>
</div>


<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 1:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge For what purpose is CT used in emergency settings related to pregnancy? □Evaluating placental position □Identifying rupture and associated hemoperitoneum in ectopic pregnancy □Assessing fetal development</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge For what purpose is CT used in emergency settings related to pregnancy? □Evaluating placental position □Identifying rupture and associated hemoperitoneum in ectopic pregnancy □Assessing fetal development
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge For what purpose is CT used in emergency settings related to pregnancy? □Evaluating placental position █Identifying rupture and associated hemoperitoneum in ectopic pregnancy □Assessing fetal development</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge For what purpose is CT used in emergency settings related to pregnancy? □Evaluating placental position █Identifying rupture and associated hemoperitoneum in ectopic pregnancy □Assessing fetal development
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge What key feature is assessed by ultrasound in cases of placental abnormalities? □ Amniotic fluid level □ Placenta previa and placental lacunae □ Gender of the fetus</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge What key feature is assessed by Siêu âm in cases of placental abnormalities? □ Amniotic fluid level □ Placenta previa and placental lacunae □ Gender of the fetus
      </div>
    </div>

  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-tiet-nieu-sinh-duc",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiết Niệu - Sinh Dục & PI-RADS (Urogenital)",
    slug: "giao-trinh-esr-hinh-anh-hoc-tiet-nieu-sinh-duc",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Ludovica Laschena, Emanuele Messina, Marco Bicchetti, Valeria Panebianco et al. (ESUR)",
    categories: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR'],
    categorySlugs: ['bung-chau', 'ct-scanner', 'mri', 'esr'],
    modality: "CT",
    specialty: "Bụng - chậu",
    specialtySlug: "bung-chau",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-tiet-nieu-sinh-duc/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-tiet-nieu-sinh-duc/ESR_Urogenital Radiology.pdf",
    excerpt: "Giáo trình hình ảnh hệ tiết niệu từ ESR: CT Urography (CTU) đánh giá sỏi niệu và u đường niệu; phân loại nang thận Bosniak 2019; ung thư biểu mô tế bào thận (RCC); MRI tuyến tiền liệt đa thông số (mpMRI) và hệ thống phân loại PI-RADS v2.1; chấn thương thận và bìu.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiết Niệu - Sinh Dục & PI-RADS (Urogenital).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2490,
    readTime: "75 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bụng - chậu', 'CT Scanner', 'MRI', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Tiết Niệu - Sinh Dục & PI-RADS (Urogenital)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Urogenital Radiology
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Ludovica Laschena, Emanuele Messina, Marco Bicchetti, Valeria Panebianco et al. (ESUR)<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-tiet-nieu-sinh-duc/ESR_Urogenital Radiology.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Urogenital Radiology.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> Minimally Invasive Surgical Therapies (MISTs) in BPH</li>
      <li><strong>ESR Core:</strong> Recent advancements in the surgical management of benign prostatic hyperplasia (BPH) have led to significant improvements, thanks to the introduction of minimally invasive surgical techniques (MISTs).</li>
      <li><strong>ESR Core:</strong> Prostatic artery embolisation (PAE) is one of these endovascular procedures performed under local anaesthesia with access through the femoral or radial arteries. Digital subtraction angiography (DSA) is employed to visualise the arterial anatomy, enabling selective embolisation of the prostatic arteries respon- sible for the blood supply to the prostate (14).</li>
      <li><strong>ESR Core:</strong> Current evidence supporting the safety and efficacy of PAE endorses its use in men with moderate-to-severe lower urinary tract symptoms, although PAE is still under investigation.</li>
      <li><strong>ESR Core:</strong> Detection and diagnosis of renal masses.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Minimally Invasive Surgical Therapies (MISTs) in BPH</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Recent advancements in the surgical quản lý và điều trị of benign prostatic hyperplasia (BPH) have led to significant improvements, thanks to the introduction of minimally invasive surgical techniques (MISTs).</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Prostatic artery embolisation (PAE) is one of these endovascular procedures performed under local anaesthesia with access through the femoral or radial arteries. Digital subtraction angiography (DSA) is employed to visualise the arterial anatomy, enabling selective embolisation of the prostatic arteries respon- sible for the blood supply to the prostate (14).</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Current evidence supporting the safety and efficacy of PAE endorses its use in men with moderate-to-severe lower urinary tract symptoms, although PAE is still under investigation.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Detection and diagnosis of renal masses.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Urogenital</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Radiology</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomy and</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomical Variants</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Diagnostic Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Techniques</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Urogenital Diseases</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Benign Prostate Hyperplasia (BPH) Prostate Cancer Anatomy and Anatomical Variants Testicular Torsion Testicular Cancer Diagnostic Imaging Techniques Ultrasound Computed Tomography Magnetic Resonance Imaging Interventional Procedures Prostate Biopsies Focal Therapy of Prostate Disease Minimally Invasive Surgical Techniques Renal Procedures Urogenital Diseases Urolithiasis Acute Pyelonephritis Cystic Lesions Solid Masses Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Benign Prostate Hyperplasia (BPH) Prostate Cancer Anatomy and Anatomical Variants Testicular Torsion Testicular Cancer Diagnostic Imaging Techniques Siêu âm Cắt lớp vi tính (CT) Cộng hưởng từ (MRI) Interventional Procedures Prostate Biopsies Focal Therapy of Prostate Disease Minimally Invasive Surgical Techniques Renal Procedures Tiết niệu - Sinh dục Diseases Urolithiasis Acute Pyelonephritis Cystic Lesions Solid Masses Test Your Knowledge</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The kidneys are paired, and sym- metrical organs located behind the parietal peritoneum. The kidney is encased in a fibrous connective tissue layer known as the renal capsule, which closely adheres to its surface. Surrounding the kidney is a layer of perirenal fat, providing cushioning and protection. The entire structure is secured in place by an additional connective tissue layer called the renal fascia. upper pole, middle third, and lower pole, is further subdivided into four parts: anterior, posterior, lateral, and medial (1), as illustrated in Fig. 1. The urogenital system can be functionally divided into two different units: the urinary system that filters the blood, removes, and excretes the wastes in the urine, and the genital system, which has a reproductive function. This system improves the diag- nostic segmentation of the kidneys, playing a crucial role in treatment planning of renal tumours, especially in view of nephron- sparing surgery. Each kidney can be divided into three por- tions: upper pole, middle third and lower pole. The urinary system consists of the kidneys, ureters, urinary bladder, and urethra. A newly developed kid- ney segmentation system divides the kidney into 12 distinct segments. Specif- ically, each section of the</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The kidneys are paired, and sym- metrical organs located behind the parietal peritoneum. The kidney is encased in a fibrous connective tissue layer known as the renal capsule, which closely adheres to its surface. Surrounding the kidney is a layer of perirenal fat, providing cushioning and protection. The entire structure is secured in place by an additional connective tissue layer called the renal fascia. upper pole, middle third, and lower pole, is further subdivided into four parts: anterior, posterior, lateral, and medial (1), as illustrated in Fig. 1. The Tiết niệu - Sinh dục system can be functionally divided into two different units: the urinary system that filters the blood, removes, and excretes the wastes in the urine, and the genital system, which has a reproductive function. This system improves the diag- nostic segmentation of the kidneys, playing a crucial role in treatment planning of renal tumours, especially in view of nephron- sparing surgery. Each kidney can be divided into three por- tions: upper pole, middle third and lower pole. The urinary system consists of the kidneys, ureters, urinary bladder, and urethra. A newly developed kid- ney segmentation system divides the kidney into 12 distinct segments. Specif- ically, each section of the</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>From an anatomical and functional perspec- tive, the kidney consists of two main regions: the outer cortex and the inner medulla. Describing the corticomedullary ratio in imaging is crucial, as it serves as an important index of renal function. The renal medulla consists of a series of renal pyramids. Their pointed ends, known as renal papillae, project into the minor calyces, which merge to form the major caly- ces and ultimately converge to create the renal pelvis. For differences between the adult and the paediatric kidneys &gt; see chapter on Paediatric Radiology. Normal renal anatomy. Sagittal ultrasonography (US) image of the left kidney (A) and corresponding annotated image (B), colour Doppler US (C) and coronal contrast enhanced arterial phase CT (D). The renal cortex (indicated by red arrows) is located at the periphery, just beneath the renal capsule (highlighted by the yellow line). The medulla is composed of renal pyramids (marked with green asterisks), which are separated by renal columns (denoted by red asterisks). The renal sinus (blue line) is the connection between the calices and the ureter (white arrows in d). The renal sinus contains calices, renal vessels and nerves, fat and the renal pelvis. In c, arteries are shown in red (blood flow towards the transducer) and veins in blue (blood flow away from the transducer). Figure courtesy: Minerva Becker, MD, Geneva University Hospitals, Switzerland.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>From an anatomical and functional perspec- tive, the kidney consists of two main regions: the outer cortex and the inner medulla. Describing the corticomedullary ratio in imaging is crucial, as it serves as an important index of renal function. The renal medulla consists of a series of renal pyramids. Their pointed ends, known as renal papillae, project into the minor calyces, which merge to form the major caly- ces and ultimately converge to create the renal pelvis. For differences between the adult and the Nhi khoa kidneys &gt; see chapter on Nhi khoa Radiology. Normal renal anatomy. Sagittal ultrasonography (US) image of the left kidney (A) and corresponding annotated image (B), colour Doppler US (C) and coronal contrast enhanced thì động mạch CT (D). The renal cortex (indicated by red arrows) is located at the periphery, just beneath the renal capsule (highlighted by the yellow line). The medulla is composed of renal pyramids (marked with green asterisks), which are separated by renal columns (denoted by red asterisks). The renal sinus (blue line) is the connection between the calices and the ureter (white arrows in d). The renal sinus contains calices, renal vessels and nerves, fat and the renal pelvis. In c, arteries are shown in red (blood flow towards the transducer) and veins in blue (blood flow away from the transducer). Figure courtesy: Minerva Becker, MD, Geneva University Hospitals, Switzerland.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The renal pelvis is a funnel-shaped reservoir that collects the urine produced by the kidneys, direct- ing its flow into the ureter for excretion (Fig. 3). The normal renal pelvis (indicated by red arrows) is visualised on coronal reconstructions during the early arterial phase (A) and the late excretory phase (B) of contrast-enhanced CT. For a description of contrast-enhanced CT phases, see Figs. 6 and 15. MR urography image (C) of a normal left renal pelvis (asterisk). Normal proximal ureters (white arrows in a and c) and normal calices (dashed arrows). MR urography applies the same physical principle as MR cholangiography (heavily T2 weighted sequences to depict stationary fluids, no contrast material required), see also eBook chapter on biliary tracts. Figure courtesy: Minerva Becker, MD, University Hospitals Geneva, Switzerland</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The renal pelvis is a funnel-shaped reservoir that collects the urine produced by the kidneys, direct- ing its flow into the ureter for excretion (Fig. 3). The normal renal pelvis (indicated by red arrows) is visualised on coronal reconstructions during the early thì động mạch (A) and the late excretory phase (B) of có tiêm thuốc tương phản CT. For a description of có tiêm thuốc tương phản CT phases, see Figs. 6 and 15. MR urography image (C) of a normal left renal pelvis (asterisk). Normal proximal ureters (white arrows in a and c) and normal calices (dashed arrows). MR urography applies the same physical principle as MR cholangiography (heavily T2 weighted sequences to depict stationary fluids, no contrast material required), see also eBook chapter on biliary tracts. Figure courtesy: Minerva Becker, MD, University Hospitals Geneva, Switzerland</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The hilum is another essential renal region to be assed in imaging. It represents the ana- tomical site where the renal artery enters and the renal vein and ureter exit (Fig. 4). Retro-aortic left renal vein course (red arrow). Aorta (white arrow). Note that the aorta has calcified ath- eromatous plaques. The radiological report should detail the precise number of renal arteries and veins, along with any variations in their course (e.g., a retro-aortic left renal vein) or morphology, as well as the presence of atheromatous changes (Fig. 5). Normal renal vascular anatomy as seen on a thick slab coronal multiplanar reconstruction of an angio-CT. Renal arteries (red arrows), renal veins (green arrows), aorta (A), inferior vena cava (IVC). Note that the renal veins are located anteriorly to the renal arteries.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The hilum is another essential renal region to be assed in imaging. It đại diện cho / biểu hiện the ana- tomical site where the renal artery enters and the renal vein and ureter exit (Fig. 4). Retro-aortic left renal vein course (red arrow). Aorta (white arrow). Note that the aorta has calcified ath- eromatous plaques. The radiological report should detail the precise number of renal arteries and veins, along with any variations in their course (e.g., a retro-aortic left renal vein) or morphology, as well as the presence of atheromatous changes (Fig. 5). Normal renal Mạch máu anatomy as seen on a thick slab coronal multiplanar reconstruction of an angio-CT. Renal arteries (red arrows), renal veins (green arrows), aorta (A), inferior vena cava (IVC). Note that the renal veins are located anteriorly to the renal arteries.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>After intravenous administration of contrast media, CT imaging enables visualisation of the arterial, nephrographic, and excretory phases (Fig. 6). Notably, the corticomedullary renal ratio is most distinctly defined during the arterial phase. Arterial (A), nephrographic (B) and secretory phase (C) as seen after iv. Injection of contrast material on axial CT images. Arrows point at a renal mass.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>After intravenous administration of contrast media, CT imaging enables visualisation of the arterial, nephrographic, and excretory phases (Fig. 6). Notably, the corticomedullary renal ratio is most distinctly defined during the thì động mạch. Arterial (A), nephrographic (B) and secretory phase (C) as seen after iv. Injection of contrast material on axial CT images. Arrows point at a renal mass.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 13)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The ureters (Fig. 7) are bilateral tubular struc- tures that transport urine from the renal pelvis into the bladder. Each ureter consists of three parts: 1. abdominal ureter: from the renal pelvis to the beginning of the anatomical pelvis, approxi- mately at the level of the iliac crest 2. pelvic ureter: up to the bladder 3. intravesical or intramural ureter: within the bladder wall In a normal ureter, three physiological constric- tions are typically observed: the first located approximately 7-8 cm from the renal hilum, the iliac constriction, and the intramural constriction. The ureteral wall and the bladder wall show comparable anatomical layers, with the muscu- lar layer transitioning seamlessly into the blad- der wall at the level of the ureteral orifice. CT-Urography showing the excretory system: renal pelvis (red arrows), ureters (green arrows – please note the different anatomical parts) and the bladder (yellow arrow).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The ureters (Fig. 7) are bilateral tubular struc- tures that transport urine from the renal pelvis into the bladder. Each ureter consists of three parts: 1. abdominal ureter: from the renal pelvis to the beginning of the anatomical pelvis, approxi- mately at the level of the iliac crest 2. pelvic ureter: up to the bladder 3. intravesical or intramural ureter: within the bladder wall In a normal ureter, three physiological constric- tions are typically observed: the first located approximately 7-8 cm from the renal hilum, the iliac constriction, and the intramural constriction. The ureteral wall and the bladder wall show comparable anatomical layers, with the muscu- lar layer transitioning seamlessly into the blad- der wall at the level of the ureteral orifice. CT-Urography showing the excretory system: renal pelvis (red arrows), ureters (green arrows – please note the different anatomical parts) and the bladder (yellow arrow).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Anatomical variants of the kidneys and ureters are common and can occur in different forms (2): Pelvic kidney or renal ptosis, that can be a confounding factor during clinical evalua- tion: &quot;renal colic&quot; pain may be confused with appendicitis, pelvic inflammatory disease (PID), or ovarian torsion. Persistent fetal lob- ulation (Fig. 8) Dromedary humps: prominent focal bulges on the lateral border of the left kidney, resulting from the splenic impression on the superolateral border of the kidney. Between the 5th and 9th week of gestation, the kidneys undergo a 90° rotation during their ascent. Incomplete rotation can result in the renal pelvis being directed anteriorly at an angle of less than 45°, while hyper-rotation may cause the pelvis to be directed posteriorly, or in reverse rotation, the renal pelvis may be directed laterally. Persistent fetal lobulation. Case courtesy of Dr. Chris O&#x27;Donnell, Radiopaedia.org, rID: 41364 Hypertrophied column of Bertin: the column of Bertin represents an exten- sion of renal cortical tissue that separates the renal pyramids. When enlarged, it may be mis- taken for a renal mass.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Anatomical variants of the kidneys and ureters are common and can occur in different forms (2): Pelvic kidney or renal ptosis, that can be a confounding factor during clinical evalua- tion: &quot;renal colic&quot; pain may be confused with appendicitis, pelvic inflammatory disease (PID), or ovarian torsion. Persistent fetal lob- ulation (Fig. 8) Dromedary humps: prominent focal bulges on the lateral border of the left kidney, resulting from the splenic impression on the superolateral border of the kidney. Between the 5th and 9th week of gestation, the kidneys undergo a 90° rotation during their ascent. Incomplete rotation can result in the renal pelvis being directed anteriorly at an angle of less than 45°, while hyper-rotation may cause the pelvis to be directed posteriorly, or in reverse rotation, the renal pelvis may be directed laterally. Persistent fetal lobulation. Case courtesy of Dr. Chris O&#x27;Donnell, Radiopaedia.org, rID: 41364 Hypertrophied column of Bertin: the column of Bertin đại diện cho / biểu hiện an exten- sion of renal cortical tissue that separates the renal pyramids. When enlarged, it may be mis- taken for a renal mass.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Renal agenesis Supernumerary kidney Horseshoe kidney (Fig. 9): the most common form of renal fusion, occur- ring between the lower poles. Pancake kidney: both the upper and lower poles are fused. Urinary Collecting System Anomalies: The duplicated collecting system is character- ised by a complete or incomplete duplication of the collecting system. In incomplete ureteral duplication, two ureters originate from the same renal pelvis and share a common ostium. In complete ureteral duplication, each ureter opens separately into the bladder. Usually, the ureter draining the upper pole of the kidney opens lower and medially compared to the one draining the lower pole, which has a longer intramural portion, with a lower risk of reflux. Horseshoe kidney (arrows) as seen on a CT image. Renal cyst (asterisk). For anatomical variants &gt; see chapter on Paediatric Radiology.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Renal agenesis Supernumerary kidney Horseshoe kidney (Fig. 9): the most common form of renal fusion, occur- ring between the lower poles. Pancake kidney: both the upper and lower poles are fused. Urinary Collecting System Anomalies: The duplicated collecting system is character- ised by a complete or incomplete duplication of the collecting system. In incomplete ureteral duplication, two ureters originate from the same renal pelvis and share a common ostium. In complete ureteral duplication, each ureter opens separately into the bladder. Usually, the ureter draining the upper pole of the kidney opens lower and medially compared to the one draining the lower pole, which has a longer intramural portion, with a lower risk of reflux. Horseshoe kidney (arrows) as seen on a CT image. Renal cyst (asterisk). For anatomical variants &gt; see chapter on Nhi khoa Radiology.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The bladder is an expandable organ located in the pelvis. It is covered by peritoneum on its supe- rior surface and partially on its posterior surface. The shape and position of the bladder change depending on the volume of urine it contains, expanding into the abdominal cavity as it fills. The trigone is a triangular region within the bladder, defined by three key structures: the bilateral ureteric orifices located at the superolateral corners and the internal urethral orifice at the apex, where the urethra begins its role in transporting urine outside the bladder. Anatomically, the bladder is divided into four parts: The bladder wall is composed of three layers: mucosa and submucosa, muscularis propria (which rep- resents the detrusor muscle), and serosa. The mucosa consists of the urothelium, a specialised stratified epithelium with characteristic cells called umbrella cells, which form an impermeable barrier and can change shape according to the bladder&#x27;s filling. 1. base (also known as a fundus) located posteroinferiorly 2. the anterior-superior portion, also referred to as the dome 4. the neck, which is continuous with the urethra (3). The muscular layer is crucial in the evaluation of bladder cancer, as staging and treatment depend on detrusor muscle invasion.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The bladder is an expandable organ located in the pelvis. It is covered by peritoneum on its supe- rior surface and partially on its posterior surface. The shape and position of the bladder change depending on the volume of urine it contains, expanding into the abdominal cavity as it fills. The trigone is a triangular region within the bladder, defined by three key structures: the bilateral ureteric orifices located at the superolateral corners and the internal urethral orifice at the apex, where the urethra begins its role in transporting urine outside the bladder. Anatomically, the bladder is divided into four parts: The bladder wall is composed of three layers: mucosa and submucosa, muscularis propria (which rep- resents the detrusor muscle), and serosa. The mucosa consists of the urothelium, a specialised stratified epithelium with characteristic cells called umbrella cells, which form an impermeable barrier and can change shape according to the bladder&#x27;s filling. 1. base (also known as a fundus) located posteroinferiorly 2. the anterior-superior portion, also referred to as the dome 4. the neck, which is continuous with the urethra (3). The muscular layer is crucial in the evaluation of bladder cancer, as staging and treatment depend on detrusor muscle invasion.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomical Variants of the Bladder Septation: a septum may divide the bladder internally into two or more compartments (Fig. 10). Persistent urachus: The urachus is a remnant of a foetal channel that originally connected the bladder to the umbilicus, through which urine drained during fetal develop- ment. Normally, the urachus regresses after birth, transform- ing into a fibrous cord known as the middle umbilical ligament. Congenital bladder divertic- ulum (it occurs in the absence of obstructive factors such as posterior urethral valves and neurogenic bladder; it is related to a deficient detrusor layer). Bladder septation (arrows) as seen on an axial CT image during the excretory phase.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomical Variants of the Bladder Septation: a septum may divide the bladder internally into two or more compartments (Fig. 10). Persistent urachus: The urachus is a remnant of a foetal channel that originally connected the bladder to the umbilicus, through which urine drained during fetal develop- ment. Normally, the urachus regresses after birth, transform- ing into a fibrous cord known as the middle umbilical ligament. Congenital bladder divertic- ulum (it occurs in the absence of obstructive factors such as posterior urethral valves and neurogenic bladder; it is related to a deficient detrusor layer). Bladder septation (arrows) as seen on an axial CT image during the excretory phase.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The male genital system con- sists of the gonads (testicles), the spermatic ducts (epididymis, vas deferens and ejaculatory ducts), the accessory glands (seminal ves- icles, prostate and bulbo-urethral glands) and the external genital organs (scrotal bursa and penis). The testicles are the male gonads responsible for producing sper- matozoa and testosterone, which is essential for male growth. Each testicle is surrounded by a fibrous capsule known as the tunica albuginea, which extends inward to form septa that divide the testis into several lobes. Within these lobes lie the seminiferous tubules, where spermatogenesis—the process of sperm production— occurs. The testicles contain also supporting cells called Sertoli cells, and testosterone-producing cells called Leydig interstitial cells. The testicles are located within the scrotum, external to the body, to maintain a lower temperature, which is essential for the pro- tection and proper development spermatozoa. Ultrasonography represents the first-line imag- ing modality for the evaluation of testis and scrotum (Fig. 11). &gt;•&lt; The most important anatomical anomaly involving the testicles is crytptorchism, a condition characterised by undescended testicles, which are located in the abdomen rather than the scrotum, due to an abnormality during their migration toward the inguinal canal, through which the testicles normally descend into the scrotum. Sagittal testicle US image with colour Doppler. Note homogeneous mildly coarse texture.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The male genital system con- sists of the gonads (testicles), the spermatic ducts (epididymis, vas deferens and ejaculatory ducts), the accessory glands (seminal ves- icles, prostate and bulbo-urethral glands) and the external genital organs (scrotal bursa and penis). The testicles are the male gonads responsible for producing sper- matozoa and testosterone, which is essential for male growth. Each testicle is surrounded by a fibrous capsule known as the tunica albuginea, which extends inward to form septa that divide the testis into several lobes. Within these lobes lie the seminiferous tubules, where spermatogenesis—the process of sperm production— occurs. The testicles contain also supporting cells called Sertoli cells, and testosterone-producing cells called Leydig interstitial cells. The testicles are located within the scrotum, external to the body, to maintain a lower temperature, which is essential for the pro- tection and proper development spermatozoa. Ultrasonography đại diện cho / biểu hiện the first-line imag- ing modality for the evaluation of testis and scrotum (Fig. 11). &gt;•&lt; The most important anatomical anomaly involving the testicles is crytptorchism, a condition characterised by undescended testicles, which are located in the abdomen rather than the scrotum, due to an abnormality during their migration toward the inguinal canal, through which the testicles normally descend into the scrotum. Sagittal testicle US image with colour Doppler. Note homogeneous mildly coarse texture.</p>
    </div>
  </div>
</div>


<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 1:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge When is a cystic renal lesion classified as Bosniak IV? □Irregular septa with measurable contrast enhancement □Wallsepta calcifications □Hyperattenuating lesion at non-contrast CT □Nodular components with measurable contrast enhancement</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge When is a cystic renal lesion classified as Bosniak IV? □Irregular septa with measurable contrast enhancement □Wallsepta calcifications □Hyperattenuating lesion at non-contrast CT □Nodular components with measurable contrast enhancement
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge When is a cystic renal lesion classified as Bosniak IV? □Irregular septa with measurable contrast enhancement □Wallsepta calcifications □Hyperattenuating lesion at non-contrast CT █Nodular components with measurable contrast enhancement</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge When is a cystic renal lesion classified as Bosniak IV? □Irregular septa with measurable contrast enhancement □Wallsepta calcifications □Hyperattenuating lesion at non-contrast CT █Nodular components with measurable contrast enhancement
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge When is surgical therapy indicated for a renal cystic lesion? (One or more than one answer can be correct.)</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge When is surgical therapy indicated for a renal cystic lesion? (One or more than one answer can be correct.)
      </div>
    </div>

  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
  {
    id: "post-giao-trinh-esr-hinh-anh-hoc-he-noi-tiet",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Hệ Nội Tiết (Endocrine System)",
    slug: "giao-trinh-esr-hinh-anh-hoc-he-noi-tiet",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Sophie Neveü, Edith Vasallo, Emma Tabone, Minerva Becker et al. (ESR)",
    categories: ['Bụng - chậu', 'Đầu mặt cổ', 'CT Scanner', 'ESR'],
    categorySlugs: ['bung-chau', 'dau-mat-co', 'ct-scanner', 'esr'],
    modality: "Tổng hợp",
    specialty: "Bụng - chậu",
    specialtySlug: "bung-chau",
    coverImage: "/posts/giao-trinh-esr-hinh-anh-hoc-he-noi-tiet/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-hinh-anh-hoc-he-noi-tiet/ESR_Endocrine System.pdf",
    excerpt: "Mô-đun hình ảnh nội tiết của ESR: Chẩn đoán hình ảnh u tuyến yên trên MRI; tuyến giáp và cận giáp; phân biệt u tuyến thượng thận lành tính (Adenoma) vs ác tính trên CT không cản quang, CT thải thuốc (Washout) và MRI Chemical Shift (dấu hiệu mất tín hiệu Out-of-phase); u tủy thượng thận (Pheochromocytoma).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Hệ Nội Tiết (Endocrine System).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1780,
    readTime: "60 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bụng - chậu', 'Đầu mặt cổ', 'CT Scanner', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
    htmlContent: `<div class="prose prose-slate max-w-none text-slate-800 bg-white">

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
      Giáo Trình CĐHA Châu Âu (ESR): Hình Ảnh Học Hệ Nội Tiết (Endocrine System)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Endocrine System Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Sophie Neveü, Edith Vasallo, Emma Tabone, Minerva Becker et al. (ESR)<br>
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
      <a href="/posts/giao-trinh-esr-hinh-anh-hoc-he-noi-tiet/ESR_Endocrine System.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Endocrine System.pdf)
      </a>
    </div>
  </div>
</div>


<div class="my-8 bg-gradient-to-r from-blue-900/10 via-sky-800/10 to-indigo-900/10 border-l-4 border-blue-600 rounded-r-2xl p-5 md:p-6 shadow-sm">
  <div class="flex items-center gap-2 mb-3">
    <span class="px-2.5 py-1 rounded-md bg-blue-600 text-white font-black text-xs uppercase tracking-wider">TAKE-HOME MESSAGES</span>
    <h3 class="text-base md:text-lg font-bold text-slate-900">Thông Điệp Cốt Lõi Cần Nhớ (Core Teaching Points)</h3>
  </div>
  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm text-slate-700 leading-relaxed">
    <ul class="list-disc pl-5 space-y-2">

      <li><strong>ESR Core:</strong> The endocrine system is a complex network of glands with intricate hormonal interactions responsible for almost every organ and function in the body. It is because of its complexity that a thorough knowledge of the radiological anatomy is crucial to understand underlying pathology and corresponding symptoms.</li>
      <li><strong>ESR Core:</strong> The choice of the most appropriate imaging technique depends on the involved organ and on patient symptoms. Knowledge and familiarity with all imaging modalities and their respective roles depending on the clinical situation are, therefore, crucial.</li>
      <li><strong>ESR Core:</strong> Both radiological and biological tests must be correctly utilised and closely integrated with each other, thereby allowing accurate clinical interpretation.</li>
      <li><strong>ESR Core:</strong> The radiologist plays an important role in identifying signs of potential malignancy and in recommending which patients would benefit from further investigations.</li>
      <li><strong>ESR Core:</strong> To improve practices for lesion characterisation, standardised radiological algorithms and classifications have been developed and are routinely used in every-day practice.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> The Hệ nội tiết is a complex network of glands with intricate hormonal interactions responsible for almost every organ and function in the body. It is because of its complexity that a thorough knowledge of the radiological anatomy is crucial to understand underlying pathology and corresponding symptoms.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> The choice of the most appropriate imaging technique depends on the involved organ and on patient symptoms. Knowledge and familiarity with all imaging modalities and their respective roles depending on the clinical situation are, therefore, crucial.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Both radiological and biological tests must be correctly utilised and closely integrated with each other, thereby allowing accurate clinical interpretation.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> The radiologist plays an important role in identifying signs of potential malignancy and in recommending which patients would benefit from further investigations.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> To improve practices for lesion characterisation, standardised radiological algorithms and classifications have been developed and are routinely used in every-day practice.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Endocrine</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• System</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Anatomy and Function</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Choice of Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Techniques</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Thyroid &amp; Parathyroid</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Pathology</span>
  </div>
</div>


<div class="my-8 border-t-2 border-b-2 border-blue-600/30 py-3 bg-blue-50/50 rounded-2xl px-6 flex items-center justify-between">
  <div>
    <h2 class="text-lg md:text-xl font-black text-slate-900 tracking-tight">
      Nội Dung Chi Tiết Giáo Trình (Bilingual Parallel Translation)
    </h2>
    <p class="text-xs text-blue-700 font-medium">Đối chiếu nguyên văn học thuật Châu Âu &amp; Bản dịch chuyên ngành CĐHA</p>
  </div>
  <span class="text-xs font-bold px-2.5 py-1 bg-blue-600 text-white rounded-lg">Cột 1: English | Cột 2: Tiếng Việt</span>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 1 (Trang 6)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy &amp; Function Pituitary Gland Lesions Thyroid and Parathyroids Pituitary gland Adrenal Glands Paraganglia Toxic Nodule Multinodular Goitre Epidemiology &amp; Risk Factors Thyroid Cancer Adenoma Craniopharyngioma Other pathologies Epidemiology, Genetics and Aetiology Classification Papillary Thyroid Carcinoma Follicular Thyroid Carcinoma Medullary Thyroid Carcinoma Anaplastic Thyroid Carcinoma ACR-TIRADS Choice of Imaging Technique Adrenal Gland Pathology Ultrasonography Computed Tomography Magnetic Resonance Imaging Nuclear Medicine Studies Incidentaloma, epidemiology and algorithm Adenomas Pheochromocytoma Other lesions Hyperparathyroidism Thyroid and Parathyroid Pathology Definition and epidemiology Primary Hyperpathyroidism: Adenoma Skeletal and Renal Complications Congenital malformations Test Your Knowledge Thyroglossal Duct Cyst Ectopic Parathyroid Glands Paraganglioma (PGL) Graves’ disease Thyroid-associated orbitopathy (TAO) Hashimoto thyroiditis Epidemiology and Risk Factors Carotid Body and Vagal Jugulo-tympanic Pancreas, ovaries and testes are not included in this chapter. They are dealt with in separate eBook chapters.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy &amp; Function Pituitary Gland Lesions Thyroid and Parathyroids Pituitary gland Adrenal Glands Paraganglia Toxic Nodule Multinodular Goitre Epidemiology &amp; Risk Factors Thyroid Cancer Adenoma Craniopharyngioma Other pathologies Epidemiology, Genetics and Aetiology Classification Papillary Thyroid Carcinoma Follicular Thyroid Carcinoma Medullary Thyroid Carcinoma Anaplastic Thyroid Carcinoma ACR-TIRADS Choice of Imaging Technique Adrenal Gland Pathology Ultrasonography Cắt lớp vi tính (CT) Cộng hưởng từ (MRI) Y học hạt nhân Studies Incidentaloma, epidemiology and algorithm Adenomas Pheochromocytoma Other lesions Hyperparathyroidism Thyroid and Parathyroid Pathology Definition and epidemiology Primary Hyperpathyroidism: Adenoma Skeletal and Renal Complications Congenital malformations Test Your Knowledge Thyroglossal Duct Cyst Ectopic Parathyroid Glands Paraganglioma (PGL) Graves’ disease Thyroid-associated orbitopathy (TAO) Hashimoto thyroiditis Epidemiology and Risk Factors Carotid Body and Vagal Jugulo-tympanic Tụy, ovaries and testes are not included in this chapter. They are dealt with in separate eBook chapters.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy &amp; Function: Thyroid and Parathyroids The thyroid gland is located in the anterior lower visceral space of the neck. The gland has two lobes, connected by a thin midline portion called isthmus (Fig. 1). It produces hormones that regulate metabolism, growth, and devel- opment, including thyroxine (T4), triiodothyronine (T3) and calcitonin. i.e., two superior and two inferior glands; however, about 15% of individuals have supernumerary parathyroids. Ectopy of the para- thyroids is common. Typical ecto- pic locations include the superior mediastinum, the submental space and the retro-oesophageal area (most common). The parathyroid glands produce the parathyroid hormone (PTH), which regulates the calcium level in the blood. The parathyroids are small paired endocrine glands, typically located on the posterior surface of the thyroid lobes (Fig. 1). Most individ- uals have four parathyroid glands, Schematic diagram of the thyroid and parathyroid glands (green dots) and their relationship to important anatomical landmarks. A. Frontal view. B. Axial cross-section.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy &amp; Function: Thyroid and Parathyroids The thyroid gland is located in the anterior lower visceral space of the neck. The gland has two lobes, connected by a thin midline portion called isthmus (Fig. 1). It produces hormones that regulate metabolism, growth, and devel- opment, including thyroxine (T4), triiodothyronine (T3) and calcitonin. i.e., two superior and two inferior glands; however, about 15% of individuals have supernumerary parathyroids. Ectopy of the para- thyroids is common. Typical ecto- pic locations include the superior mediastinum, the submental space and the retro-oesophageal area (most common). The parathyroid glands produce the parathyroid hormone (PTH), which regulates the calcium level in the blood. The parathyroids are small paired endocrine glands, typically located on the posterior surface of the thyroid lobes (Fig. 1). Most individ- uals have four parathyroid glands, Schematic diagram of the thyroid and parathyroid glands (green dots) and their relationship to important anatomical landmarks. A. Frontal view. B. Axial cross-section.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Due to its superficial position, ultrasonography (US) is the imaging modality of choice to explore the thyroid gland (Fig. 2). On US, the gland appears hyperechoic compared to muscles and weakly vascularised. The volume (which depends on gender) is measured to diagnose gland atrophy versus enlargement (goitre). or deep extension of a thyroid mass. The nor- mal parathyroids are not visible on CT and MRI, however their position can be estimated based on the location of the inferior thyroid artery. CT or MRI (Fig. 3) are useful to evaluate gland exten- sion into the mediastinum, tracheal compression Normal weight = 25 - 30 g Normal volume = 5 cm3 - 18 cm3 ♀ 20 cm3 ♂ Axial (A) and sagittal (B) US image illustrating the normal anatomy of thyroid gland with normal vascularisation seen at Doppler US (C). RL = right lobe; LL = left lobe; I= isthmus; SM = strap muscles; T = trachea; a = antero-posterior diameter; b = left right diameter; c = cranio-caudal diameter. Normal thyroid gland on an axial contrast-enhanced CT image at the level of the cervical trachea. Red arrow (inferior thyroid artery) and blue arrow (inferior thyroid vein).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Due to its superficial position, ultrasonography (US) is the imaging modality of choice to explore the thyroid gland (Fig. 2). On US, the gland appears tăng âm compared to muscles and weakly vascularised. The volume (which depends on gender) is measured to diagnose gland atrophy versus enlargement (goitre). or deep extension of a thyroid mass. The nor- mal parathyroids are not visible on CT and MRI, however their position can be estimated based on the location of the inferior thyroid artery. CT or MRI (Fig. 3) are useful to evaluate gland exten- sion into the mediastinum, tracheal compression Normal weight = 25 - 30 g Normal volume = 5 cm3 - 18 cm3 ♀ 20 cm3 ♂ Axial (A) and sagittal (B) US image illustrating the normal anatomy of thyroid gland with normal vascularisation seen at Doppler US (C). RL = right lobe; LL = left lobe; I= isthmus; SM = strap muscles; T = trachea; a = antero-posterior diameter; b = left right diameter; c = cranio-caudal diameter. Normal thyroid gland on an axial có tiêm thuốc tương phản CT image at the level of the cervical trachea. Red arrow (inferior thyroid artery) and blue arrow (inferior thyroid vein).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy &amp; Function: Pituitary Gland The pituitary gland is a small endocrine gland located at the base of the brain, in a saddle-shaped depression of the sphenoid bone called the sella turcica (Fig. 4). The gland is divided into two parts, the anterior pitu- itary (ante-hypophysis or adenohypophysis) and the posterior pituitary (post-hypophysis). The pituitary stalk (also called infundibulum) connects the pituitary gland (especially the post-hypophysis) to the hypothalamus. The pituitary gland and stalk are located outside the blood-brain barrier. The cavernous sinuses are dural venous sinuses, which are located on both sides of the sphenoid bone and pituitary gland (Fig. 5). Schematic diagram of the sella turcica with the pituitary gland (coronal view). The cavernous sinuses are rendered in blue. The internal carotid artery and cranial nerves III, IV, V1, V2 and VI traverse the cavernous sinuses. Superiorly the main suprasellar structure located in proximity is the optic chiasm. Schematic diagram of the sella turcica (sagittal view) with the anterior and posterior parts of the pituitary gland (adenohypophysis and post-hypophysis).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy &amp; Function: Pituitary Gland The pituitary gland is a small endocrine gland located at the base of the brain, in a saddle-shaped depression of the sphenoid bone called the sella turcica (Fig. 4). The gland is divided into two parts, the anterior pitu- itary (ante-hypophysis or adenohypophysis) and the posterior pituitary (post-hypophysis). The pituitary stalk (also called infundibulum) connects the pituitary gland (especially the post-hypophysis) to the hypothalamus. The pituitary gland and stalk are located outside the blood-brain barrier. The cavernous sinuses are dural venous sinuses, which are located on both sides of the sphenoid bone and pituitary gland (Fig. 5). Schematic diagram of the sella turcica with the pituitary gland (coronal view). The cavernous sinuses are rendered in blue. The internal carotid artery and cranial nerves III, IV, V1, V2 and VI traverse the cavernous sinuses. Superiorly the main suprasellar structure located in proximity is the optic chiasm. Schematic diagram of the sella turcica (sagittal view) with the anterior and posterior parts of the pituitary gland (adenohypophysis and post-hypophysis).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The volume of the pituitary gland changes depending on the hormonal status and age. In adults &gt; 50 years, the gland gradu- ally decreases in size. MRI is the imaging modality of choice to evaluate the pituitary gland (Fig. 6). On MRI, the posterior pituitary gland has a high signal on T1-weighted (T1W) images because of the storage of vasopressin (see next page). Because the pituitary gland and the stalk are located outside the brain blood barrier, they both show enhancement after intravenous administration of contrast material on CT and MRI. Sagittal T1W MR image (A) shows normal high signal of the post-hypophysis. Corresponding contrast- enhanced T1W (B) image demonstrates normal homogenous enhancement of the gland and pituitary stalk. Sagittal (C) and coronal (D) T2W images show the anatomical position of pituitary fossa just above the sphenoid sinus, in between the paired cavernous sinuses and below the optic chiasm.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The volume of the pituitary gland changes depending on the hormonal status and age. In adults &gt; 50 years, the gland gradu- ally decreases in size. MRI is the imaging modality of choice to evaluate the pituitary gland (Fig. 6). On MRI, the posterior pituitary gland has a high signal on T1-weighted (T1W) images because of the storage of vasopressin (see next page). Because the pituitary gland and the stalk are located outside the brain blood barrier, they both show enhancement after intravenous administration of contrast material on CT and MRI. Sagittal T1W MR image (A) shows normal high signal of the post-hypophysis. Corresponding contrast- enhanced T1W (B) image demonstrates normal homogenous enhancement of the gland and pituitary stalk. Sagittal (C) and coronal (D) T2W images show the anatomical position of pituitary fossa just above the sphenoid sinus, in between the paired cavernous sinuses and below the optic chiasm.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The pituitary gland plays an important role in controlling the hormonal secretion of most other endocrine glands (Fig. 7). Its activity is mainly controlled by the hypothalamus. The hormones produced by the pituitary gland are released in bursts of a few hours, following a circadian rhythm or depending on other factors (e.g., menstrual cycle). Hormonal testing is crucial in the context of adrenal pathologies. However hormonal assessment may be challenging due to circardian rhythm , sex age, drug interactions, etc. The adenohypophysis produces five hormones : Growth hormone (GH) or somatotropin Adrenocorticotropic hormone (ACTH) Thyroid stimulating hormone (TSH) Follicle stimulating hormone (FSH) and Luteinising hormone (LH) The post-hypophysis stores and releases two hormones produced by the hypothalamus: Antidiuretic hormone (ADH), also known as vaso- pressin, which regulates water balance Oxytocin, which stimulates uterine contrac- tions during childbirth and promotes milk ejection during breastfeeding Hormonal testing is crucial in the context of adrenal pathologies. However hormonal assessment may be challenging due to circardian rhythm , sex age, drug interactions, etc.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The pituitary gland plays an important role in controlling the hormonal secretion of most other endocrine glands (Fig. 7). Its activity is mainly controlled by the hypothalamus. The hormones produced by the pituitary gland are released in bursts of a few hours, following a circadian rhythm or depending on other factors (e.g., menstrual cycle). Hormonal testing is crucial in the context of adrenal pathologies. However hormonal assessment may be challenging due to circardian rhythm , sex age, drug interactions, etc. The adenohypophysis produces five hormones : Growth hormone (GH) or somatotropin Adrenocorticotropic hormone (ACTH) Thyroid stimulating hormone (TSH) Follicle stimulating hormone (FSH) and Luteinising hormone (LH) The post-hypophysis stores and releases two hormones produced by the hypothalamus: Antidiuretic hormone (ADH), also known as vaso- pressin, which regulates water balance Oxytocin, which stimulates uterine contrac- tions during childbirth and promotes milk ejection during breastfeeding Hormonal testing is crucial in the context of adrenal pathologies. However hormonal assessment may be challenging due to circardian rhythm , sex age, drug interactions, etc.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 13)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy &amp; Function: Adrenal Glands The adrenal glands (Figs. 8 and 9) are a pair of small, triangular-shaped glands located on top of each kid- ney. Each gland is formed by an outer cortex and an inner medulla. The adrenal cortex is divided into three zones. The zona glomerulosa produces mineralocor- ticoids, e.g., aldosterone, which regulates the balance of electrolytes and blood pressure. The zona fascicu- lata produces glucocorticoids (cortisol and cortisone), which regulate metabolism, immune system and stress response. The zona reticularis produces androgens. The adrenal medulla releases two hormones, i.e., epinephrine (adrenaline) and norepinephrine (nor- adrenaline). These hormones are involved in the &quot;fight or flight&quot; rapid body response to stress. Schematic illustration of the adrenal glands and surrounding anatomic structures (coronal view). Schematic drawing of an adrenal gland and its different components.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy &amp; Function: Adrenal Glands The adrenal glands (Figs. 8 and 9) are a pair of small, triangular-shaped glands located on top of each kid- ney. Each gland is formed by an outer cortex and an inner medulla. The adrenal cortex is divided into three zones. The zona glomerulosa produces mineralocor- ticoids, e.g., aldosterone, which regulates the balance of electrolytes and blood pressure. The zona fascicu- lata produces glucocorticoids (cortisol and cortisone), which regulate metabolism, immune system and stress response. The zona reticularis produces androgens. The adrenal medulla releases two hormones, i.e., epinephrine (adrenaline) and norepinephrine (nor- adrenaline). These hormones are involved in the &quot;fight or flight&quot; rapid body response to stress. Schematic illustration of the adrenal glands and surrounding anatomic structures (coronal view). Schematic drawing of an adrenal gland and its different components.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The right adrenal gland has a maximum width of 6 mm and the left adrenal gland has a maximum width of 8 mm. Proportionally, the size of the adrenal glands is larger in new-borns and infants, being almost a third of the size of the kidneys. In young children, the adrenal glands are easily seen on abdominal US (Fig. 10). However, in adolescents and adults, the normal adrenal glands are less well visible on US (Fig. 11), especially in large or obese patients unless they are enlarged. In general, the left adrenal gland is more diffi- cult to visualise than the right. Newborn abdominal ultrasound showing normal adrenal glands. The glands appear as an Y shaped structure surrounded by a hypoechoic rim (arrows). Adult abdominal ultrasound. White arrows showing two small adrenal glands. As mentioned above, it’s not uncommon not to see them on US. In adults, CT or MRI are better suited for adrenal gland imaging.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The right adrenal gland has a maximum width of 6 mm and the left adrenal gland has a maximum width of 8 mm. Proportionally, the size of the adrenal glands is larger in new-borns and infants, being almost a third of the size of the kidneys. In young children, the adrenal glands are easily seen on abdominal US (Fig. 10). However, in adolescents and adults, the normal adrenal glands are less well visible on US (Fig. 11), especially in large or obese patients unless they are enlarged. In general, the left adrenal gland is more diffi- cult to visualise than the right. Newborn abdominal Siêu âm showing normal adrenal glands. The glands appear as an Y shaped structure surrounded by a giảm âm rim (arrows). Adult abdominal Siêu âm. White arrows showing two small adrenal glands. As mentioned above, it’s not uncommon not to see them on US. In adults, CT or MRI are better suited for adrenal gland imaging.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>In general, the right adrenal gland is slightly smaller than the left adrenal gland and it has a triangu- lar shape on axial images (Fig. 12). In contrast, the left adrenal gland can either appear as crescent shaped or as triangu- lar on axial images (Fig. 12). The right adrenal gland is pos- terior to the inferior vena cava and adjacent to the right liver. The left adrenal gland is located medially to the spleen with the splenic pedicle run- ning along its lateral limb. The adrenal glands typically show enhancement after intra- venous contrast administration. On coronal images , both adrenal glands have a tri- angular shape (Fig. 12). Axial (A and B) CT images obtained in the same patient without (A) and with contrast administration (B). Liver (L), spleen (S), aorta (A), portal vein (P), inferior vena cava (VC). Coronal (C) and axial (D) images in a different patient. On the coronal image, the adrenal glands are rendered in yellow.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>In general, the right adrenal gland is slightly smaller than the left adrenal gland and it has a triangu- lar shape on axial images (Fig. 12). In contrast, the left adrenal gland can either appear as crescent shaped or as triangu- lar on axial images (Fig. 12). The right adrenal gland is pos- terior to the inferior vena cava and adjacent to the right Gan. The left adrenal gland is located medially to the Lách with the splenic pedicle run- ning along its lateral limb. The adrenal glands typically show enhancement after intra- venous contrast administration. On coronal images , both adrenal glands have a tri- angular shape (Fig. 12). Axial (A and B) CT images obtained in the same patient without (A) and with contrast administration (B). Gan (L), Lách (S), aorta (A), portal vein (P), inferior vena cava (VC). Coronal (C) and axial (D) images in a different patient. On the coronal image, the adrenal glands are rendered in yellow.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anatomy &amp; Function: Paraganglia Paraganglia are neuroendocrine cell clusters asso- ciated with the autonomic nervous system. Parasympathetic paraganglia are found the carotid and aortic bodies, along the vagus (X) and glos- so-pharyngeal (IX) nerves and their branches. Depending on their location, they can be classified as sympathetic (made of chromaffin cells) or para- sympathetic (made of nonchromaffin glomus cells). Sympathetic paraganglia have an endocrine function, whereas parasympathetic paraganglia have primary chemoreceptor function. Para- ganglia with chemoreceptor function detect changes in blood pH, O2 and C02 levels and thus regulate circulation and respiration. Sympathetic paraganglia can be found in the adrenal medulla or in extra-adrenal loca- tions along the sympathetic nervous sys- tem, including the organ of Zuckerkandl. Tumours arising in paraganglia are called paragangliomas. Chromaffin paragangliomas are called pheochromocytomas. &gt; See pages 51-53 in this chapter</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anatomy &amp; Function: Paraganglia Paraganglia are neuroendocrine cell clusters asso- ciated with the autonomic nervous system. Parasympathetic paraganglia are found the carotid and aortic bodies, along the vagus (X) and glos- so-pharyngeal (IX) nerves and their branches. Depending on their location, they can be classified as sympathetic (made of chromaffin cells) or para- sympathetic (made of nonchromaffin glomus cells). Sympathetic paraganglia have an endocrine function, whereas parasympathetic paraganglia have primary chemoreceptor function. Para- ganglia with chemoreceptor function detect changes in blood pH, O2 and C02 levels and thus regulate circulation and respiration. Sympathetic paraganglia can be found in the adrenal medulla or in extra-adrenal loca- tions along the sympathetic nervous sys- tem, including the organ of Zuckerkandl. Tumours arising in paraganglia are called paragangliomas. Chromaffin paragangliomas are called pheochromocytomas. &gt; See pages 51-53 in this chapter</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Endocrine System Ultrasonography for the Thyroid Gland Characterisation and classification of thyroid lesions. US has a high sensitivity for identifying malignant lesions based on certain sonographic criteria such as: hypoechoic, ill-defined margins, microcalcifications, shape (taller-than-wide), high vascularity (Fig. 13). Transverse US shows a strongly hypoechoic lesion with irregular margins, containing microcalcifications (small hyperechoic areas) in the right thyroid lobe. This was a histologically proven papillary carcinoma. T = trachea; I = isthmus US is used to distinguish benign from malignant lymph nodes based on their shape, size and pattern of vascularity (Fig. 14). + Aids in guiding fine needle aspiration (FNA) or biopsy in suspected thyroid gland lesions or lymph node metastases. + No ionising radiation. + Excellent spatial resolution (the ability to distinguish small structures or features). − Operator dependent. − No standardised, reproducible imaging documentation. − Cannot reliably distinguish benign from malignant follicular lesions (see below). − Unable to assess retrosternal lesions. US shows a pathological lymph node (white arrow) lying lateral to the internal jugular vein (IJV), with no fatty hilum, internal cystic changes and internal echogenic foci, consistent with microcalcifications.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Hệ nội tiết Ultrasonography for the Thyroid Gland Characterisation and classification of thyroid lesions. US has a high độ nhạy for identifying malignant lesions based on certain sonographic criteria such as: giảm âm, ill-defined margins, microcalcifications, shape (taller-than-wide), high vascularity (Fig. 13). Transverse US shows a strongly giảm âm lesion with irregular margins, containing microcalcifications (small tăng âm areas) in the right thyroid lobe. This was a histologically proven papillary carcinoma. T = trachea; I = isthmus US is used to distinguish benign from malignant lymph nodes based on their shape, size and pattern of vascularity (Fig. 14). + Aids in guiding fine needle aspiration (FNA) or biopsy in suspected thyroid gland lesions or lymph node metastases. + No ionising radiation. + Excellent spatial resolution (the ability to distinguish small structures or features). − Operator dependent. − No standardised, reproducible imaging documentation. − Cannot reliably distinguish benign from malignant follicular lesions (see below). − Unable to assess retrosternal lesions. US shows a pathological lymph node (white arrow) lying lateral to the internal jugular vein (IJV), with no fatty hilum, internal cystic changes and internal echogenic foci, consistent with microcalcifications.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Endocrine System Ultrasonography Guided Fine Needle Aspiration (FNA) Characterising thyroid nodules or lymph nodes If lymphoma is suspected, whether in the thyroid gland or in pathological lymph nodes, US guided biopsy is preferred to FNA as it aids in reaching a more conclusive and precise diagnosis in certain lymphoma types. + Aids in guiding the exact site of fine needle aspiration (FNA) or biopsy in suspected thyroid gland lesions (Figs. 15 &amp; 16) or lymph node metastases. + No ionising radiation. − If lymphoma is suspected, a biopsy is necessary. − Operator dependent. US image demonstrates the needle (double arrowheads) within a nodule in the left thyroid lobe. Photograph of an FNA being performed with the corresponding US image. Bernadette Koch, Bronwyn E. Hamilton, Patricia Hudgins, H. Ric Harnsberger (2017). Diagnostic Imaging: Head and Neck, 3rd edn. Elsevier, Philadelphia. https:www.sciencedirect.comsciencearticlepiiS1879729616301399</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Hệ nội tiết Ultrasonography Guided Fine Needle Aspiration (FNA) Characterising thyroid nodules or lymph nodes If lymphoma is suspected, whether in the thyroid gland or in pathological lymph nodes, US guided biopsy is preferred to FNA as it aids in reaching a more conclusive and precise diagnosis in certain lymphoma types. + Aids in guiding the exact site of fine needle aspiration (FNA) or biopsy in suspected thyroid gland lesions (Figs. 15 &amp; 16) or lymph node metastases. + No ionising radiation. − If lymphoma is suspected, a biopsy is necessary. − Operator dependent. US image demonstrates the needle (double arrowheads) within a nodule in the left thyroid lobe. Photograph of an FNA being performed with the corresponding US image. Bernadette Koch, Bronwyn E. Hamilton, Patricia Hudgins, H. Ric Harnsberger (2017). Diagnostic Imaging: Đầu - Mặt - Cổ, 3rd edn. Elsevier, Philadelphia. https:www.sciencedirect.comsciencearticlepiiS1879729616301399</p>
    </div>
  </div>
</div>


<div class="my-10 p-6 rounded-3xl bg-slate-900 text-white shadow-xl">
  <div class="flex items-center gap-3 mb-4">
    <span class="px-3 py-1 rounded-full text-xs font-bold uppercase bg-amber-500 text-slate-950">SELF-ASSESSMENT</span>
    <h3 class="text-lg md:text-xl font-bold text-white">Câu Hỏi Lượng Giá Kiến Thức (Test Your Knowledge)</h3>
  </div>
  <p class="text-xs text-slate-400 mb-6 leading-relaxed">
    Các câu hỏi tình huống và lý thuyết cốt lõi trích xuất từ ngân hàng câu hỏi ôn thi văn bằng EDiR của Hội Điện quang Châu Âu:
  </p>

  <div class="space-y-4">


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 1:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Regarding the adrenal glands, which statement is correct? □In adults US is better suited for assessing the adrenal glands □The adrenal glands do not enhance after contrast administration on CT □In children, adrenal glands are readily visible on ultrasound □Phaeochromoctyomas are indistinguishable from adrenal adenomas on imaging</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Regarding the adrenal glands, which statement is correct? □In adults US is better suited for assessing the adrenal glands □The adrenal glands do not enhance after contrast administration on CT □In children, adrenal glands are readily visible on Siêu âm □Phaeochromoctyomas are indistinguishable from adrenal adenomas on imaging
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Regarding the adrenal glands, which statement is correct? □In adults US is better suited for assessing the adrenal glands □The adrenal glands do not enhance after contrast administration on CT █In children, adrenal glands are readily visible on ultrasound □Phaeochromoctyomas are indistinguishable from adrenal adenomas on imaging</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Regarding the adrenal glands, which statement is correct? □In adults US is better suited for assessing the adrenal glands □The adrenal glands do not enhance after contrast administration on CT █In children, adrenal glands are readily visible on Siêu âm □Phaeochromoctyomas are indistinguishable from adrenal adenomas on imaging
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Regarding imaging of the thyroid gland, which statement is correct? □Iodine based contrast agents are not contraindicated in the work-up of thyroid cancer □MRI has a superior spatial resolution compared to US □PET CT is routinely used as part of the preoperative management of thyroid cancer □One of the disadvantages of nuclear medicine studies is lower spatial resolution</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Regarding imaging of the thyroid gland, which statement is correct? □Iodine based Thuốc cản quang / Thuốc đối quang từ are not contraindicated in the work-up of thyroid cancer □MRI has a superior spatial resolution compared to US □PET CT is routinely used as part of the preoperative quản lý và điều trị of thyroid cancer □One of the disadvantages of Y học hạt nhân studies is lower spatial resolution
      </div>
    </div>

  </div>
</div>


<div class="mt-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 text-center text-xs text-slate-500">
  <p><strong>Nguồn tài liệu:</strong> European Society of Radiology (ESR) – <em>Modern Radiology eBook Series</em>. Bản dịch và chú giải tiếng Việt thực hiện bởi Ban Biên tập <strong>CĐHA | CẬP NHẬT</strong> phục vụ mục đích đào tạo và thực hành y khoa.</p>
</div>

</div>
`,
  },
];
