import { Post } from "@/types";

export const GROUP1_PHYSICS_POSTS: Post[] = [
  {
    id: "post-giao-trinh-esr-x-quang-quy-uoc",
    title: "Giáo Trình CĐHA Châu Âu (ESR): X-quang Quy Ước (Conventional X-Ray)",
    slug: "giao-trinh-esr-x-quang-quy-uoc",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Pascal Monnin, Marta Sans-Merce et al. (ESR Physics & Technical Committee)",
    categories: ['X-quang', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu'],
    categorySlugs: ['x-quang', 'tong-hop', 'esr', 'giao-trinh-chau-au'],
    modality: "XQ",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-x-quang-quy-uoc/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-x-quang-quy-uoc/ESR_Xray.pdf",
    excerpt: "Giáo trình chuẩn mực từ Hội Điện quang Châu Âu (ESR) về vật lý và kỹ thuật X-quang quy ước: Nguyên lý phát tia X, cấu tạo bóng X-quang (Cathode/Anode), tương tác chùm tia với mô cơ thể (hiệu ứng quang điện, tán xạ Compton), cơ chế tạo ảnh, các yếu tố quyết định chất lượng hình ảnh, tỷ số tín hiệu trên nhiễu (SNR), lưới chống mờ (anti-scatter grid) và kiểm soát liều chiếu xạ ALARA.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): X-quang Quy Ước (Conventional X-Ray).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1820,
    readTime: "60 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['X-quang', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): X-quang Quy Ước (Conventional X-Ray)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Conventional X-Ray Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Pascal Monnin, Marta Sans-Merce et al. (ESR Physics & Technical Committee)<br>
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
      <a href="/posts/giao-trinh-esr-x-quang-quy-uoc/ESR_Xray.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Xray.pdf)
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

      <li><strong>ESR Core:</strong> X-rays are high-frequency electromagnetic waves produced in an X-ray tube.</li>
      <li><strong>ESR Core:</strong> Conventional X-ray imaging modalities provide projections of the attenuating properties of tissues traversed by X-rays.</li>
      <li><strong>ESR Core:</strong> The voltage and the current time product set roughly the energy and the quantity of X-rays.</li>
      <li><strong>ESR Core:</strong> There are 3 outcomes of the passage of X-rays through matter: transmission, absorption and scatter.</li>
      <li><strong>ESR Core:</strong> Rejection of X-rays scattered in the patient is done by an anti-scatter grid or an air gap between the patient and the detector.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> X-rays are high-frequency electromagnetic waves produced in an Tia X tube.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Conventional Tia X imaging modalities provide projections of the attenuating properties of tissues traversed by X-rays.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> The voltage and the current time product set roughly the energy and the quantity of X-rays.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> There are 3 outcomes of the passage of X-rays through matter: transmission, absorption and scatter.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Rejection of X-rays scattered in the patient is done by an anti-scatter grid or an air gap between the patient and the detector.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Principles of X-Ray</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Production of X-Rays</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• X-Ray Beam</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Radiological Image</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Formation</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Dosimetric Quantities</span>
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
      <p>Conventional Chapter Outline Principles of X-Ray Imaging Radiological Image Formation Scattered Radiation Rejection Signal-to-Noise Ratio Production of X-Rays Anti-Scatter Grid Air Gap Take-Home Messages Focus Size Voltage Current-Time Product Filtration Magnification Geometrical Unsharpness Digital X-Ray Detectors Automatic Exposure Control (AEC) Test Your Knowledge Interaction of X-Rays with Matter Dosimetric Quantities Photoelectric Effect Compton Scattering Rayleigh Scattering Exposure Index (EI) Attenuation of X-Rays Air Kerma in the X-Ray Beam Entrance Skin Dose (ESD) Linear Attenuation Coefficient Half Value Layer (HVL) Dose Area Product (DAP) Diagnostic Reference Levels (DRL)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Chapter Outline Principles of Tia X Imaging Radiological Image Formation Scattered Radiation Rejection Signal-to-Noise Ratio Production of X-Rays Anti-Scatter Grid Air Gap Take-Home Messages Focus Size Voltage Current-Time Product Filtration Magnification Geometrical Unsharpness Digital Tia X Detectors Automatic Exposure Control (AEC) Test Your Knowledge Interaction of X-Rays with Matter Dosimetric Quantities Photoelectric Effect Compton Scattering Rayleigh Scattering Exposure Index (EI) suy giảm chùm tia / tỷ trọng of X-Rays Air Kerma in the Tia X Beam Entrance Skin Dose (ESD) Linear suy giảm chùm tia / tỷ trọng Coefficient Half Value Layer (HVL) Dose Area Product (DAP) Diagnostic Reference Levels (DRL)</p>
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
      <p>Conventional Principles of X-Ray Imaging X-ray imaging is a major diagnostic technique based on the interactions of X-rays in a body to produce images of organs and tissues. Three main X-ray imaging modalities are used: projection radiography computed tomography (CT) As shown in Fig. 1, these three imag- ing techniques are based on the: production of X-rays in an X-ray tube transmission of an X-ray beam through a patient detection of the transmitted X-rays on a detector image processing Figure 1 Principle of X-ray imaging.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Principles of Tia X Imaging Tia X imaging is a major diagnostic technique based on the interactions of X-rays in a body to produce images of organs and tissues. Three main Tia X imaging modalities are used: projection radiography Cắt lớp vi tính (CT) (CT) As shown in Fig. 1, these three imag- ing techniques are based on the: production of X-rays in an Tia X tube transmission of an Tia X beam through a patient detection of the transmitted X-rays on a detector image processing Figure 1 Principle of Tia X imaging.</p>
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
      <p>Conventional X-ray imaging modalities provide two-dimensional projections or slices of the atten- uating properties of the tissues traversed by X-rays. Radiography gives a single static projection acquired on an X-ray flash (Fig. 2B). Computed tomography (CT) acquires single pro- jections at many angles over 360° around the patient to reconstruct slices of the anatomy (Fig. 2C) and volume rendering (Fig. 2D). Fluoroscopy produces temporal series of projections at an adjustable image rate (0.5-30 images per second) and gives access to dynamic imaging. This chapter explains the principle of projection X-ray imaging, also called “conventional X-ray imaging”. Difference between an X-ray projection (B) and a CT slice (C) of an imaged object (A). D illustrates a 3 dimensional reconstruction from the CT slices. Figure courtesy Davide Cabral, Department of Radiology, Geneva University Hospitals.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Tia X imaging modalities provide two-dimensional projections or slices of the atten- uating properties of the tissues traversed by X-rays. Radiography gives a single static projection acquired on an Tia X flash (Fig. 2B). Cắt lớp vi tính (CT) (CT) acquires single pro- jections at many angles over 360° around the patient to reconstruct slices of the anatomy (Fig. 2C) and volume rendering (Fig. 2D). Fluoroscopy produces temporal series of projections at an adjustable image rate (0.5-30 images per second) and gives access to dynamic imaging. This chapter explains the principle of projection Tia X imaging, also called “conventional Tia X imaging”. Difference between an Tia X projection (B) and a CT slice (C) of an imaged object (A). D illustrates a 3 dimensional reconstruction from the CT slices. Figure courtesy Davide Cabral, Department of Radiology, Geneva University Hospitals.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Conventional The X-Ray Tube X-rays are high-frequency electromagnetic waves produced in an X-ray tube when highly energetic electrons interact with matter. Major tube components are (Fig. 3) : 1. Cathode: Negative electrode comprised of an electron emit- ter and a focusing cup. 2. Anode: Metal target electrode at a positive potential difference relative to the cathode. 4. Glass or metal envelope. 5. Tube housing comprising a lead shielding.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional The Tia X Tube X-rays are high-frequency electromagnetic waves produced in an Tia X tube when highly energetic electrons interact with matter. Major tube components are (Fig. 3) : 1. Cathode: Negative electrode comprised of an electron emit- ter and a focusing cup. 2. Anode: Metal target electrode at a positive potential difference relative to the cathode. 4. Glass or metal envelope. 5. Tube housing comprising a lead shielding.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Conventional Cathode (Fig. 4) : The cathode usually contains tungsten filaments electrically connected to the X-ray generator. The anode is a metal target electrode maintained at a positive potential difference relative to the cathode. Most X-ray tubes are referred to as dual-fo- cus tubes because they have two filaments: a large filament and a small filament. Tungsten is the most widely used anode mate- rial because of its high melting point (3,000° C) and high atomic number (Z = 74) which pro- vides high X-ray production. The small or the large filament can be manually or automatically selected, depending on the voltage (kV) and time-current product (mAs). The anode area impacted by the ­electrons is the focal spot. The filament is heated by an elec- trical resistance. Dental x-ray units, mobile x-ray machines and mobile fluoroscopy systems use fixed-anodes. A static electron cloud is formed around the filament. Rotating anodes allow higher x-ray output by spreading the heat over a larger surface. When voltage is applied, electrons from the fila- ment are accelerated toward the anode. The actual focal spot size is the area on the anode struck by electrons, determined by the size of the filament selected in the cathode. The electrons flux corresponds to the X-ray tube current. The effective focal spot size is the projection of the actual focal spot size on the image plane, determined by the anode angle.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Cathode (Fig. 4) : The cathode usually contains tungsten filaments electrically connected to the Tia X generator. The anode is a metal target electrode maintained at a positive potential difference relative to the cathode. Most Tia X tubes are referred to as dual-fo- cus tubes because they have two filaments: a large filament and a small filament. Tungsten is the most widely used anode mate- rial because of its high melting point (3,000° C) and high atomic number (Z = 74) which pro- vides high Tia X production. The small or the large filament can be manually or automatically selected, depending on the voltage (kV) and time-current product (mAs). The anode area impacted by the ­electrons is the focal spot. The filament is heated by an elec- trical resistance. Dental Tia X units, mobile Tia X machines and mobile fluoroscopy systems use fixed-anodes. A static electron cloud is formed around the filament. Rotating anodes allow higher Tia X output by spreading the heat over a larger surface. When voltage is applied, electrons from the fila- ment are accelerated toward the anode. The actual focal spot size is the area on the anode struck by electrons, determined by the size of the filament selected in the cathode. The electrons flux corresponds to the Tia X tube current. The effective focal spot size is the projection of the actual focal spot size on the image plane, determined by the anode angle.</p>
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
      <p>Schematic drawing of the original Coolidge side window X-ray tube, where electrons are produced by heating a tungsten filament by electric current. C: filamentcathode (-); A: anode (+); Win and Wout: water inlet and outlet of the cooling device. Uh: voltage potential for heating the cathode; Ua: voltage potential between anode and cathode. The electrons produced by the cathode are accelerated in the vacuum tube towards the anode. X: X-rays produced by the anode. Image reproduced from: https:commons. wikimedia.orgwikiFile:WaterCooledXrayTube.svg</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Schematic drawing of the original Coolidge side window Tia X tube, where electrons are produced by heating a tungsten filament by electric current. C: filamentcathode (-); A: anode (+); Win and Wout: water inlet and outlet of the cooling device. Uh: voltage potential for heating the cathode; Ua: voltage potential between anode and cathode. The electrons produced by the cathode are accelerated in the vacuum tube towards the anode. X: X-rays produced by the anode. Image reproduced from: https:commons. wikimedia.orgwikiFile:WaterCooledXrayTube.svg</p>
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
      <p>Conventional X-Ray Spectra X-rays are produced through two processes: braking and characteris- tic radiations. Characteristic X-rays have well-defined energies determined by the differ- ence between the atomic energy levels of the atoms of the anode. A filtration in aluminum placed at the tube output cuts off low-energy X-rays which would increase the patient dose but would never reach the patient exit nor the detector. Braking X-rays are emitted from the anode in a con- tinuous range of energies, the maximum energy being determined by the tube voltage (Fig. 5). Electrons can eject other elec- trons from the inner shells of the atoms in the anode. These vacancies are filled when electrons descend from higher energy levels and emit charac- teristic X-rays (Fig. 4). Typical X-ray spectrum.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Tia X Spectra X-rays are produced through two processes: braking and characteris- tic radiations. Characteristic X-rays have well-defined energies determined by the differ- ence between the atomic energy levels of the atoms of the anode. A filtration in aluminum placed at the tube output cuts off low-energy X-rays which would increase the patient dose but would never reach the patient exit nor the detector. Braking X-rays are emitted from the anode in a con- tinuous range of energies, the maximum energy being determined by the tube voltage (Fig. 5). Electrons can eject other elec- trons from the inner shells of the atoms in the anode. These vacancies are filled when electrons descend from higher energy levels and emit charac- teristic X-rays (Fig. 4). Typical Tia X spectrum.</p>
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
      <p>Conventional Parameter Setting A small focus size (small cathode filament) helps reducing geometric blur (penum- bra) when magnification is employed. Source focal spot Source focal spot A large focus size helps reducing motion blurring when high exposure rate (high mA) is needed for shortest exposure times. X-ray tube high voltage is applied between the cathode and the anode. The mean energy of the X-ray spectrum and the quantity of X-rays produced increases with the tube voltage. The tube high voltage is set between: 40 and 150 kV in standard radi- ography and fluoroscopy. 23 and 40 kV in mammography.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Parameter Setting A small focus size (small cathode filament) helps reducing geometric blur (penum- bra) when magnification is employed. Source focal spot Source focal spot A large focus size helps reducing motion blurring when high exposure rate (high mA) is needed for shortest exposure times. Tia X tube high voltage is applied between the cathode and the anode. The mean energy of the Tia X spectrum and the quantity of X-rays produced increases with the tube voltage. The tube high voltage is set between: 40 and 150 kV in standard radi- ography and fluoroscopy. 23 and 40 kV in mammography.</p>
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
      <p>Conventional Current time product The electrical current in the X-ray tube is the charge of electrons per unit time (mA). The current time product represents the electri- cal charge going from the cathode to the anode during the exposure time (mAs). X-ray tube filtration absorbs the low-energy X-rays as they only produce an irradiation to the patient and do not reach the detector. Inherent filtration results from the compo- sition of the tube and housing. Additional filtration consists of aluminium or copper plates of different thicknesses placed between the window and the collimator which can be inserted or removed depend- ing on the imaging protocol. The total filtration is expressed in equivalent millimeters of aluminium and must be at least 2.5 mm of aluminium. Total filtration is the sum of all filtrations.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Current time product The electrical current in the Tia X tube is the charge of electrons per unit time (mA). The current time product đại diện cho / biểu hiện the electri- cal charge going from the cathode to the anode during the exposure time (mAs). Tia X tube filtration absorbs the low-energy X-rays as they only produce an irradiation to the patient and do not reach the detector. Inherent filtration results from the compo- sition of the tube and housing. Additional filtration consists of aluminium or copper plates of different thicknesses placed between the window and the collimator which can be inserted or removed depend- ing on the imaging protocol. The total filtration is expressed in equivalent millimeters of aluminium and must be at least 2.5 mm of aluminium. Total filtration is the sum of all filtrations.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Conventional Interaction of X-Rays with Matter There are 3 outcomes of the passage of X-rays through matter (Fig. 7): The absorption of X-rays is caused by the photoelectric effect. T: Transmission (no interaction) The photoelectric effect produces the contrast in the radiological image. It constitutes the basis of X-ray imaging. There are two mechanisms for producing scattered radiation: Incoherent scatter- ing: Compton effect Coherent scattering: Rayleigh effect Scattered radiation does not produce contrast in the radiological image. It is an “unwanted effect”. Interactions of X-rays with matter.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional Interaction of X-Rays with Matter There are 3 outcomes of the passage of X-rays through matter (Fig. 7): The absorption of X-rays is caused by the photoelectric effect. T: Transmission (no interaction) The photoelectric effect produces the contrast in the radiological image. It constitutes the basis of Tia X imaging. There are two mechanisms for producing scattered radiation: Incoherent scatter- ing: Compton effect Coherent scattering: Rayleigh effect Scattered radiation does not produce contrast in the radiological image. It is an “unwanted effect”. Interactions of X-rays with matter.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Conventional In the photoelectric effect (absorption) (Fig. 8) An X-ray hits an electron, which is ejected from the atom (photoelectron). The X-ray stops and the atom is ionised, with an inner-shell electron vacancy. The electron vacancy is filled with an electron resulting from a cas- cade from outer to inner shells. The difference in binding energy is released as either characteristic X-rays or Auger electrons. Photoelectric interaction Case courtesy of Frank Gaillard, https:radiopaedia.orgarticlesphotoelectric-effect The probability of a photoelectric effect : Decreases with the beam energy, which explains why image contrast decreases with X-ray energy E. &gt;•&lt; Increases in materials of high atomic number Z. If the photon energies are doubled, the probability of photoelectric interaction is decreased eightfold: (½)3 = 18. Is approximately proportional to Z3E3.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional In the photoelectric effect (absorption) (Fig. 8) An Tia X hits an electron, which is ejected from the atom (photoelectron). The Tia X stops and the atom is ionised, with an inner-shell electron vacancy. The electron vacancy is filled with an electron resulting from a cas- cade from outer to inner shells. The difference in binding energy is released as either characteristic X-rays or Auger electrons. Photoelectric interaction Case courtesy of Frank Gaillard, https:radiopaedia.orgarticlesphotoelectric-effect The probability of a photoelectric effect : Decreases with the beam energy, which explains why image contrast decreases with Tia X energy E. &gt;•&lt; Increases in materials of high atomic number Z. If the photon energies are doubled, the probability of photoelectric interaction is decreased eightfold: (½)3 = 18. Is approximately proportional to Z3E3.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 20)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Conventional In Compton scattering (inelastic scattering) (Fig. 9) An X-ray hits an electron which is ejected from the atom (atom ionized). A scattered X-ray is emitted at a different angle with respect to the incident photon. The scattered X-ray has a reduced energy due to the transfer of energy to the electron. The scattered X-ray may undergo subsequent interactions such as Compton or Rayleigh scattering, or photoelectric absorption. Compton scattering is the main inter- action of X-rays with soft tissues in the diagnostic energy range. Compton interaction Case courtesy of Frank Gaillard, https:radiopaedia.orgarticlescompton-effect Scattered X-rays degrade image contrast and signal-to-noise ratio.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Conventional In Compton scattering (inelastic scattering) (Fig. 9) An Tia X hits an electron which is ejected from the atom (atom ionized). A scattered Tia X is emitted at a different angle with respect to the incident photon. The scattered Tia X has a reduced energy due to the transfer of energy to the electron. The scattered Tia X may undergo subsequent interactions such as Compton or Rayleigh scattering, or photoelectric absorption. Compton scattering is the main inter- action of X-rays with soft tissues in the diagnostic energy range. Compton interaction Case courtesy of Frank Gaillard, https:radiopaedia.orgarticlescompton-effect Scattered X-rays degrade image contrast and signal-to-noise ratio.</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which is true about the probability of photoelectric effect? □It increases with the electronic density of the material. □It increases with the material density. □It increases with the tube voltage. □It increases with the X-ray energy.</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which is true about the probability of photoelectric effect? □It increases with the electronic density of the material. □It increases with the material density. □It increases with the tube voltage. □It increases with the Tia X energy.
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which is true about the probability of photoelectric effect? █It increases with the electronic density of the material. □It increases with the material density. □It increases with the tube voltage. □It increases with the X-ray energy.</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which is true about the probability of photoelectric effect? █It increases with the electronic density of the material. □It increases with the material density. □It increases with the tube voltage. □It increases with the Tia X energy.
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge What could be done to reduce the geometric blur of an X-ray? □Choose a higher AEC setting. □Decrease the exposure time. □Increase the tube-to-detector distance. □Use an anti-scatter grid.</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge What could be done to reduce the geometric blur of an Tia X? □Choose a higher AEC setting. □Decrease the exposure time. □Increase the tube-to-detector distance. □Use an anti-scatter grid.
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
    id: "post-giao-trinh-esr-cat-lop-vi-tinh-ct",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Cắt Lớp Vi Tính Toàn Diện (Computed Tomography)",
    slug: "giao-trinh-esr-cat-lop-vi-tinh-ct",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Haidara Almansour, Jan Brendel, Daniel Wessling et al. (ESR Education Committee)",
    categories: ['CT Scanner', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu'],
    categorySlugs: ['ct-scanner', 'tong-hop', 'esr', 'giao-trinh-chau-au'],
    modality: "CT",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-cat-lop-vi-tinh-ct/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-cat-lop-vi-tinh-ct/ESR_CT.pdf",
    excerpt: "Chuyên đề đào tạo toàn diện của ESR về Cắt lớp vi tính (CT Scanner): Cấu trúc máy CT đa dãy đầu thu (MDCT), nguyên lý thu nhận dữ liệu xoắn ốc (Helical/Spiral), thang đo Hounsfield (HU), cửa sổ hiển thị, các thuật toán tái tạo lặp (Iterative Reconstruction), CT năng lượng kép (Dual-Energy CT), kỹ thuật tiêm thuốc cản quang và tối ưu hóa liều tia (CTDIvol, DLP).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Cắt Lớp Vi Tính Toàn Diện (Computed Tomography).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2450,
    readTime: "75 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['CT Scanner', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Cắt Lớp Vi Tính Toàn Diện (Computed Tomography)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Computed Tomography (CT)
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Haidara Almansour, Jan Brendel, Daniel Wessling et al. (ESR Education Committee)<br>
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
      <a href="/posts/giao-trinh-esr-cat-lop-vi-tinh-ct/ESR_CT.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_CT.pdf)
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

      <li><strong>ESR Core:</strong> Cross sectional anatomy of the abdomen. Annotations of the greater blood vessels (A) and abdominal organs (B) in an axial reformatted CT image of the upper abdomen, acquired in the portal-venous phase.</li>
      <li><strong>ESR Core:</strong> 1= liver, 2= Inferior vena cava, 3A= Right adrenal gland, 3B= Left adrenal gland, 4=portal vein, 5= Pancreas, 6= Stomach, 7= Spleen, 8= Right hepatic vein, 9= Middle hepatic vein, 10= left hepatic vein, 11= Vertebral canal with spinal cord, 12= Lumbar vertebrae, 13= Abdominal aorta, 14= Coeliac trunk.</li>
      <li><strong>ESR Core:</strong> Cross sectional anatomy of the abdomen. Axial view of the abdominal organs at the level of the kidneys.</li>
      <li><strong>ESR Core:</strong> 1= Liver, 2= Inferior vena cava, 3A= Right kidney, 3B= Left kidney, 4=Duodenum, 5= Jejunum, 6= Superior mesenteric vein, 7= Abdominal aorta, 8= Superior mesenteric artery, 9A= Right renal vein, 9B= Left renal vein, 10A= Right renal pelvis, 10B= Left renal pelvis, 11= Psoas muscle, 12= Transverse colon, 13= Erector spinae, 14= Quadratus lumborum muscle, 15= Thoracolumbar fascia.</li>
      <li><strong>ESR Core:</strong> A B CT Anatomy of the Abdomen and Pelvis</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Cross sectional anatomy of the abdomen. Annotations of the greater blood vessels (A) and abdominal organs (B) in an axial reformatted CT image of the upper abdomen, acquired in the portal-venous phase.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> 1= Gan, 2= Inferior vena cava, 3A= Right adrenal gland, 3B= Left adrenal gland, 4=portal vein, 5= Tụy, 6= Stomach, 7= Lách, 8= Right hepatic vein, 9= Middle hepatic vein, 10= left hepatic vein, 11= Vertebral canal with spinal cord, 12= Lumbar vertebrae, 13= Abdominal aorta, 14= Coeliac trunk.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Cross sectional anatomy of the abdomen. Axial view of the abdominal organs at the level of the kidneys.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> 1= Gan, 2= Inferior vena cava, 3A= Right kidney, 3B= Left kidney, 4=Duodenum, 5= Jejunum, 6= Superior mesenteric vein, 7= Abdominal aorta, 8= Superior mesenteric artery, 9A= Right renal vein, 9B= Left renal vein, 10A= Right renal pelvis, 10B= Left renal pelvis, 11= Psoas muscle, 12= Transverse colon, 13= Erector spinae, 14= Quadratus lumborum muscle, 15= Thoracolumbar fascia.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> A B CT Anatomy of the Abdomen and Pelvis</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Computed</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Tomography</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• The CT Scanner</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• CT Image Acquisition</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Hounsfield Units</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Image Reconstruction</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Image Resolution</span>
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
      <p>Spatial Resolution Contrast Resolution CT Scanner Components CT Generations Dual-Energy CT Photon Counting CT Beam Hardening and Streaking Artefacts Truncation and Cone Bean Artefacts Patient-related Artefacts Partial Volume Effect Axial vs Helical Scanning Pitch CT Dose Indices Dose Modulation Cross-Sectional Anatomy Image Reconstruction and Windowing Anatomy of the Neck Anatomy of the Thorax Anatomy of the Abdomen and Pelvis Image Reconstruction Techniques The Kernel Slice Thickness Windowing Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Spatial Resolution Contrast Resolution CT Scanner Components CT Generations Dual-Energy CT Photon Counting CT Beam Hardening and Streaking Artefacts Truncation and Cone Bean Artefacts Patient-related Artefacts Partial Volume Effect Axial vs Helical Scanning Pitch CT Dose Indices Dose Modulation Cross-Sectional Anatomy Image Reconstruction and Windowing Anatomy of the Neck Anatomy of the Thorax Anatomy of the Abdomen and Pelvis Image Reconstruction Techniques The Kernel Slice Thickness Windowing Test Your Knowledge</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; The CT Scanner CT scanners include the ­following main components: During a CT examination, the patient lies on a bed that moves through the gantry while the X-ray tube rotates around the patient (see Fig. 1). A gantry with detectors which are sensitive to X-rays. The X-ray detectors are located directly opposite the X-ray source. Depending on the indication, oral or intrave- nous or contrast media can be administered (see chapter on Contrast Media). Images are generated using the same principle as in conventional radiography (see chapter on Con- ventional Radiography), however, the X-ray source rotates around the gantry (unlike conventional X-ray radiography, which uses a fixed X-ray tube).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; The CT Scanner CT scanners include the ­following main components: During a CT examination, the patient lies on a bed that moves through the gantry while the Tia X tube rotates around the patient (see Fig. 1). A gantry with detectors which are sensitive to X-rays. The Tia X detectors are located directly opposite the Tia X source. Depending on the indication, oral or intrave- nous or contrast media can be administered (see chapter on Contrast Media). Images are generated using the same principle as in conventional radiography (see chapter on Con- ventional Radiography), however, the Tia X source rotates around the gantry (unlike conventional Tia X radiography, which uses a fixed Tia X tube).</p>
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
      <p>Removes low energy X-rays (unnecessary photons), which optimises beam spectrum and enables scanning with a lower dose. Restricts scatter radiation and mini- mizes patient dose. Enabling rota- tion of the scaner components. A scintillator con- verts X-rays into photons. Components of the CT scanner Image adapted with permission from (https:www.radiologycafe.comfrcr- physics-notesct-imagingct-equip- ment, last accessed 31.01.2023) A photodiode converts photons into an electric signal.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Removes low energy X-rays (unnecessary photons), which optimises beam spectrum and enables scanning with a lower dose. Restricts scatter radiation and mini- mizes patient dose. Enabling rota- tion of the scaner components. A scintillator con- verts X-rays into photons. Components of the CT scanner Image adapted with permission from (https:www.radiologycafe.comfrcr- physics-notesct-imagingct-equip- ment, last accessed 31.01.2023) A photodiode converts photons into an electric signal.</p>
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
      <p>CT Scanner Generations 1st generation 2nd generation 3rd generation 4th generation Multiple pencil beams Single detector Multiple detectors Multiple detector array Stationary detector ring 3rd generation scanner Differences between the various CT scanner generations Image adapted with permission from (https:www.radiologycafe.comfrcr- physics-notesct-imagingct-equip- ment, last accessed 31.01.2023 Mostly used CT scanner nowadays. The X-ray tube and the detector rotate around the patient. The detector row covers the full width of the fan beam.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>CT Scanner Generations 1st generation 2nd generation 3rd generation 4th generation Multiple pencil beams Single detector Multiple detectors Multiple detector array Stationary detector ring 3rd generation scanner Differences between the various CT scanner generations Image adapted with permission from (https:www.radiologycafe.comfrcr- physics-notesct-imagingct-equip- ment, last accessed 31.01.2023 Mostly used CT scanner nowadays. The Tia X tube and the detector rotate around the patient. The detector row covers the full width of the fan beam.</p>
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
      <p>Dual Energy CT (DECT) Dual Energy CT (DECT) Principle: Acquiring images at two different energy spectra. Benefit: Enabling sep- aration of materials with different atomic numbers but similar attenuation. Construction: 3 dif- ferent types of DECT scanners (A-C). Rapid Energy Switching X-ray tube rapidly switches between low and high energy beam. Dual-Source Technique Two orthogonally placed tube-detector sys- tems operating independently. ‘Sandwich’ detector (inner and outer layer) differentiating between higher and lower energy levels. Schematic representation of the Dual-Energy technique. Open-access article distributed under the terms and conditions of the Creative Commons Attribution. Odedra D et al. (2022) Dual Energy CT Physics—A Primer for the Emergency Radiologist. Front. Radiol. 2:820430.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Dual Energy CT (DECT) Dual Energy CT (DECT) Principle: Acquiring images at two different energy spectra. Benefit: Enabling sep- aration of materials with different atomic numbers but similar suy giảm chùm tia / tỷ trọng. Construction: 3 dif- ferent types of DECT scanners (A-C). Rapid Energy Switching Tia X tube rapidly switches between low and high energy beam. Dual-Source Technique Two orthogonally placed tube-detector sys- tems operating independently. ‘Sandwich’ detector (inner and outer layer) differentiating between higher and lower energy levels. Schematic representation of the Dual-Energy technique. Open-access article distributed under the terms and conditions of the Creative Commons Attribution. Odedra D et al. (2022) Dual Energy CT Physics—A Primer for the Emergency Radiologist. Front. Radiol. 2:820430.</p>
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
      <p>Indirect Conversion Principle: No indirect conversion via scintillator like conventional energy integrating detectors (upper image), but direct con- version of X-rays into charged particles (bottom image). Photon counting: Incoming photons are counted individually and divided into different photon bins based on their energy level. + High contrast to noise ratio + High spatial resolution + Potential to reduce radiation dose and metallic artefacts Photon-Counting detector technology. Open-access article distributed under the terms and conditions of the Creative Commons Attribution Si-Mohamed, S.A et al. (2021) Spectral Photon-Counting CT Technology in Chest Imaging. J. Clin. Med. 2021, 10, 5757. + Acquisition of multi-energy images from a single X-ray energy source</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Indirect Conversion Principle: No indirect conversion via scintillator like conventional energy integrating detectors (upper image), but direct con- version of X-rays into charged particles (bottom image). Photon counting: Incoming photons are counted individually and divided into different photon bins based on their energy level. + High contrast to noise ratio + High spatial resolution + Potential to reduce radiation dose and metallic artefacts Photon-Counting detector technology. Open-access article distributed under the terms and conditions of the Creative Commons Attribution Si-Mohamed, S.A et al. (2021) Spectral Photon-Counting CT Technology in Lồng ngực Imaging. J. Clin. Med. 2021, 10, 5757. + Acquisition of multi-energy images from a single Tia X energy source</p>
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
      <p>Computed Tomography CT Image Acquisition – Axial vs. Helical Scanning 1. Stop and scan 2. table moves Continuous scanning during table movement Helical (&quot;Spiral&quot;) Scanning 1. Acquisition of a single slice Continuous scanning with ­simultaneous table movement. 2. Table moves to the next position 3. Acquisition of another single slice + Avoiding of respiratory misregistration (whole scan during one breath) Differences between axial vs. helical scanning + Scanning of multiple phases with one contrast administration Image adapted with permission from (https:www.radiologycafe. comfrcr-physics-notesct-imagingacquiring-an-image-part-1), last accessed 31.01.2023 + Overlapping sections allow for a better CT image reconstruction</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Cắt lớp vi tính (CT) CT Image Acquisition – Axial vs. Helical Scanning 1. Stop and scan 2. table moves Continuous scanning during table movement Helical (&quot;Spiral&quot;) Scanning 1. Acquisition of a single slice Continuous scanning with ­simultaneous table movement. 2. Table moves to the next position 3. Acquisition of another single slice + Avoiding of respiratory misregistration (whole scan during one breath) Differences between axial vs. helical scanning + Scanning of multiple phases with one contrast administration Image adapted with permission from (https:www.radiologycafe. comfrcr-physics-notesct-imagingacquiring-an-image-part-1), last accessed 31.01.2023 + Overlapping sections allow for a better CT image reconstruction</p>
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
      <p>Computed Tomography CT Image Acquisition – Pitch Pitch = 2 Pitch = 1 Pitch = 0,5 Slice thickness 10 cm Slice thickness 10 cm Slice thickness 10 cm Table movement during one rotation 20 cm Table movement during one rotation 5 cm Table movement during one rotation 10 cm The pitch is defined as table distance travelled in one 360° gantry rotation divided by beam collimation (beam collimation = slice thickness). Differences between different pitch factors. A pitch greater than 1 can be used to scan faster and to lower radiation dose on the expense of lower image quality. Image adapted with permission from (https:www. radiologycafe.comfrcr-physics-notesct-imagingacquiring-an-image-part-1), last accessed 31.01.2023</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Cắt lớp vi tính (CT) CT Image Acquisition – Pitch Pitch = 2 Pitch = 1 Pitch = 0,5 Slice thickness 10 cm Slice thickness 10 cm Slice thickness 10 cm Table movement during one rotation 20 cm Table movement during one rotation 5 cm Table movement during one rotation 10 cm The pitch được định nghĩa là table distance travelled in one 360° gantry rotation divided by beam collimation (beam collimation = slice thickness). Differences between different pitch factors. A pitch greater than 1 can be used to scan faster and to lower radiation dose on the expense of lower image quality. Image adapted with permission from (https:www. radiologycafe.comfrcr-physics-notesct-imagingacquiring-an-image-part-1), last accessed 31.01.2023</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Computed Tomography Hounsfield Units or CT Numbers (Named after Godfrey Hounsfield, a biomedical engineer who invented CT, Nobel Prize laureate in 1979). &gt; Serves to quantify radiodensity by defining the radiodensity of water as 0 Hounsfield units (HU), and the radiodensity of air as -1000 HU. All other biological tissues have radiodensities expressed relatively to these values.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Cắt lớp vi tính (CT) đơn vị Hounsfield (HU) Units or CT Numbers (Named after Godfrey đơn vị Hounsfield (HU), a biomedical engineer who invented CT, Nobel Prize laureate in 1979). &gt; Serves to quantify radiodensity by defining the radiodensity of water as 0 đơn vị Hounsfield (HU) units (HU), and the radiodensity of air as -1000 HU. All other biological tissues have radiodensities expressed relatively to these values.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Computed Tomography Image Reconstruction Techniques Image reconstruction is a mathematical process to create an image from acquired raw data. Filtered back projection (FBP) Iterative reconstruction (IR) FBP constitutes the standard reconstruc- tion technique since the beginning of com- mercial computed tomography. However, it could be considered outdated because of the necessity to reduce radiation dose and to imporve spatial and temporal reso- lution. At lower image dose, conventional FBP is associated with a high image noise. Technological advancement led to the develop- ment of IR, which reduces image noise without compromising image resolution while keeping radiation dose as low as reasonably attainable. Most scanners use iterative reconstruc- tion techniques for image reconstruction.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Cắt lớp vi tính (CT) Image Reconstruction Techniques Image reconstruction is a mathematical process to create an image from acquired raw data. Filtered back projection (FBP) Iterative reconstruction (IR) FBP constitutes the standard reconstruc- tion technique since the beginning of com- mercial Cắt lớp vi tính (CT). However, it could be considered outdated because of the necessity to reduce radiation dose and to imporve spatial and temporal reso- lution. At lower image dose, conventional FBP is liên quan chặt chẽ với a high image noise. Technological advancement led to the develop- ment of IR, which reduces image noise without compromising image resolution while keeping radiation dose as low as reasonably attainable. Most scanners use iterative reconstruc- tion techniques for image reconstruction.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 20)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Computed Tomography Image Reconstruction for CT – the Kernel A Standard kernel B Bone kernel Two important ­reconstruction parameters: Kernel a sharper kernel generates a higher spatial resolution, but increases the noise. Slice thicknes scontrols the spatial resolution in longitudinal direction. Smooth appearance of soft tissue. Illustration of sagittal reformatted images in the same patient using (A) standard kernel and (B) bone Kernel. Producing a sharper image with higher spatial resolution.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Cắt lớp vi tính (CT) Image Reconstruction for CT – the Kernel A Standard kernel B Bone kernel Two important ­reconstruction parameters: Kernel a sharper kernel generates a higher spatial resolution, but increases the noise. Slice thicknes scontrols the spatial resolution in longitudinal direction. Smooth appearance of soft tissue. Illustration of sagittal reformatted images in the same patient using (A) standard kernel and (B) bone Kernel. Producing a sharper image with higher spatial resolution.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 21)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Computed Tomography Image Reconstruction for CT – Slice Thickness Illustration of how different CT slice thick- nesses are chosen based on the anat- omy being evaluated and the specific diagnostic task. Thinner slices are useful to assess the lung parenchyma. Used in a general approach. Thicker slices are useful to identify lung nodules or for angiographic studies.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Cắt lớp vi tính (CT) Image Reconstruction for CT – Slice Thickness Illustration of how different CT slice thick- nesses are chosen based on the anat- omy being evaluated and the specific diagnostic task. Thinner slices are useful to assess the lung parenchyma. Used in a general approach. Thicker slices are useful to identify lung nodules or for angiographic studies.</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following statements is true regarding Dual Energy CT (DECT) scanners ? □Acquire images at two high kV energy spectra □Can enable the separation of materials with similar attenuation □Convert X-rays directly into charged particles in contrast to the photon counting CT □Always have only one tube that rapidly switches between a low and a high energy beam</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following statements is true regarding Dual Energy CT (DECT) scanners ? □Acquire images at two high kV energy spectra □Can enable the separation of materials with similar suy giảm chùm tia / tỷ trọng □Convert X-rays directly into charged particles in contrast to the photon counting CT □Always have only one tube that rapidly switches between a low and a high energy beam
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following statements is true regarding Dual Energy CT (DECT) scanners ? □Acquire images at two high kV energy spectra █Can enable the separation of materials with similar attenuation □Convert X-rays directly into charged particles in contrast to the photon counting CT □Always have only one tube that rapidly switches between a low and a high energy beam</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following statements is true regarding Dual Energy CT (DECT) scanners ? □Acquire images at two high kV energy spectra █Can enable the separation of materials with similar suy giảm chùm tia / tỷ trọng □Convert X-rays directly into charged particles in contrast to the photon counting CT □Always have only one tube that rapidly switches between a low and a high energy beam
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following statements is true ? □The radiodensity of water is defined as 0 Hounsfield units (HU), the radiodensity of air is defined as -1000 HU □Spiral scanning means continuous scanning with intermittent – stop and go – table movement □A pitch &gt;1 can be used to scan faster but usually comes with a higher radiation dose □The lung window has a window width of approx. -160 to 240 HU and a window level of 0 HU</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following statements is true ? □The radiodensity of water được định nghĩa là 0 đơn vị Hounsfield (HU) units (HU), the radiodensity of air được định nghĩa là -1000 HU □Spiral scanning means continuous scanning with intermittent – stop and go – table movement □A pitch &gt;1 can be used to scan faster but usually comes with a higher radiation dose □The lung window has a window width of approx. -160 to 240 HU and a window level of 0 HU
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
    id: "post-giao-trinh-esr-cong-huong-tu-mri",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Cộng Hưởng Từ (Magnetic Resonance Imaging)",
    slug: "giao-trinh-esr-cong-huong-tu-mri",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Bénédicte MA Delattre, Andrea Laghi, András Kincses, Minerva Becker et al. (ESR)",
    categories: ['MRI', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu'],
    categorySlugs: ['mri', 'tong-hop', 'esr', 'giao-trinh-chau-au'],
    modality: "MRI",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-cong-huong-tu-mri/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-cong-huong-tu-mri/ESR_MR Imaging.pdf",
    excerpt: "Mô-đun đào tạo chuyên sâu về Cộng hưởng từ (MRI) từ ESR: Từ nguyên lý spin hạt nhân, từ trường tĩnh B0, xung RF, cơ chế hồi phục dọc T1 và ngang T2; phân tích chuỗi xung Spin Echo, Gradient Echo, Inversion Recovery (STIR, FLAIR); kỹ thuật khuếch tán DWI và bản đồ ADC; chất đối quang từ Gadolinium và an toàn từ trường MRI.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Cộng Hưởng Từ (Magnetic Resonance Imaging).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2980,
    readTime: "90 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['MRI', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Cộng Hưởng Từ (Magnetic Resonance Imaging)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Magnetic Resonance Imaging (MRI)
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Bénédicte MA Delattre, Andrea Laghi, András Kincses, Minerva Becker et al. (ESR)<br>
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
      <a href="/posts/giao-trinh-esr-cong-huong-tu-mri/ESR_MR Imaging.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_MR Imaging.pdf)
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

      <li><strong>ESR Core:</strong> MR Imaging Artefacts: Examples</li>
      <li><strong>ESR Core:</strong> Fold over artefact: nose (outside of the field of view) is projected in the centre of the image!</li>
      <li><strong>ESR Core:</strong> Susceptibility artefact: signal loss due to presence of metal in the mouth (braces), magnetic field perturbation extends largely outside the mouth.</li>
      <li><strong>ESR Core:</strong> Flow artefact: signal from blood flowing in arteries is propagated in the phase encoding direction.</li>
      <li><strong>ESR Core:</strong> Artefact due the technique: wrong parameters of the sequence. Artefact due to the patient: blood flow in arteries. Artefact due to the patient: presence of braces</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> MR Imaging Artefacts: Examples</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Fold over artefact: nose (outside of the field of view) is projected in the centre of the image!</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Susceptibility artefact: signal loss due to presence of metal in the mouth (braces), magnetic field perturbation extends largely outside the mouth.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Flow artefact: signal from blood flowing in arteries is propagated in the phase encoding direction.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Artefact due the technique: wrong parameters of the sequence. Artefact due to the patient: blood flow in arteries. Artefact due to the patient: presence of braces</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• MRI System</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• MRI Principle</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• The Spin</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Echo Sequence</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• The Gradient</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Other Sequences:</span>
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
      <p>The Gradient Echo Sequence Other Sequences : The MRI Jungle Inversion Recovery (IR) Diffusion Weighted Imaging (DWI) Diffusion Tensor Imaging (DTI) Time-of-Flight (ToF) Functional MRI (fMRI) Spectroscopy The Basics Safety and Access Restriction Components of the MRI System Contrast Agents in MRI Signal Production Relaxation Signal Reception Spatial Encoding – Z Direction Spatial Encoding – X and Y Directions Relationship between Signal and Image Gradients and MRI Noise Perfusion Imaging (PI) MRI Advantages and Disadvantages The Spin Echo Sequence What is an Echo? Importance of TE &amp; TR for Contrast? MRI Sequences: Why are They so Long? Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The Gradient Echo Sequence Other Sequences : The MRI Jungle Inversion Recovery (IR) Diffusion Weighted Imaging (DWI) Diffusion Tensor Imaging (DTI) Time-of-Flight (ToF) Functional MRI (fMRI) Spectroscopy The Basics Safety and Access Restriction Components of the MRI System Thuốc cản quang / Thuốc đối quang từ in MRI Signal Production Relaxation Signal Reception Spatial Encoding – Z Direction Spatial Encoding – X and Y Directions Relationship between Signal and Image Gradients and MRI Noise Perfusion Imaging (PI) MRI Advantages and Disadvantages The Spin Echo Sequence What is an Echo? Importance of TE &amp; TR for Contrast? MRI Sequences: Why are They so Long? Test Your Knowledge</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 8)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>MRI is a non-invasive sophisticated technique that uses powerful mag- netic fields to image the human body. An MRI scanner is com- posed of 3 main parts: Main magnet: to produce the main static magnetic field (B0). Order of magnitude for magnetic field strengths: Earth magnetic field at latitude 0°: 31 µT Gradient coils: to produce deliberate variations in B0. Fridge magnet : 5 mT Radiofrequency (RF) coils: which act like the antennas of the MRI sys- tem: they transmit the RF field, and they receive the resulting signal. Medical MRI : most often 1.5T and 3.0T, rarely 7.0T Junkyardscrap magnet : 1T Constant electric current in a wire generates a static magnetic field (Biot-Savart law). The magnetic field strengths is proportional to the electric current. &gt;•&lt; Contraindications or restrictions for MRI : Claustrophobia Ferromagnetic metal in the body Some pacemakers, electronic implants, … The superconductive magnet (superconductive = no resistance to electricity) produces a high intensity magnetic field called “B0”. The magnet is cooled with liquid Helium (and liquid Nitrogen). It is used to gener- ate a net magnetisation of tissue inside the bore. The bore size is 60-70 cm in diameter.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>MRI is a non-invasive sophisticated technique that uses powerful mag- netic fields to image the human body. An MRI scanner is com- posed of 3 main parts: Main magnet: to produce the main static magnetic field (B0). Order of magnitude for magnetic field strengths: Earth magnetic field at latitude 0°: 31 µT Gradient coils: to produce deliberate variations in B0. Fridge magnet : 5 mT Radiofrequency (RF) coils: which act like the antennas of the MRI sys- tem: they transmit the RF field, and they receive the resulting signal. Medical MRI : most often 1.5T and 3.0T, rarely 7.0T Junkyardscrap magnet : 1T Constant electric current in a wire generates a static magnetic field (Biot-Savart law). The magnetic field strengths is proportional to the electric current. &gt;•&lt; Contraindications or restrictions for MRI : Claustrophobia Ferromagnetic metal in the body Some pacemakers, electronic implants, … The superconductive magnet (superconductive = no resistance to electricity) produces a high intensity magnetic field called “B0”. The magnet is cooled with liquid Helium (and liquid Nitrogen). It is used to gener- ate a net magnetisation of tissue inside the bore. The bore size is 60-70 cm in diameter.</p>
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
      <p>The walls of the MRI magnet room (A) have layers which perform different functions: magnetic shielding to confine the stationary magnetic field, RF shielding to hinder electromagnetic noise to enter or exit the magnet room and acoustic shielding to restrict noise transmission beyond the magnet room. The control room (B) is located immediately outside the magnet room. It contains the operator console, computer equipment, communication devices, monitors (ECG and O2).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The walls of the MRI magnet room (A) have layers which perform different functions: magnetic shielding to confine the stationary magnetic field, RF shielding to hinder electromagnetic noise to enter or exit the magnet room and acoustic shielding to restrict noise transmission beyond the magnet room. The control room (B) is located immediately outside the magnet room. It contains the operator console, computer equipment, communication devices, monitors (ECG and O2).</p>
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
      <p>Safety and Access Restriction The magnet is always ON! The main magnetic field B0 is always active. Never approach the field with a ferromagnetic* object. The attraction force associated with the torque will pull the object through the main magnet with uncontrollable force: projectile effect or missile effect. Past incidents unfortunately killed people! This explains why safety rules around MRI are very strict! Patients undergoing MRI examinations must remove all metallic objects. Some radiology departments use ferromagnetic detection devices. MRI accident on a 1.5T MR system. A floor polishing machine was attracted by the magnetic field. It could only be removed by ramping down the magnetic field. Shown is the back side (head end) of the MRI. Reproduced from: Iron, Cobalt, Nickel Alloys of these components * Ferromagnetic objects contain : https:commons.wikimedia.orgwikiFile:MRI_accident_on_a_1.5_Tesla_MR_system.jpg</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Safety and Access Restriction The magnet is always ON! The main magnetic field B0 is always active. Never approach the field with a ferromagnetic* object. The attraction force liên quan chặt chẽ với the torque will pull the object through the main magnet with uncontrollable force: projectile effect or missile effect. Past incidents unfortunately killed people! This explains why safety rules around MRI are very strict! Patients undergoing MRI examinations must remove all metallic objects. Some radiology departments use ferromagnetic detection devices. MRI accident on a 1.5T MR system. A floor polishing machine was attracted by the magnetic field. It could only be removed by ramping down the magnetic field. Shown is the back side (head end) of the MRI. Reproduced from: Iron, Cobalt, Nickel Alloys of these components * Ferromagnetic objects contain : https:commons.wikimedia.orgwikiFile:MRI_accident_on_a_1.5_Tesla_MR_system.jpg</p>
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
      <p>Radiofrequency coil Produces a varying magnetic field that is used to tip the net magnetisation perpen- dicularly to the main magnetic field B0. Gradient coils Produce varying magnetic fields in 3 spatial directions (x, y, z). Used to spatially encode the MRI signal. We’ll see on the next pages how each of these parts contributes to the production of images →</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Radiofrequency coil Produces a varying magnetic field that is used to tip the net magnetisation perpen- dicularly to the main magnetic field B0. Gradient coils Produce varying magnetic fields in 3 spatial directions (x, y, z). Used to spatially encode the MRI signal. We’ll see on the next pages how each of these parts contributes to the production of images →</p>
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
      <p>MR Imaging MRI Principle The nucleus of an atom is composed of protons (positive charge) and neutrons (no charge) which all rotate around their own axis. The electrons (negative charge) revolve around the nucleus, and they also rotate around their own axis. The rotation of all these particles produces an angular moment of rotation, which is called spin. A spin is a fundamental property of atoms like mass or electrical charge. Spin comes in multiples of ½. As the proton has a positive charge and as it rotates continu- ously, it creates a small magnetic field, called magnetic moment (i.e., it behaves like a tiny magnet with a north and south pole). There is a natural abundance of H2O in biological tissues and, therefore, an abundance of H1. H1 mainly occurs in water in the human body. Human body composition → ~ 60% - 70% water (2 H1). H1 has a large magnetic moment. The magnetic property of H1 is used to mainly image the water distribution of tissues in the body with MRI.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>MR Imaging MRI Principle The nucleus of an atom is composed of protons (positive charge) and neutrons (no charge) which all rotate around their own axis. The electrons (negative charge) revolve around the nucleus, and they also rotate around their own axis. The rotation of all these particles produces an angular moment of rotation, which is called spin. A spin is a fundamental property of atoms like mass or electrical charge. Spin comes in multiples of ½. As the proton has a positive charge and as it rotates continu- ously, it creates a small magnetic field, called magnetic moment (i.e., it behaves like a tiny magnet with a north and south pole). There is a natural abundance of H2O in biological tissues and, therefore, an abundance of H1. H1 mainly occurs in water in the human body. Human body composition → ~ 60% - 70% water (2 H1). H1 has a large magnetic moment. The magnetic property of H1 is used to mainly image the water distribution of tissues in the body with MRI.</p>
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
      <p>MR Imaging MRI Principle When biological tissue is placed in a strong magnetic field, a net magnetisation vector is created. To effec- tively explain this phenomenon, quantum mechanics is required, which is beyond the scope of this chapter. Alignment parallel ↑ or anti-parallel ↓ to the mag- netic field, corresponds to two different energy states. Most protons align parallel to B0 as this requires less energy than the antiparallel alignment. The net magnetisation 𝑀𝑀 is created by the frac- tion of spin in excess in one of the energy states: This effect applies to atoms with specific magnetic moment properties, i.e., nucleus with spin quan- tum number = ½ : H1 C13 N15 O17 Na23 … EXAMPLE : fraction in excess @ 3T ~10 on 106 ! Outside the magnetic field Inside the magnetic field</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>MR Imaging MRI Principle When biological tissue is placed in a strong magnetic field, a net magnetisation vector is created. To effec- tively explain this phenomenon, quantum mechanics is required, which is beyond the scope of this chapter. Alignment parallel ↑ or anti-parallel ↓ to the mag- netic field, corresponds to two different energy states. Most protons align parallel to B0 as this requires less energy than the antiparallel alignment. The net magnetisation 𝑀𝑀 is created by the frac- tion of spin in excess in one of the energy states: This effect applies to atoms with specific magnetic moment properties, i.e., nucleus with spin quan- tum number = ½ : H1 C13 N15 O17 Na23 … EXAMPLE : fraction in excess @ 3T ~10 on 106 ! Outside the magnetic field Inside the magnetic field</p>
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
      <p>MR Imaging Signal Production Where ɣ is the gyromagnetic ratio (ɣ = 42.58 MHzT) and B0 the magnetic field strength. To create a signal from the tissue, a radiofrequency (RF) wave is used. It is tuned to the resonance fre- quency of the spins called « Larmor frequency » f, defined by: f = ɣB0 At 1.5T, f = 64 MHz 𝑀𝑀 𝑀𝑀 𝑀𝑀 𝑀𝑀 Signal emission Initial state equilibrium Tilted magnetization from a flip angle alpha RF excitation at Larmor frequency As soon as RF excitation stops, magnetisation returns to equilibrium by a mechanism of relaxation. The signal loss accompanying the relaxation process can be reversed with different techniques and the reversed signal can be recorded!</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>MR Imaging Signal Production Where ɣ is the gyromagnetic ratio (ɣ = 42.58 MHzT) and B0 the magnetic field strength. To create a signal from the tissue, a radiofrequency (RF) wave is used. It is tuned to the resonance fre- quency of the spins called « Larmor frequency » f, defined by: f = ɣB0 At 1.5T, f = 64 MHz 𝑀𝑀 𝑀𝑀 𝑀𝑀 𝑀𝑀 Signal emission Initial state equilibrium Tilted magnetization from a flip angle alpha RF excitation at Larmor frequency As soon as RF excitation stops, magnetisation returns to equilibrium by a mechanism of relaxation. The signal loss accompanying the relaxation process can be reversed with different techniques and the reversed signal can be recorded!</p>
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
      <p>MR Imaging Relaxation Relaxation is happening by two simultaneous but distinct processes. Spin energy is dispersed into its environment (mainly nucleus and other atoms), the magnetisation is recovering its initial state along B0 (longitudinal magnetisation). The mechanism by which Mz exponentially relaxes from a higher energy state to thermodynamic equilibrium is also called spin-lattice relaxation. Magnetisation flipped in the transverse plane is reduced due to spin dephasing. Phase coherence is lost, reducing net magnetisation in the x-y plane (while net magnetisation is re-growing in the z direction through T1 relaxation!). The mechanism by which Mxy exponentially decays towards its equilibrium value is also called spin-spin relaxation.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>MR Imaging Relaxation Relaxation is happening by two simultaneous but distinct processes. Spin energy is dispersed into its environment (mainly nucleus and other atoms), the magnetisation is recovering its initial state along B0 (longitudinal magnetisation). The mechanism by which Mz exponentially relaxes from a higher energy state to thermodynamic equilibrium is also called spin-lattice relaxation. Magnetisation flipped in the transverse plane is reduced due to spin dephasing. Phase coherence is lost, reducing net magnetisation in the x-y plane (while net magnetisation is re-growing in the z direction through T1 relaxation!). The mechanism by which Mxy exponentially decays towards its equilibrium value is also called spin-spin relaxation.</p>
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
      <p>MR Imaging Below some examples of T1 and T2 relaxation values at 1.5T T1 is the the time constant for regrowth of Mz (longitudinal magnetisation). TISSUE TYPE APPROXIMATE T1 VALUE IN MS APPROXIMATE T2 VALUE IN MS Adipose tissues 240-250 60-80 T2 is the time constant for decaydephasing of Mx,y (transverse magnetization). Whole blood (deoxygenated) 1350 50 Whole blood (oxygenated) 1350 200 T1 and T2 relaxation times depend on the environment, they are characteristic for different tissues! Cerebrospinal fluid (similar to pure water) 4200 - 4500 2100-2300 Gray matter of cerebrum 920 100 White matter of cerebrum 780 90 From: https:en.wikipedia.orgwikiRelaxation_(NMR)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>MR Imaging Below some examples of T1 and T2 relaxation values at 1.5T T1 is the the time constant for regrowth of Mz (longitudinal magnetisation). TISSUE TYPE APPROXIMATE T1 VALUE IN MS APPROXIMATE T2 VALUE IN MS Adipose tissues 240-250 60-80 T2 is the time constant for decaydephasing of Mx,y (transverse magnetization). Whole blood (deoxygenated) 1350 50 Whole blood (oxygenated) 1350 200 T1 and T2 relaxation times depend on the environment, they are characteristic for different tissues! Cerebrospinal fluid (similar to pure water) 4200 - 4500 2100-2300 Gray matter of cerebrum 920 100 White matter of cerebrum 780 90 From: https:en.wikipedia.orgwikiRelaxation_(NMR)</p>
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
      <p>MR Imaging Signal Reception The periodic signal accompanying the relaxation of the excited net magnetisation can be recorded by a coil. Coil = loop of conductive wire Mxy = Signal measured Inductive current created by time varying magnetization</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>MR Imaging Signal Reception The periodic signal accompanying the relaxation of the excited net magnetisation can be recorded by a coil. Coil = loop of conductive wire Mxy = Signal measured Inductive current created by time varying magnetization</p>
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
      <p>Dedicated coils are used for each application: Modern receiving coils contain several small coils (also called channels), each one receiving the emitted signal. Such configurations help to achieve high signal to noise ratio, as well as a large coverage of the anatomy to investigate.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Dedicated coils are used for each application: Modern receiving coils contain several small coils (also called channels), each one receiving the emitted signal. Such configurations help to achieve high signal to noise ratio, as well as a large coverage of the anatomy to investigate.</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge For a T2-weighted image, a long TR is used so that the magnetisation is regrowing to its initial state at equilibrium between each successive RF pulse. How should the TE be? □TE should equal TR2</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge For a T2-weighted image, a long TR is used so that the magnetisation is regrowing to its initial state at equilibrium between each successive RF pulse. How should the TE be? □TE should equal TR2
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge For a T2-weighted image, a long TR is used so that the magnetisation is regrowing to its initial state at equilibrium between each successive RF pulse. How should the TE be? □TE should equal TR2</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge For a T2-weighted image, a long TR is used so that the magnetisation is regrowing to its initial state at equilibrium between each successive RF pulse. How should the TE be? □TE should equal TR2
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
    id: "post-giao-trinh-esr-sieu-am-tong-quat",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Siêu Âm Chẩn Đoán Toàn Diện (Ultrasound)",
    slug: "giao-trinh-esr-sieu-am-tong-quat",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Jonathan Cohen, Caroline Ewertsen et al. (ESR Ultrasound Subcommittee)",
    categories: ['Siêu âm', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu'],
    categorySlugs: ['sieu-am', 'tong-hop', 'esr', 'giao-trinh-chau-au'],
    modality: "Siêu âm",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-sieu-am-tong-quat/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-sieu-am-tong-quat/ESR_Ultrasound.pdf",
    excerpt: "Giáo trình nền tảng về Siêu âm chẩn đoán của ESR: Cơ chế truyền sóng âm trong mô sống, hiệu ứng áp điện đầu dò, thang xám B-mode, kỹ thuật Doppler màu và xung (Spectral Doppler), các loại nhiễu ảnh thường gặp (xảo ảnh bóng lưng, tăng âm sau, hồi âm gương) và nguyên lý siêu âm đàn hồi mô (Elastography).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Siêu Âm Chẩn Đoán Toàn Diện (Ultrasound).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 2100,
    readTime: "50 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Siêu âm', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Siêu Âm Chẩn Đoán Toàn Diện (Ultrasound)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Ultrasound Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Jonathan Cohen, Caroline Ewertsen et al. (ESR Ultrasound Subcommittee)<br>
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
      <a href="/posts/giao-trinh-esr-sieu-am-tong-quat/ESR_Ultrasound.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Ultrasound.pdf)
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

      <li><strong>ESR Core:</strong> Contrast- Enhanced Ultrasound</li>
      <li><strong>ESR Core:</strong> &lt;•&gt; CORE KNOWLEDGE Contrast-Enhanced Ultrasound (CEUS)</li>
      <li><strong>ESR Core:</strong> CEUS uses a different contrast agent than CT or MRI.</li>
      <li><strong>ESR Core:</strong> Different contrast agent formulations exist, but they are all solutions of gas containing microbubbles. The bubbles diffuse into the tissues in much the same way as other contrast agents, but they are strictly intravascular as opposed to other contrast agents.</li>
      <li><strong>ESR Core:</strong> Half life in the blood stream is around 5-15 min- utes, and side effects are extremely rare.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Contrast- Enhanced Siêu âm</li>
      <li><strong>Trọng tâm lâm sàng:</strong> &lt;•&gt; CORE KNOWLEDGE có tiêm thuốc tương phản Siêu âm (CEUS)</li>
      <li><strong>Trọng tâm lâm sàng:</strong> CEUS uses a different contrast agent than CT or MRI.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Different contrast agent formulations exist, but they are all solutions of gas containing microbubbles. The bubbles diffuse into the tissues in much the same way as other Thuốc cản quang / Thuốc đối quang từ, but they are strictly intravascular as opposed to other Thuốc cản quang / Thuốc đối quang từ.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Half life in the blood stream is around 5-15 min- utes, and side effects are extremely rare.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Ultra-</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• sound</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Ultrasound Basics</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Signal to Image</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Artefacts</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• The Doppler Effect</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Contrast-Enhanced</span>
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
      <p>Contrast-Enhanced Ultrasound Indications and Contraindications Equipment Enhancing the Image Strengths and Limitations Acoustic Shadowing Enhancement Anisotropy Test Your Knowledge Basic Physics Use in Medical Ultrasound</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>có tiêm thuốc tương phản Siêu âm Indications and Contraindications Equipment Enhancing the Image Strengths and Limitations Acoustic Shadowing Enhancement Anisotropy Test Your Knowledge Basic Physics Use in Medical Siêu âm</p>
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
      <p>Ultrasound Basics Sonography is a non-invasive painless procedure, which uses ultrasound waves to produce images of organs, blood vessels or soft tissues for medical analysis. The terms sonography and ultrasound are often used interchangeably. A sonogram is an image generated by ultrasound. Ultrasound waves have frequen- cies higher than the upper limit of human hearing. In medical ultrasound, frequencies typically fall in the 1 to 20 MHz range, while the upper limit of human hearing is around 20 kHz. The basic ultrasound principle (Fig. 1): An ultrasound transducer emits an ultrasound signal. The transducer listens for the echo generated by the structures that the wave encounters. The echo is turned into an image based on charac- teristics of the echo, such as timing, amplitude and frequency. Schematic representation of the basic ultrasound (sonography or ultrasonography) principle</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Siêu âm Basics Sonography is a non-invasive painless procedure, which uses Siêu âm waves to produce images of organs, blood vessels or soft tissues for medical analysis. The terms sonography and Siêu âm are often used interchangeably. A sonogram is an image generated by Siêu âm. Siêu âm waves have frequen- cies higher than the upper limit of human hearing. In medical Siêu âm, frequencies typically fall in the 1 to 20 MHz range, while the upper limit of human hearing is around 20 kHz. The basic Siêu âm principle (Fig. 1): An Siêu âm transducer emits an Siêu âm signal. The transducer listens for the echo generated by the structures that the wave encounters. The echo is turned into an image based on charac- teristics of the echo, such as timing, amplitude and frequency. Schematic representation of the basic Siêu âm (sonography or ultrasonography) principle</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 9)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Ultrasound interacts with tissues in different ways: Reflection – waves are reflected back to the transducer. &gt;•&lt; Absorption – waves are absorbed by the tissue and the energy is converted to heat. Each type of tissue has a particular imped- ance – a resistance to the propagation of sound which depends on the tissue den- sity and the speed of sound in the tissue. Scattering – waves are reflected in mul- tiple different directions. Refraction – the direction of waves is changed. The amount of generated reflection depends on differences in impedance between tissues. As an example, if the ultrasound wave travels from fat (low impedance) to bone (high imped- ance) a large difference in impedance is encoun- tered, and a powerful echo will be generated.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Siêu âm interacts with tissues in different ways: Reflection – waves are reflected back to the transducer. &gt;•&lt; Absorption – waves are absorbed by the tissue and the energy is converted to heat. Each type of tissue has a particular imped- ance – a resistance to the propagation of sound which depends on the tissue den- sity and the speed of sound in the tissue. Scattering – waves are reflected in mul- tiple different directions. Refraction – the direction of waves is changed. The amount of generated reflection depends on differences in impedance between tissues. As an example, if the Siêu âm wave travels from fat (low impedance) to bone (high imped- ance) a large difference in impedance is encoun- tered, and a powerful echo will be generated.</p>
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
      <p>Structures that elicit a powerful echo appear bright on our screen – we call them hyperechoic (Fig. 2). Structures that elicit a weak echo appear dark on our screen – we call them hypoechoic (Fig. 3). Structures that elicit an echo similar to their surrounding struc- tures are called isoechoic. Cortical bone is strongly hyperechoic (green arrow) and casts an acoustic shadow (more on that later). Urinary bladder filled with hypoechoic fluid (red arrow).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Structures that elicit a powerful echo appear bright on our screen – we call them tăng âm (Fig. 2). Structures that elicit a weak echo appear dark on our screen – we call them giảm âm (Fig. 3). Structures that elicit an echo similar to their surrounding struc- tures are called đồng âm. Cortical bone is strongly tăng âm (green arrow) and casts an acoustic shadow (more on that later). Urinary bladder filled with giảm âm fluid (red arrow).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Signal to Image The ultrasound equipment generates an electri- cal signal (Fig. 4) which is sent through a cable to the ultrasound transducer (sometimes called an ultrasound probe). In the transducer, an array of piezoelectric crystals translate the signal to sound waves, which propagate from the probe outwards (Fig. 4). Piezoelectric crystals are crystals which have the ability to generate an electric charge when mechanical pressure is applied (e.g., quartz). The same crystals convert the returning ultra- sound echo into an electrical signal, which the ultrasound system then converts to an image. Schematic representation of the process by which an ultrasound image (sonogram or ultrasonogram) is generated.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Signal to Image The Siêu âm equipment generates an electri- cal signal (Fig. 4) which is sent through a cable to the Siêu âm transducer (sometimes called an Siêu âm probe). In the transducer, an array of piezoelectric crystals translate the signal to sound waves, which propagate from the probe outwards (Fig. 4). Piezoelectric crystals are crystals which have the ability to generate an electric charge when mechanical pressure is applied (e.g., quartz). The same crystals convert the returning ultra- sound echo into an electrical signal, which the Siêu âm system then converts to an image. Schematic representation of the process by which an Siêu âm image (sonogram or ultrasonogram) is generated.</p>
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
      <p>Different ultrasound transducers (Fig. 5) have different strengths and limitations, and therefore different applications. Below is an overview of the most common trans- ducer types and their typical applications. Phased array, 1-5 MHz + Good penetration, wide field of view. + Wide field of view with small transducer surface. Advantages, disadvantages and main applications of different types of ultrasound transducers. Abdominal, deep structures. Musculoskeletal, super­ ficial structures, neck. Echocardiography, intercostal views.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Different Siêu âm transducers (Fig. 5) have different strengths and limitations, and therefore different applications. Below is an overview of the most common trans- ducer types and their typical applications. Phased array, 1-5 MHz + Good penetration, wide field of view. + Wide field of view with small transducer surface. Advantages, disadvantages and main applications of different types of Siêu âm transducers. Abdominal, deep structures. Cơ xương khớp, super­ ficial structures, neck. Echocardiography, intercostal views.</p>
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
      <p>Modern ultrasound systems continually and automatically optimise the image while you scan. Some parameters can be adjusted by the user to further optimise the image. Gain: high gain increases the overall brightness of the image, but also increases noise. Depth: larger depth gives better overview, but details appear less visible. Frequency: high frequency means better image quality, but poorer penetration. Most transduc- ers have a set centre frequency, around which the frequency can be adjusted slightly. Focus: improves the appearance of the ultrasound image at the depth at which the focus is set.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Modern Siêu âm systems continually and automatically optimise the image while you scan. Some parameters can be adjusted by the user to further optimise the image. Gain: high gain increases the overall brightness of the image, but also increases noise. Depth: larger depth gives better overview, but details appear less visible. Frequency: high frequency means better image quality, but poorer penetration. Most transduc- ers have a set centre frequency, around which the frequency can be adjusted slightly. Focus: improves the appearance of the Siêu âm image at the depth at which the focus is set.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Artefacts Interactions between the ultrasound equipment and the body often cause artefacts. In ultrasound, some artefacts can be used to gain information about what you are scanning. The following slides illustrate some of the most common artefacts encountered: acoustic shadowing, enhancement and anisotropy. Acoustic shadowing (Fig. 6) corresponds to low signal behind structures that strongly absorb or reflect ultrasound waves. Knowledge of artefacts is imperative when performing ultrasound, as wrong interpretations of artefacts can lead to misdiagnosis! Gall bladder containing multiple gall stones which display acoustic shadowing (A). In image B, acoustic shadowing is rendered by green overlay.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Artefacts Interactions between the Siêu âm equipment and the body often cause artefacts. In Siêu âm, some artefacts can be used to gain information about what you are scanning. The following slides illustrate some of the most common artefacts encountered: acoustic shadowing, enhancement and anisotropy. Acoustic shadowing (Fig. 6) corresponds to low signal behind structures that strongly absorb or reflect Siêu âm waves. Knowledge of artefacts is imperative when performing Siêu âm, as wrong interpretations of artefacts can lead to misdiagnosis! Gall bladder containing multiple gall stones which display acoustic shadowing (A). In image B, acoustic shadowing is rendered by green overlay.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Enhancement (Fig. 7) corresponds to increased signal below structures that transmit sound well (e.g., fluid). &gt;•&lt; Ultrasound waves lose energy on their way through the body. Waves that are reflected from deeper structures lose more energy. To compensate for this, the ultra- sound machine applies more gain to deeper echoes. If the deeper waves mainly travel through fluid, in which minimal energy is lost, the machine “overcompen- sates”, and the resulting image appears “too bright”. Enhancement artefact below the urinary bladder (asterisk) containing hypoechoic fluid (A). The enhancement artefact is rendered in red in B.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Enhancement (Fig. 7) corresponds to increased signal below structures that transmit sound well (e.g., fluid). &gt;•&lt; Siêu âm waves lose energy on their way through the body. Waves that are reflected from deeper structures lose more energy. To compensate for this, the ultra- sound machine applies more gain to deeper echoes. If the deeper waves mainly travel through fluid, in which minimal energy is lost, the machine “overcompen- sates”, and the resulting image appears “too bright”. Enhancement artefact below the urinary bladder (asterisk) containing giảm âm fluid (A). The enhancement artefact is rendered in red in B.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Anisotropy is an angle-generated artefact, which is mainly encountered in musculoskeletal ultrasound. Anisotropy refers to fibrillar structures such as a tendon or a ligament reflecting the ultrasound waves away from the transducer. (Fig. 8) The amount of echo is there- fore reduced, and the structure seems hypoechoic. &gt;•&lt; Anisotropy can lead to misinterpreting a tendon as hypoechoic and damaged, when it is in fact due to anisotropy. Anisotropy can be alleviated by changing the angle of the transducer relative to the subject. A. Schematic drawing illustrating the formation of this angle-generated artefact. B and C. two pictures of the same tendon taken moments apart. Notice the change of echogenicity from hypoechoic (A) to hyperechoic (B). The only difference is the angle of the transducer relative to the tendon.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Anisotropy is an angle-generated artefact, which is mainly encountered in Cơ xương khớp Siêu âm. Anisotropy refers to fibrillar structures such as a tendon or a ligament reflecting the Siêu âm waves away from the transducer. (Fig. 8) The amount of echo is there- fore reduced, and the structure seems giảm âm. &gt;•&lt; Anisotropy can lead to misinterpreting a tendon as giảm âm and damaged, when it is in fact due to anisotropy. Anisotropy can be alleviated by changing the angle of the transducer relative to the subject. A. Schematic drawing illustrating the formation of this angle-generated artefact. B and C. two pictures of the same tendon taken moments apart. Notice the change of echogenicity from giảm âm (A) to tăng âm (B). The only difference is the angle of the transducer relative to the tendon.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 20)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>The Doppler Effect The Doppler effect is used extensively in ultrasound to detect and measure movement within the subject, especially blood flow within vessels. The Doppler effect causes a shift in the frequency of sound waves when the emitting object is moving in rela- tion to the observer (Fig. 9). The perceived frequency of the sound increases when the emitter is moving towards the observer, and the frequency lowers when the emitter is moving away from the observer. The bystanders (dots) perceive the siren pitch differently depending on whether the ambulance moves towards them or away from them. The classic example is that of an ambulance sounding its siren while passing by a bystander.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The Doppler Effect The Doppler effect is used extensively in Siêu âm to detect and measure movement within the subject, especially blood flow within vessels. The Doppler effect causes a shift in the frequency of sound waves when the emitting object is moving in rela- tion to the observer (Fig. 9). The perceived frequency of the sound increases when the emitter is moving towards the observer, and the frequency lowers when the emitter is moving away from the observer. The bystanders (dots) perceive the siren pitch differently depending on whether the ambulance moves towards them or away from them. The classic example is that of an ambulance sounding its siren while passing by a bystander.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 21)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>In medical ultrasound, the frequency of the echo shifts when the reflecting tissue is moving relative to the transducer (Fig. 10). The frequency of the echo increases when the reflecting tissue is moving towards the trans- ducer, and the frequency lowers when the reflect- ing tissue is moving away from the transducer. The Doppler effect in medical ultrasound. The reflecting tissue here (green dot) is moving towards the transducer. Reflected wave has an increased frequency</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>In medical Siêu âm, the frequency of the echo shifts when the reflecting tissue is moving relative to the transducer (Fig. 10). The frequency of the echo increases when the reflecting tissue is moving towards the trans- ducer, and the frequency lowers when the reflect- ing tissue is moving away from the transducer. The Doppler effect in medical Siêu âm. The reflecting tissue here (green dot) is moving towards the transducer. Reflected wave has an increased frequency</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following is not a way that ultrasound waves interact with the tissues within the body?</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following is not a way that Siêu âm waves interact with the tissues within the body?
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following is not a way that ultrasound waves interact with the tissues within the body?</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following is not a way that Siêu âm waves interact with the tissues within the body?
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Objects that appear bright on the ultrasound screen are referred to as what?</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Objects that appear bright on the Siêu âm screen are referred to as what?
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
    id: "post-giao-trinh-esr-y-hoc-hat-nhan",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Y Học Hạt Nhân & PET/CT (Nuclear Medicine)",
    slug: "giao-trinh-esr-y-hoc-hat-nhan",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Pairavi Gnanananthan, Mitesh Naik, Tara D. Barwick et al. (ESR & EANM)",
    categories: ['Y học hạt nhân', 'PET/CT', 'Tổng hợp', 'ESR'],
    categorySlugs: ['y-hoc-hat-nhan', 'pet-ct', 'tong-hop', 'esr'],
    modality: "Tổng hợp",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-y-hoc-hat-nhan/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-y-hoc-hat-nhan/ESR_Nuclear.pdf",
    excerpt: "Giáo trình ESR về Y học hạt nhân & Hình ảnh học phân tử: Nguyên lý các đồng vị phóng xạ (99mTc, 18F, 68Ga, 177Lu), cơ chế hoạt động của máy SPECT và PET/CT, ứng dụng 18F-FDG trong ung thư học, xạ hình xương, xạ hình thông khí - tưới máu phổi (V/Q scan) và xu hướng điều trị trúng đích kết hợp chẩn đoán (Theranostics).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Y Học Hạt Nhân & PET/CT (Nuclear Medicine).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1650,
    readTime: "65 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Y học hạt nhân', 'PET/CT', 'Tổng hợp', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Y Học Hạt Nhân & PET/CT (Nuclear Medicine)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Nuclear Medicine and Molecular Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Pairavi Gnanananthan, Mitesh Naik, Tara D. Barwick et al. (ESR & EANM)<br>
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
      <a href="/posts/giao-trinh-esr-y-hoc-hat-nhan/ESR_Nuclear.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Nuclear.pdf)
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

      <li><strong>ESR Core:</strong> Usefulness of the test compared with other imaging modalities:</li>
      <li><strong>ESR Core:</strong> Multiple studies have shown [68Ga]Ga- DOTATATE PETCT to be more accurate than conventional imaging, including octreotide SPECTCT and contrast material–enhanced CT, in the diagnosis of low- and intermediate-grade NETs.</li>
      <li><strong>ESR Core:</strong> Most NETs have low uptake on [18F]FDG PETCT scan. It is used in the staging or restaging (including pre-operative assessments) of selected patients with poorly differentiated high-grade NETs.</li>
      <li><strong>ESR Core:</strong> Nuclear Medicine is a specialty allowing functional assessment beyond anatomical information provided by other imaging modalities.</li>
      <li><strong>ESR Core:</strong> A radiopharmaceutical combines a radionuclide and pharmaceutical, enabling targeting of different organs and physiological processes.</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Usefulness of the test compared with other imaging modalities:</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Multiple studies have shown [68Ga]Ga- DOTATATE PETCT to be more accurate than conventional imaging, including octreotide SPECTCT and contrast material–enhanced CT, in the diagnosis of low- and intermediate-grade NETs.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Most NETs have low uptake on [18F]FDG PETCT scan. It is used in the staging or restaging (including pre-operative assessments) of selected patients with poorly differentiated high-grade NETs.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Y học hạt nhân is a specialty allowing functional assessment beyond anatomical information provided by other imaging modalities.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> A radiopharmaceutical combines a radionuclide and pharmaceutical, enabling targeting of different organs and physiological processes.</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Nuclear</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Medicine</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Introduction</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Nuclear Medicine</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging Principles</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Planar and SPECT</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Studies</span>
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
      <p>Planar and SPECT Studies Bone Scan Thyroid Scan VentilationPerfusion Scan Renal: DMSA Renal: Renogram Myocardial Perfusion Imaging Metaiodobenzylguanidine (MIBG) DAT Scan Terminology Radiopharmaceuticals Nuclear Medicine Imaging Principles Gamma Camera Planar Imaging SPECT Imaging PET Imaging Nuclear Medicine Applications FDG PSMA DOTATATE Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Planar and SPECT Studies Bone Scan Thyroid Scan VentilationPerfusion Scan Renal: DMSA Renal: Renogram Myocardial Perfusion Imaging Metaiodobenzylguanidine (MIBG) DAT Scan Terminology Radiopharmaceuticals Y học hạt nhân Imaging Principles Gamma Camera Planar Imaging SPECT Imaging PET Imaging Y học hạt nhân Applications FDG PSMA DOTATATE Test Your Knowledge</p>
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
      <p>What is Nuclear Medicine Nuclear Medicine is the practice of using small quan- tity of unsealed radioactive sources to diagnose, monitor disease and provide targeted therapy. demonstrate body anatomy. Nuclear medicine is one of the few imaging modalities that demonstrate body physiology, so called ‘functional’ imaging. For example, a whole-body bone scan shows bone turnover. This allows nuclear medicine to have a wide range of appli- cations across many body systems, and pathologies. Most imaging modalities, such as computed tomog- raphy (CT) or magnetic resonance imaging (MRI)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>What is Y học hạt nhân Y học hạt nhân is the practice of using small quan- tity of unsealed radioactive sources to diagnose, monitor disease and provide targeted therapy. demonstrate body anatomy. Y học hạt nhân is one of the few imaging modalities that demonstrate body physiology, so called ‘functional’ imaging. For example, a whole-body bone scan shows bone turnover. This allows Y học hạt nhân to have a wide range of appli- cations across many body systems, and pathologies. Most imaging modalities, such as computed tomog- raphy (CT) or Cộng hưởng từ (MRI) (MRI)</p>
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
      <p>A radiopharmaceutical combines a radio- nuclide and pharmaceutical. Pharmaceuticals have properties that help to target specific organstissues or molecular pathways. A radionuclide is an unstable form of an ele- ment that emits radiation from its nucleus as it decays to a more stable form. The emitted radiation from the patient is used to create the image in nuclear medicine. Elements used for diagnostic imaging usually either emit beta par- ticles (positrons or electrons) or gamma rays. Technetium-99m is the most used radionuclide in nuclear medicine and can be combined with a wide range of pharmaceuticals which enables targeting of different organs and physiological processes. Hydroxy diphosphonate (HDP) [99mTc]Tc- HDP whole body bone scan</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>A radiopharmaceutical combines a radio- nuclide and pharmaceutical. Pharmaceuticals have properties that help to target specific organstissues or molecular pathways. A radionuclide is an unstable form of an ele- ment that emits radiation from its nucleus as it decays to a more stable form. The emitted radiation from the patient is used to create the image in Y học hạt nhân. Elements used for diagnostic imaging usually either emit beta par- ticles (positrons or electrons) or gamma rays. Technetium-99m is the most used radionuclide in Y học hạt nhân and can be combined with a wide range of pharmaceuticals which enables targeting of different organs and physiological processes. Hydroxy diphosphonate (HDP) [99mTc]Tc- HDP whole body bone scan</p>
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
      <p>Radiopharmaceuticals RADIONUCLIDE HALF-LIFE PHARMACEUTICAL CLINICAL INDICATION Pertechnetate Thyroid imaging, Meckel scan Methyl diphosphonate (MDP) or hydroxydiphosphonate (HDP) Bone scan for cancer staging, arthropathy Diethylene-triamine-pentaacetate (DTPA) Renal imaging, lung ventilation imaging (aerosol) Technetium-99m ([99mTc]Tc) 6 hours Sestamibi Cardiac, parathyroid Macroaggregated albumin (MAA) Lung perfusion imaging Technegas Lung ventilation imaging Mercaptoacetyltriglycine (MAG 3) Renal 2,3 dimercaptosuccinic acid (DMSA) Renal Commonly used radiopharmaceuticals</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Radiopharmaceuticals RADIONUCLIDE HALF-LIFE PHARMACEUTICAL CLINICAL INDICATION Pertechnetate Thyroid imaging, Meckel scan Methyl diphosphonate (MDP) or hydroxydiphosphonate (HDP) Bone scan for cancer staging, arthropathy Diethylene-triamine-pentaacetate (DTPA) Renal imaging, lung ventilation imaging (aerosol) Technetium-99m ([99mTc]Tc) 6 hours Sestamibi Tim mạch, parathyroid Macroaggregated albumin (MAA) Lung perfusion imaging Technegas Lung ventilation imaging Mercaptoacetyltriglycine (MAG 3) Renal 2,3 dimercaptosuccinic acid (DMSA) Renal Commonly used radiopharmaceuticals</p>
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
      <p>RADIONUCLIDE HALF-LIFE PHARMACEUTICAL CLINICAL INDICATION Iodine-123 ([123I]I) 13.2 hours Ioflupane Brain-parkinsonian syndromes Metaiodobenzylguanidine (MIBG) Neuroectodermal tumour imaging Iodine-131 ([131I]I) 8 hours - Thyroid imaging and treatment Indium-111 ([111In]In) 2.8 days Octreotide, Pentetreotide Neuroendocrine tumour Krypton-81m ([81Kr]Kr) 13 seconds - Lung ventilation imaging CONTINUATION OF TABLE 1 Commonly used radiopharmaceuticals</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>RADIONUCLIDE HALF-LIFE PHARMACEUTICAL CLINICAL INDICATION Iodine-123 ([123I]I) 13.2 hours Ioflupane Brain-parkinsonian syndromes Metaiodobenzylguanidine (MIBG) Neuroectodermal tumour imaging Iodine-131 ([131I]I) 8 hours - Thyroid imaging and treatment Indium-111 ([111In]In) 2.8 days Octreotide, Pentetreotide Neuroendocrine tumour Krypton-81m ([81Kr]Kr) 13 seconds - Lung ventilation imaging CONTINUATION OF TABLE 1 Commonly used radiopharmaceuticals</p>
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
      <p>Nuclear Medicine (NM) Imaging Single photon emission computed tomography (SPECT) Positron emission tomography (PET) SPECT Gamma Camera PET Detector Gamma Camera 2D Image 3D Image 3D Image NM Imaging Modalities</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Y học hạt nhân (NM) Imaging Single photon emission Cắt lớp vi tính (CT) (SPECT) Positron emission tomography (PET) SPECT Gamma Camera PET Detector Gamma Camera 2D Image 3D Image 3D Image NM Imaging Modalities</p>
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
      <p>1. Radionuclides decay releas- ing gamma photons. 2. Collimators are made of lead with holes. These only accept gamma photons that travel parallel to the collimator holes. 3. A scintillation crystal is fluorescent; i.e., when a gamma photon interacts, it releases light photons. The amount of light is proportional to the deposited energy of the gamma photons. 4. Photomultiplier tubes detect the light photons from the crystal and convert these into an electrical signal. 5. A computer processes the electrical signal to calculate the energy of the received photons and their x, y coordinates within the patient to form the final images. Gamma Camera Flowchart</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>1. Radionuclides decay releas- ing gamma photons. 2. Collimators are made of lead with holes. These only accept gamma photons that travel parallel to the collimator holes. 3. A scintillation crystal is fluorescent; i.e., when a gamma photon interacts, it releases light photons. The amount of light is proportional to the deposited energy of the gamma photons. 4. Photomultiplier tubes detect the light photons from the crystal and convert these into an electrical signal. 5. A computer processes the electrical signal to calculate the energy of the received photons and their x, y coordinates within the patient to form the final images. Gamma Camera Flowchart</p>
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
      <p>2D imaging technique. Typically, anterior and posterior views. renal scan compared to 4-6 hours for an Iodine-123 thyroid uptake scan. Oblique views - depend- ing on clinical indication. Static imaging is used to gain informa- tion about the organ of interest based on size, morphology, intensity and position of radiopharmaceutical uptake. Commonly used applications include bone, kidneys, thyroid, hepatobiliary and gastrointestinal tract imaging. Radiopharmaceutical is injected intravenouslyingested, and images are acquired after a certain time period delay called ‘uptake time’. The uptake time and scan dura- tion is dependent upon the half life of the radionuclide and the study being performed. E.g., 2-3 hours for a Technetium-99m labelled DMSA [99mTc]Tc- DMSA renal scan anterior and posterior views</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>2D imaging technique. Typically, anterior and posterior views. renal scan compared to 4-6 hours for an Iodine-123 thyroid uptake scan. Oblique views - depend- ing on clinical indication. Static imaging is used to gain informa- tion about the organ of interest based on size, morphology, intensity and position of radiopharmaceutical uptake. Commonly used applications include bone, kidneys, thyroid, hepatobiliary and gastrointestinal tract imaging. Radiopharmaceutical is injected intravenouslyingested, and images are acquired after a certain time period delay called ‘uptake time’. The uptake time and scan dura- tion is dependent upon the half life of the radionuclide and the study being performed. E.g., 2-3 hours for a Technetium-99m labelled DMSA [99mTc]Tc- DMSA renal scan anterior and posterior views</p>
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
      <p>Distribution of radiopharmaceuticals change with time due to their inherent properties. Time interval between frames var- ies between different studies. Images are usually acquired immediately post injection with series of frames over time. Functional assessment of a system is provided based on radiopharmaceutical distribution over time. [99mTc]Tc-MAG3 Renogram</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Distribution of radiopharmaceuticals change with time due to their inherent properties. Time interval between frames var- ies between different studies. Images are usually acquired immediately post injection with series of frames over time. Functional assessment of a system is provided based on radiopharmaceutical distribution over time. [99mTc]Tc-MAG3 Renogram</p>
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
      <p>SPECT and SPECTCT Imaging Single photon emission com- puted tomography (SPECT) is an extension of conventional gamma camera imaging. Typically, two gamma camera heads rotate around the patient on a gantry acquiring a series of planar images which are reconstructed into 3D images. Computed Tomography (CT) images may be acquired alongside SPECT. These permit attenuation correction and localisation of sites of radiotracer uptake in the body. Schematic diagram of SPECT scanner</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>SPECT and SPECTCT Imaging Single photon emission com- puted tomography (SPECT) is an extension of conventional gamma camera imaging. Typically, two gamma camera heads rotate around the patient on a gantry acquiring a series of planar images which are reconstructed into 3D images. Cắt lớp vi tính (CT) (CT) images may be acquired alongside SPECT. These permit suy giảm chùm tia / tỷ trọng correction and localisation of sites of radiotracer uptake in the body. Schematic diagram of SPECT scanner</p>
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
      <p>Commonly used applications include cardiac, bone, parathyroid, pulmonary, and brain imaging. Figure 7 demonstrates normal radiopharmaceutical distribution in a VQ SPECT scan. VentilationPerfusion (VQ) SPECT</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Commonly used applications include Tim mạch, bone, parathyroid, pulmonary, and brain imaging. Figure 7 demonstrates normal radiopharmaceutical distribution in a VQ SPECT scan. VentilationPerfusion (VQ) SPECT</p>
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
      <p>Comparison of SPECT and Planar Imaging Poorer contrast and spatial resolution compared to SPECT Better contrast and spatial resolution compared to planar Use gamma emitting radionuclide Use gamma emitting radionuclide Generally shorter image acquisition times depending on study type Longer image acquisition times Poorer localisation compared to SPECT(2D) Localisation at depth as a tomographic technique (3D) Comparison of SPECT and Planar Imaging</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Comparison of SPECT and Planar Imaging Poorer contrast and spatial resolution compared to SPECT Better contrast and spatial resolution compared to planar Use gamma emitting radionuclide Use gamma emitting radionuclide Generally shorter image acquisition times depending on study type Longer image acquisition times Poorer localisation compared to SPECT(2D) Localisation at depth as a tomographic technique (3D) Comparison of SPECT and Planar Imaging</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge 36 years old female patient presents with clinical and biochemical symptoms of hyperthyroidism. As part of the investigation, she had a [99mTc]Tc-pertechnetate thyroid scan (see Figure 55). What diagnosis is demonstrated in the study? □Toxic multinodular goitre ​ □Autonomous toxic nodule □Subacute thyroiditis [99mTc]Tc Thyroid scan</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge 36 years old female patient presents with clinical and biochemical symptoms of hyperthyroidism. As part of the investigation, she had a [99mTc]Tc-pertechnetate thyroid scan (see Figure 55). What diagnosis is demonstrated in the study? □Toxic multinodular goitre ​ □Autonomous toxic nodule □Subacute thyroiditis [99mTc]Tc Thyroid scan
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge 36 years old female patient presents with clinical and biochemical symptoms of hyperthyroidism. As part of the investigation, she had a [99mTc]Tc-pertechnetate thyroid scan (see Figure 55). What diagnosis is demonstrated in the study? □Toxic multinodular goitre ​ █Autonomous toxic nodule □Subacute thyroiditis There is a rounded, focal tracer activity centred on the mid right lobe of the thyroid. Appearances are keeping with autonomous nodule in the right lobe of the thyroid. [99mTc]Tc Thyroid scan</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge 36 years old female patient presents with clinical and biochemical symptoms of hyperthyroidism. As part of the investigation, she had a [99mTc]Tc-pertechnetate thyroid scan (see Figure 55). What diagnosis is demonstrated in the study? □Toxic multinodular goitre ​ █Autonomous toxic nodule □Subacute thyroiditis There is a rounded, focal tracer activity centred on the mid right lobe of the thyroid. Appearances are keeping with autonomous nodule in the right lobe of the thyroid. [99mTc]Tc Thyroid scan
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following is an indication for renal DMSA? □Assessment of renal scarring​ □Calculation of e-GFR □Identify renal obstruction □Corticomedullary differentiation</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following is an indication for renal DMSA? □Assessment of renal scarring​ □Calculation of e-GFR □Identify renal obstruction □Corticomedullary differentiation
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
    id: "post-giao-trinh-esr-thuoc-can-quang-doi-quang-tu",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Thuốc Cản Quang & Thuốc Đối Quang Từ (Contrast Agents)",
    slug: "giao-trinh-esr-thuoc-can-quang-doi-quang-tu",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Johannes Fröhlich, Gabriella Hänggi et al. (ESR Contrast Media Safety Committee)",
    categories: ['Thuốc cản quang', 'An toàn bức xạ', 'Tổng hợp', 'ESR'],
    categorySlugs: ['thuoc-can-quang', 'an-toan-buc-xa', 'tong-hop', 'esr'],
    modality: "Tổng hợp",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-thuoc-can-quang-doi-quang-tu/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-thuoc-can-quang-doi-quang-tu/ESR_Contrast Agents.pdf",
    excerpt: "Cẩm nang toàn diện về thuốc cản quang I-ốt và thuốc đối quang từ Gadolinium (GBCA) từ ESR: Phân loại theo áp lực thẩm thấu và điện tích, dược động học, cơ chế tăng cường tương phản mô, phác đồ dự phòng và xử trí sốc phản vệ, đánh giá chức năng thận (eGFR), tổn thương thận do thuốc cản quang (PC-AKI/CI-AKI) và xơ hóa hệ thống do thận (NSF).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Thuốc Cản Quang & Thuốc Đối Quang Từ (Contrast Agents).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1950,
    readTime: "70 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Thuốc cản quang', 'An toàn bức xạ', 'Tổng hợp', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Thuốc Cản Quang & Thuốc Đối Quang Từ (Contrast Agents)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Contrast Agents in Diagnostic Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Johannes Fröhlich, Gabriella Hänggi et al. (ESR Contrast Media Safety Committee)<br>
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
      <a href="/posts/giao-trinh-esr-thuoc-can-quang-doi-quang-tu/ESR_Contrast Agents.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Contrast Agents.pdf)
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

      <li><strong>ESR Core:</strong> Which factors are associated with an increased risk for adverse effects using RCM?</li>
      <li><strong>ESR Core:</strong> □Radiographic imaging of the gastrointestinal tract using barium sulfate suspension</li>
      <li><strong>ESR Core:</strong> □Intravenous administration of high osmolality RCM</li>
      <li><strong>ESR Core:</strong> □Intravenous cholangiographic contrast media to patients with an undelaying thyroid disorder</li>
      <li><strong>ESR Core:</strong> □Intravenous administration of high viscosity RCM</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Which factors are liên quan chặt chẽ với an increased risk for adverse effects using RCM?</li>
      <li><strong>Trọng tâm lâm sàng:</strong> □Radiographic imaging of the gastrointestinal tract using barium sulfate suspension</li>
      <li><strong>Trọng tâm lâm sàng:</strong> □Intravenous administration of high osmolality RCM</li>
      <li><strong>Trọng tâm lâm sàng:</strong> □Intravenous cholangiographic contrast media to patients with an undelaying thyroid disorder</li>
      <li><strong>Trọng tâm lâm sàng:</strong> □Intravenous administration of high viscosity RCM</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Contrast</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Agents</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Contrast Agents</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• X-Ray Contrast Media</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• (RCM)</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Magnetic Resonance</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Ultrasound Contrast</span>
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
      <p>Blood Pool Agents Organ-specific Gd-Based Contrast Agents Tissue Specific Reticuloendothelial and Lymph Node Agents Direct MR Arthrography Adverse Reactions Nephrogenic System Fibrosis (NSF) Gadolinium Retention in the Brain Safety Recommendation Contrast Agents X-Ray Contrast Media (RCM) Intravenous RCM Injection Intraarterial RCM Injection Oral and Rectal RCM Applications Adverse Reactions to RCM Positive RCM Negative RCM Iodinated RCM Acute Adverse Reactions Delayed Adverse Reactions Thyrotoxicosis Renal Adverse Reactions Extravasation Magnetic Resonance Contrast Agents Oily Lipophilic Iodinated RCM Water Soluble Hydrophilic RCM Gallbladder-Specific RCM Physicochemical Properties of Iodinated RCM Ultrasound Contrast Agents Microbubbles Ultrasound Echo Enhancement by Microbubbles Biodistribution and Elimination Administration of Ultrasound Contrast Agents Indications Iodine Concentration Osmolality Viscosity Hydrophilicity Pharmacokinetics of Iodinated RCM Paramagnetic Contrast Agents Gadolinium-Based Contrast Agents Structure of the Gd Complexes Stability of the Gd Complexes Transmetallation Biodistribution Superparamagnetic Contrast Agents Indications Two-Compartment Model Pharmacokinetics and Imaging Opacification modes of RCM Cardivascular Imaging Vascular Imaging Liver Lesions Further Indications Adverse Reactions Direct Luminal Filling Functional organ Imaging Parenchymal Enhancement Angiography Indications of RCM Take-Home Messages References Test Your Knowledge Non-specific Extracellular Contrast Agents</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Blood Pool Agents Organ-specific Gd-Based Thuốc cản quang / Thuốc đối quang từ Tissue Specific Reticuloendothelial and Lymph Node Agents Direct MR Arthrography Adverse Reactions Nephrogenic System Fibrosis (NSF) Gadolinium Retention in the Brain Safety Recommendation Thuốc cản quang / Thuốc đối quang từ Tia X Contrast Media (RCM) Intravenous RCM Injection Intraarterial RCM Injection Oral and Rectal RCM Applications Adverse Reactions to RCM Positive RCM Negative RCM Iodinated RCM Acute Adverse Reactions Delayed Adverse Reactions Thyrotoxicosis Renal Adverse Reactions Extravasation Magnetic Resonance Thuốc cản quang / Thuốc đối quang từ Oily Lipophilic Iodinated RCM Water Soluble Hydrophilic RCM Gallbladder-Specific RCM Physicochemical Properties of Iodinated RCM Siêu âm Thuốc cản quang / Thuốc đối quang từ Microbubbles Siêu âm Echo Enhancement by Microbubbles Biodistribution and Elimination Administration of Siêu âm Thuốc cản quang / Thuốc đối quang từ Indications Iodine Concentration Osmolality Viscosity Hydrophilicity Pharmacokinetics of Iodinated RCM Paramagnetic Thuốc cản quang / Thuốc đối quang từ Gadolinium-Based Thuốc cản quang / Thuốc đối quang từ Structure of the Gd Complexes Stability of the Gd Complexes Transmetallation Biodistribution Superparamagnetic Thuốc cản quang / Thuốc đối quang từ Indications Two-Compartment Model Pharmacokinetics and Imaging Opacification modes of RCM Cardivascular Imaging Mạch máu Imaging Gan Lesions Further Indications Adverse Reactions Direct Luminal Filling Functional organ Imaging Parenchymal Enhancement Angiography Indications of RCM Take-Home Messages References Test Your Knowledge Non-specific Extracellular Thuốc cản quang / Thuốc đối quang từ</p>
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
      <p>Contrast Agents Contrast agents are used to improve visualisa- tion of an organ, tissue, or pathologic condition in diagnostic imaging by altering the attenuation of X-rays or by changing the response to the applied electromagnetic or ultrasound energy. They are substances used for diagnostic purposes only, with- out any pharmacodynamic activity, and are gen- erally eliminated rapidly without metabolisation. Brain MR-image pre- contrast (A) and after iv. administration of contrast (B).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Thuốc cản quang / Thuốc đối quang từ Thuốc cản quang / Thuốc đối quang từ are used to improve visualisa- tion of an organ, tissue, or pathologic condition in diagnostic imaging by altering the suy giảm chùm tia / tỷ trọng of X-rays or by changing the response to the applied electromagnetic or Siêu âm energy. They are substances used for diagnostic purposes only, with- out any pharmacodynamic activity, and are gen- erally eliminated rapidly without metabolisation. Brain MR-image pre- contrast (A) and after iv. administration of contrast (B).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 3 (Trang 10)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Contrast Agents Classification X-ray contrast media, also called radiographic contrast media (RCM), enhance image contrast by locally inducing a change in X-ray absorptivity, which can be stronger (positive RCM) or weaker (negative RCM) than in the adjacent normal tissue. Substances with a high radiodensity, contain- ing atoms with a high atomic number such as Barium (56Ba2+), Iodine (53I-) or gadolin- ium (64Gd3+) (off-label), lead to enhanced absorption of X-rays. Substances with a low density, such as CO2, Xe and air, lead to reduced absorption of X-rays. Air in the lungs appears black because of less absorption of the X-rays: negative contrast. Positive contrast due to the bones.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Thuốc cản quang / Thuốc đối quang từ Classification Tia X contrast media, also called radiographic contrast media (RCM), enhance image contrast by locally inducing a change in Tia X absorptivity, which can be stronger (positive RCM) or weaker (negative RCM) than in the adjacent normal tissue. Substances with a high radiodensity, contain- ing atoms with a high atomic number such as Barium (56Ba2+), Iodine (53I-) or gadolin- ium (64Gd3+) (off-label), lead to enhanced absorption of X-rays. Substances with a low density, such as CO2, Xe and air, lead to reduced absorption of X-rays. Air in the lungs appears black because of less absorption of the X-rays: negative contrast. Positive contrast due to the bones.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Contrast Agents Iodinated RCM Iodinated RCM are available as water soluble, hydrophilic RCM or as oily, lipophilic RCM. Oily, Lipophilic Iodinated RCM Lipiodol is an oily lipophilic iodinated RCM, which is made of poppy seed oil whose unsatu- rated fatty acids were substituted with iodine. It is used for visualisation of fine structures in: direct lymphography (imag- ing of the lymphatic system) transarterial chemoembolisation of hepa- tocellular carcinoma (Fig. 4) some countries for hysterosalpingogra- phy (to determine tubal patency) Control CT image obtained after transarterial chemoembolisation of a hepatocellular carcinoma (HCC) with DoxorubicineLipiodol and portal vein embolisation with Lipiodolbucrylate (to induce left liver lobe hypertrophy). Residual Lipiodol in HCC (red arrow) and in the embolised portal branches (yellow arrows). Image courtesy: Christoph Becker, MD, University of Geneva.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Thuốc cản quang / Thuốc đối quang từ Iodinated RCM Iodinated RCM are available as water soluble, hydrophilic RCM or as oily, lipophilic RCM. Oily, Lipophilic Iodinated RCM Lipiodol is an oily lipophilic iodinated RCM, which is made of poppy seed oil whose unsatu- rated fatty acids were substituted with iodine. It is used for visualisation of fine structures in: direct lymphography (imag- ing of the lymphatic system) transarterial chemoembolisation of hepa- tocellular carcinoma (Fig. 4) some countries for hysterosalpingogra- phy (to determine tubal patency) Control CT image obtained after transarterial chemoembolisation of a hepatocellular carcinoma (HCC) with DoxorubicineLipiodol and portal vein embolisation with Lipiodolbucrylate (to induce left Gan lobe hypertrophy). Residual Lipiodol in HCC (red arrow) and in the embolised portal branches (yellow arrows). Image courtesy: Christoph Becker, MD, University of Geneva.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Positive RCM Negative RCM CO2, air, xenon Barium sulfate Iodinated RCM Water soluble, hydrophilic RCM Gall bladder specific RCM Cholegraphics Nephrotropic RCM Uro-Angiographics Non-ionic Low-osmolal Non-ionic Low-osmolal Classification of X-ray contrast media.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Positive RCM Negative RCM CO2, air, xenon Barium sulfate Iodinated RCM Water soluble, hydrophilic RCM Gall bladder specific RCM Cholegraphics Nephrotropic RCM Uro-Angiographics Non-ionic Low-osmolal Non-ionic Low-osmolal Classification of Tia X contrast media.</p>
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
      <p>Contrast Agents Water Soluble, Hydrophilic Iodinated RCM The water soluble, hydrophilic RCM comprise nephrotropic RCM, which are employed for uro-an- giographics, and gallbladder specific RCM, which were used for intravenous cholangiography. Structure of Water soluble, Iodinated RCM The basic structure of water-soluble iodinated RCM is a benzene ring, which is symmetrically substi- tuted with three covalently bound iodine atoms: the presence of three iodine atoms in one mol- ecule provides a high X-ray absorptivity with correspondingly high contrast density the covalent binding ensures a strong chem- ical bond of iodine and thus reduces the risk of toxic effects from released free iodide the remaining three, non-iodinated carbons of the benzene ring are substituted with respec- tive chemical side-groups R1, R2 and R3 Basic structure of iodinated RCM.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Thuốc cản quang / Thuốc đối quang từ Water Soluble, Hydrophilic Iodinated RCM The water soluble, hydrophilic RCM comprise nephrotropic RCM, which are employed for uro-an- giographics, and gallbladder specific RCM, which were used for intravenous cholangiography. Structure of Water soluble, Iodinated RCM The basic structure of water-soluble iodinated RCM is a benzene ring, which is symmetrically substi- tuted with three covalently bound iodine atoms: the presence of three iodine atoms in one mol- ecule provides a high Tia X absorptivity with correspondingly high contrast density the covalent binding ensures a strong chem- ical bond of iodine and thus reduces the risk of toxic effects from released free iodide the remaining three, non-iodinated carbons of the benzene ring are substituted with respec- tive chemical side-groups R1, R2 and R3 Basic structure of iodinated RCM.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Contrast Agents Classification of the Nephrotropic RCM Two major chemical variations, namely, monomeric versus dimeric and ionic ver- sus non-ionic, result in four classes of RCM (Fig. 7): Ionic monomeric RCM: one triiodinated ben- zene ring with a carboxylate functional group (-COO-) in one of the substituent groups Non-ionic monomeric RCM: one triiodin- ated benzene ring without -COO- functional group, e.g., having an amide (-CO-NH-R) group instead of the -COO- functional group Ionic dimeric RCM: two triiodinated benzene rings linked by an organic bridging group with at least one carboxylate functional group (-COO-) in one of the substituent groups (not marketed anymore). Non-ionic dimeric RCM: two triiodinated benzene rings without -COO- functional group, e.g., having an amide (-CO-NH-R) group instead of the -COO- func- tional group, linked by an organic bridging group</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Thuốc cản quang / Thuốc đối quang từ Classification of the Nephrotropic RCM Two major chemical variations, namely, monomeric versus dimeric and ionic ver- sus non-ionic, result in four classes of RCM (Fig. 7): Ionic monomeric RCM: one triiodinated ben- zene ring with a carboxylate functional group (-COO-) in one of the substituent groups Non-ionic monomeric RCM: one triiodin- ated benzene ring without -COO- functional group, e.g., having an amide (-CO-NH-R) group instead of the -COO- functional group Ionic dimeric RCM: two triiodinated benzene rings linked by an organic bridging group with at least one carboxylate functional group (-COO-) in one of the substituent groups (not marketed anymore). Non-ionic dimeric RCM: two triiodinated benzene rings without -COO- functional group, e.g., having an amide (-CO-NH-R) group instead of the -COO- func- tional group, linked by an organic bridging group</p>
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
      <p>&gt;•&lt; Ionic monomeric high osmolar RCA Ionic dimeric low osmolar RCA Non-ionic low osmolar monomeric RCA Non-ionic isoosmotic dimeric RCA Structure of the 4 classes of nephrotropic RCM.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Ionic monomeric high osmolar RCA Ionic dimeric low osmolar RCA Non-ionic low osmolar monomeric RCA Non-ionic isoosmotic dimeric RCA Structure of the 4 classes of nephrotropic RCM.</p>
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
      <p>&gt;•&lt; Contrast Agents Ionic contrast agent – once dissolved, there‘s a dissociation into an anion and cation in the aqueous solution. In the ionic RCM, the presence of a carboxylate group contributes to a net negative charge to the molecule, which is made available in neutral form, usually as a salt of sodium, calcium or methylglucamine cations. The other substituents may further improve water solubility, influence the pharmacokinet- ics and safety properties, defining the elimination pathway, protein binding andor tolerability. The dissociation into negative and positive ions in ionic RCM ensures water solubility, while in non-ionic RCM any polar groups of the sub- stituents R1, R2 and R3, particularly hydroxyl groups, are responsible for the water solubility.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Thuốc cản quang / Thuốc đối quang từ Ionic contrast agent – once dissolved, there‘s a dissociation into an anion and cation in the aqueous solution. In the ionic RCM, the presence of a carboxylate group contributes to a net negative charge to the molecule, which is made available in neutral form, usually as a salt of sodium, calcium or methylglucamine cations. The other substituents may further improve water solubility, influence the pharmacokinet- ics and safety properties, defining the elimination pathway, protein binding andor tolerability. The dissociation into negative and positive ions in ionic RCM ensures water solubility, while in non-ionic RCM any polar groups of the sub- stituents R1, R2 and R3, particularly hydroxyl groups, are responsible for the water solubility.</p>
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
      <p>&gt;•&lt; Contrast Agents Gallbladder Specific RCM An intravenous gallbladder specific RCM available as a salt of meglumine has a dimeric structure with two triiodinated benzene rings linked by an organic bridging group. This cholegraphic RCM comprises a carbox- ylate functional group at each benzene ring with no further side chains. The unsubstituted position in each benzene ring promotes plasma protein binding and a delayed glomerular filtration leading to excretion in the bile without chemically modifying the molecule. However, the cholegraphic RCM have shown a higher incidence of adverse effects than the nephrotropic explaining the non-availability of these RCMs. Structure of the gallbladder specific RCM.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Thuốc cản quang / Thuốc đối quang từ Gallbladder Specific RCM An intravenous gallbladder specific RCM available as a salt of meglumine has a dimeric structure with two triiodinated benzene rings linked by an organic bridging group. This cholegraphic RCM comprises a carbox- ylate functional group at each benzene ring with no further side chains. The unsubstituted position in each benzene ring promotes plasma protein binding and a delayed glomerular filtration leading to excretion in the bile without chemically modifying the molecule. However, the cholegraphic RCM have shown a higher incidence of adverse effects than the nephrotropic explaining the non-availability of these RCMs. Structure of the gallbladder specific RCM.</p>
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
      <p>Contrast Agents Physicochemical Properties of Iodinated RCM The most important physicochemical properties of iodinated RCM which affect clini- cal practice are iodine concentration, osmolality, viscosity and hydrophilicity. The contrast enhancement is directly related to the local iodine concentration in the tissue. Intravenous iodinated RCM are available in con- centrations from 200 to 400 mg of iodine per millilitre of the contrast solution, with a dosage of 300 mgml being clinically used in most cases. The choice of the appropriate iodine concen- tration depends on the type of investigation, the disease and the diagnostic device used. Example of a iodinated contrast agent: 300 mgmL = 30% of iodine.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Thuốc cản quang / Thuốc đối quang từ Physicochemical Properties of Iodinated RCM The most important physicochemical properties of iodinated RCM which affect clini- cal practice are iodine concentration, osmolality, viscosity and hydrophilicity. The contrast enhancement is directly related to the local iodine concentration in the tissue. Intravenous iodinated RCM are available in con- centrations from 200 to 400 mg of iodine per millilitre of the contrast solution, with a dosage of 300 mgml being clinically used in most cases. The choice of the appropriate iodine concen- tration depends on the type of investigation, the disease and the diagnostic device used. Example of a iodinated contrast agent: 300 mgmL = 30% of iodine.</p>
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
      <p>Contrast Agents Osmolality Osmolality is a measure of the number of dis- solved active particles per kilogram of solvent, i.e., water, expressed in mOsmkg H2O at 20°C. For a given iodinated RCM, osmolality increases linearly with iodine concentration. The osmolality of blood is 300 mOsmkg H2O, and the osmolality of the pain threshold is 600 mOsmkg H2O. &gt;•&lt; High-osmolality agents include ionic monomers, which for every 3 iodine atoms generate 2 solute particles; with the resultant osmolality being 5-8 times that of blood. Low-osmolality agents include ionic dimers and non-ionic monomers, which for every 3 iodine atoms generate 1 solute particle; with the resultant osmolality being 1-3 times that of blood. Iso-osmolal agents include non-ionic dimers, which for every 6 iodine atoms generate 1 solute particle; with the resultant osmolality being approximately equal to that of blood. Osmolality as function of the iodine concentration. Osmolality, e.g., influences the pain sensation of the patient.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Thuốc cản quang / Thuốc đối quang từ Osmolality Osmolality is a measure of the number of dis- solved active particles per kilogram of solvent, i.e., water, expressed in mOsmkg H2O at 20°C. For a given iodinated RCM, osmolality increases linearly with iodine concentration. The osmolality of blood is 300 mOsmkg H2O, and the osmolality of the pain threshold is 600 mOsmkg H2O. &gt;•&lt; High-osmolality agents include ionic monomers, which for every 3 iodine atoms generate 2 solute particles; with the resultant osmolality being 5-8 times that of blood. Low-osmolality agents include ionic dimers and non-ionic monomers, which for every 3 iodine atoms generate 1 solute particle; with the resultant osmolality being 1-3 times that of blood. Iso-osmolal agents include non-ionic dimers, which for every 6 iodine atoms generate 1 solute particle; with the resultant osmolality being approximately equal to that of blood. Osmolality as function of the iodine concentration. Osmolality, e.g., influences the pain sensation of the patient.</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following are risk factors for developing a nephrogenic systemic fibrosis after administration of a gadolinium-based contrast agent? □Impaired renal function with a glomerular filtration rate of eGFR &lt; 15 mlmin1.73 m2 □Patients suffering from a hepatic disease □Administration of a linear gadolinium contrast agent □Patients with elevated blood levels of iron □Application of superparamagnetic iron oxide particles</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following are risk factors for developing a nephrogenic systemic fibrosis after administration of a gadolinium-based contrast agent? □Impaired renal function with a glomerular filtration rate of eGFR &lt; 15 mlmin1.73 m2 □Patients suffering from a hepatic disease □Administration of a linear gadolinium contrast agent □Patients with elevated blood levels of iron □Application of superparamagnetic iron oxide particles
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following are risk factors for developing a nephrogenic systemic fibrosis after administration of a gadolinium-based contrast agent? █Impaired renal function with a glomerular filtration rate of eGFR &lt; 15 mlmin1.73 m2 □Patients suffering from a hepatic disease █Administration of a linear gadolinium contrast agent █Patients with elevated blood levels of iron □Application of superparamagnetic iron oxide particles</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of the following are risk factors for developing a nephrogenic systemic fibrosis after administration of a gadolinium-based contrast agent? █Impaired renal function with a glomerular filtration rate of eGFR &lt; 15 mlmin1.73 m2 □Patients suffering from a hepatic disease █Administration of a linear gadolinium contrast agent █Patients with elevated blood levels of iron □Application of superparamagnetic iron oxide particles
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE What are the recommendations of the European Medicines Agency (EMA) about the use of gadolinium-based CAs regarding the risk of developing nephrogenic systemic fibrosis? □The use of all linear gadolinium- based complexes is suspended □The use of macrocyclic ionic gadolinium-based complexes is restricted to hepato-biliary imaging □The use of linear non-ionic gadolinium- based complexes is suspended □The use of linear ionic gadolinium-based complexes is restricted to hepato-biliary imaging and arthrography, respectively</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE What are the recommendations of the European Medicines Agency (EMA) about the use of gadolinium-based CAs regarding the risk of developing nephrogenic systemic fibrosis? □The use of all linear gadolinium- based complexes is suspended □The use of macrocyclic ionic gadolinium-based complexes is restricted to hepato-biliary imaging □The use of linear non-ionic gadolinium- based complexes is suspended □The use of linear ionic gadolinium-based complexes is restricted to hepato-biliary imaging and arthrography, respectively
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
    id: "post-giao-trinh-esr-sinh-hoc-buc-xa-va-an-toan-buc-xa",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Sinh Học Bức Xạ & An Toàn Bức Xạ (Radiation Protection)",
    slug: "giao-trinh-esr-sinh-hoc-buc-xa-va-an-toan-buc-xa",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Marta Sans Merce, Mélanie Patonnier et al. (ESR Radiation Protection Subcommittee)",
    categories: ['An toàn bức xạ', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu'],
    categorySlugs: ['an-toan-buc-xa', 'tong-hop', 'esr', 'giao-trinh-chau-au'],
    modality: "Tổng hợp",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-sinh-hoc-buc-xa-va-an-toan-buc-xa/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-sinh-hoc-buc-xa-va-an-toan-buc-xa/ESR_Principles of Radiation Biology and Radiation Protection.pdf",
    excerpt: "Quy chuẩn an toàn bức xạ quốc tế của ESR: Tương tác bức xạ ion hóa ở cấp độ tế bào và phân tử ADN, tác ứng định lượng (hiệu ứng tất định vs. ngẫu nhiên), các đơn vị đo liều (Gy, Sv, mSv), nguyên tắc ALARA, các biện pháp che chắn bảo vệ bệnh nhân và nhân viên y tế, an toàn bức xạ cho phụ nữ có thai và bệnh nhi.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Sinh Học Bức Xạ & An Toàn Bức Xạ (Radiation Protection).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1540,
    readTime: "55 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['An toàn bức xạ', 'Tổng hợp', 'ESR', 'Giáo trình Châu Âu', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Sinh Học Bức Xạ & An Toàn Bức Xạ (Radiation Protection)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Principles of Radiation Biology and Radiation Protection
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Marta Sans Merce, Mélanie Patonnier et al. (ESR Radiation Protection Subcommittee)<br>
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
      <a href="/posts/giao-trinh-esr-sinh-hoc-buc-xa-va-an-toan-buc-xa/ESR_Principles of Radiation Biology and Radiation Protection.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Principles of Radiation Biology and Radiation Protection.pdf)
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

      <li><strong>ESR Core:</strong> Principles of Radiation Biology and Radiation Protection Diagnostic Reference Levels (DRL) are an essential part of ensuring patient safety in medical imaging. They help prevent unnecessary radiation exposure by providing a benchmark for the typical dose used in common diagnostic procedures, encouraging continuous optimisation of imaging practices.</li>
      <li><strong>ESR Core:</strong> generic for a col- lective of patients</li>
      <li><strong>ESR Core:</strong> anatomical region specific</li>
      <li><strong>ESR Core:</strong> a limit between good and bad practice</li>
      <li><strong>ESR Core:</strong> intended to be applied to individual patients and individ- ual examinations</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Principles of Sinh học bức xạ and An toàn bức xạ Diagnostic Reference Levels (DRL) are an essential part of ensuring patient safety in medical imaging. They help prevent unnecessary radiation exposure by providing a benchmark for the typical dose used in common diagnostic procedures, encouraging continuous optimisation of imaging practices.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> generic for a col- lective of patients</li>
      <li><strong>Trọng tâm lâm sàng:</strong> anatomical region specific</li>
      <li><strong>Trọng tâm lâm sàng:</strong> a limit between good and bad practice</li>
      <li><strong>Trọng tâm lâm sàng:</strong> intended to be applied to individual patients and individ- ual examinations</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Ionising Radiation</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Dose Quantification</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Effects on the</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Human Body</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Sources of Exposure</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• and Order of Magnitude</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Radiation Protection</span>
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
      <p>Principles of Radiation Biology and Radiation Protection Credits Most figures and part of the text included in this eBook chapter are based on an e-learning module that was produced by the the teams of Radiation Protection and Medical Physics of the Geneva University Hospitals (Hôpitaux Universitaires de Genève, HUG, Geneva, Switzerland), the Lausanne University Hospital (Centre Hospitalier Universitaire Vaudois, CHUV, Lausanne, Switzerland) and the University Hospital Zurich (Universitätsspital Zürich, USZ, Zürich, Switzerland). The illustrations for the above-mentioned e-learning module were created by Rosaria Marraffino (Rosaria Marraffino, Learning and Communication for e-learning). The illustrations for the current e-Book chapter were adapted with the permission of all three university hospitals and of Mrs Rosaria Marraffino. https:www.hug.chhttps:www.chuv.chfrchuv-home https:www.usz.chcontact@rosariamarraffino.com</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Credits Most figures and part of the text included in this eBook chapter are based on an e-learning module that was produced by the the teams of An toàn bức xạ and Medical Physics of the Geneva University Hospitals (Hôpitaux Universitaires de Genève, HUG, Geneva, Switzerland), the Lausanne University Hospital (Centre Hospitalier Universitaire Vaudois, CHUV, Lausanne, Switzerland) and the University Hospital Zurich (Universitätsspital Zürich, USZ, Zürich, Switzerland). The illustrations for the above-mentioned e-learning module were created by Rosaria Marraffino (Rosaria Marraffino, Learning and Communication for e-learning). The illustrations for the current e-Book chapter were adapted with the permission of all three university hospitals and of Mrs Rosaria Marraffino. https:www.hug.chhttps:www.chuv.chfrchuv-home https:www.usz.chcontact@rosariamarraffino.com</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 2 (Trang 7)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Principles of Radiation Biology and Radiation Protection Chapter Outline Sources of Exposure and Order of Magnitude Sources of Radiation Exposure Global Medical Radiation Exposure Examples of Effective Radiation Doses for Different Imaging Modalities in Adults Order of Magnitude Constituents of Matter Electromagnetic Waves (EMW) Ionising Process Tyes of Ionising Radiation Radiation Protection Principles Dose Quantification Scientific Background, Doctrine, Standards and Legislation Justification Absorbed Dose (D) Equivalent Dose (H) Effective Dose (E) Absorbed Dose, Equivalent Dose and Effective Dose Three Levels of Justification Effects on the Human Body Interactions of Ionising Radiation With the Cell Effects of Radiation Exposure Characteristics of Radiation Effects Stochastic Effects Professionally Exposed Personnel The Linear Non-Threshold Model Lifetime Attributable Risk Deterministic Effects In Utero Exposure Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Chapter Outline Sources of Exposure and Order of Magnitude Sources of Radiation Exposure Global Medical Radiation Exposure Examples of Effective Radiation Doses for Different Imaging Modalities in Adults Order of Magnitude Constituents of Matter Electromagnetic Waves (EMW) Ionising Process Tyes of Ionising Radiation An toàn bức xạ Principles Dose Quantification Scientific Background, Doctrine, Standards and Legislation Justification Absorbed Dose (D) Equivalent Dose (H) Effective Dose (E) Absorbed Dose, Equivalent Dose and Effective Dose Three Levels of Justification Effects on the Human Body Interactions of Ionising Radiation With the Cell Effects of Radiation Exposure Characteristics of Radiation Effects Stochastic Effects Professionally Exposed Personnel The Linear Non-Threshold Model Lifetime Attributable Risk Deterministic Effects In Utero Exposure Test Your Knowledge</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Constituents of Matter Matter is composed of molecules, which form solids, liquids or gases. Molecules are composed of atoms. Atoms are the smallest units of matter that retain all chemical properties of an element. Atoms consist of protons (positive charge, +1) and neutrons (no charge) located in the nucleus and electrons (negative charge, -1) located on orbitals surrounding the nucleus. Pro- tons and neutrons have about the same mass (1.67 × 10-24 grams), which is defined as one atomic mass unit (amu) or one Dalton. Atoms are electrically neutral. Quarks are subatomic particles without struc- ture, which make up protons and neutrons. Each proton and each neutron has 3 quarks.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Constituents of Matter Matter is composed of molecules, which form solids, liquids or gases. Molecules are composed of atoms. Atoms are the smallest units of matter that retain all chemical properties of an element. Atoms consist of protons (positive charge, +1) and neutrons (no charge) located in the nucleus and electrons (negative charge, -1) located on orbitals surrounding the nucleus. Pro- tons and neutrons have about the same mass (1.67 × 10-24 grams), which được định nghĩa là one atomic mass unit (amu) or one Dalton. Atoms are electrically neutral. Quarks are subatomic particles without struc- ture, which make up protons and neutrons. Each proton and each neutron has 3 quarks.</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Electromagnetic Waves (EMW) Electromagnetic waves (EMW) are a form of energy that travels through space at the speed of light. They consist of oscillating electric and magnetic fields that propagate perpendicular to each other and to the direc- tion of the wave&#x27;s travel. &gt; See eBook chapter on Conven- tional X-Ray Imaging. Common characteristics of EMW include their ability to travel through a vacuum, their speed (speed of light in a vacuum, c) and their wave-like properties, such as wavelength and frequency. The energy of these waves is directly proportional to their EMW cover a broad spectrum, including radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. X-rays are EMW produced in an X-ray tube. Wavelength = !&quot;##$ &amp;&#x27; ()*+, )- .0112 (0 4 566 66672!) &#x27;:#;1#-0&lt; Radiation = energy in motion. Electromagnetic radiation or “electromagnetic rays” (travel at the speed of light) must be distinguished from particulate matter radiation or “matter rays” (travel at less than speed of light). Spectrum of EMW. Image reproduced from https:commons. wikimedia.orgwikiFile: Electromagnetic- Spectrum.svg Matter rays include electrons, protons, alpha particles, neutrons.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Electromagnetic Waves (EMW) Electromagnetic waves (EMW) are a form of energy that travels through space at the speed of light. They consist of oscillating electric and magnetic fields that propagate perpendicular to each other and to the direc- tion of the wave&#x27;s travel. &gt; See eBook chapter on Conven- tional Tia X Imaging. Common characteristics of EMW include their ability to travel through a vacuum, their speed (speed of light in a vacuum, c) and their wave-like properties, such as wavelength and frequency. The energy of these waves is directly proportional to their EMW cover a broad spectrum, including radio waves, microwaves, infrared, visible light, ultraviolet, X-rays and gamma rays. X-rays are EMW produced in an Tia X tube. Wavelength = !&quot;##$ &amp;&#x27; ()*+, )- .0112 (0 4 566 66672!) &#x27;:#;1#-0&lt; Radiation = energy in motion. Electromagnetic radiation or “electromagnetic rays” (travel at the speed of light) must be distinguished from particulate matter radiation or “matter rays” (travel at less than speed of light). Spectrum of EMW. Image reproduced from https:commons. wikimedia.orgwikiFile: Electromagnetic- Spectrum.svg Matter rays include electrons, protons, alpha particles, neutrons.</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Ionising Process The ionising process is the process by which electrically neutral atoms are transformed into electrically charged atoms or molecules (= ions) by losing or by gaining electrons. During this process, the radiation loses its energy which it transmits to the matter. This energy, depos- ited by the electrons, will define the radiation dose. &gt; see next pages Radiation, e.g., X-rays and particles, is capable of tearing electrons out from atoms. ionisation particlewave</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Ionising Process The ionising process is the process by which electrically neutral atoms are transformed into electrically charged atoms or molecules (= ions) by losing or by gaining electrons. During this process, the radiation loses its energy which it transmits to the matter. This energy, depos- ited by the electrons, will define the radiation dose. &gt; see next pages Radiation, e.g., X-rays and particles, is capable of tearing electrons out from atoms. ionisation particlewave</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Types of Ionising Radiation A key difference among EMW is their ability to ion- ise atoms or molecules. This ability depends on the energy of the wave, which increases with frequency. do not have enough energy to cause ionisation and are considered non-Ionising radiation. Electromagnetic waves with higher frequencies, such as ultraviolet light, X-rays and gamma rays, have enough energy to ionise atoms and are called ionising radiation. Electromagnetic waves (EMW) → only part of the spectrum is capable of ionisation! In contrast, waves with lower frequencies, such as radio waves, microwaves and visible light,</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Types of Ionising Radiation A key difference among EMW is their ability to ion- ise atoms or molecules. This ability depends on the energy of the wave, which increases with frequency. do not have enough energy to cause ionisation and are considered non-Ionising radiation. Electromagnetic waves with higher frequencies, such as ultraviolet light, X-rays and gamma rays, have enough energy to ionise atoms and are called ionising radiation. Electromagnetic waves (EMW) → only part of the spectrum is capable of ionisation! In contrast, waves with lower frequencies, such as radio waves, microwaves and visible light,</p>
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
      <p>Alpha radiation: occurs during the radioactive decay (alpha decay) of some radionuclides, e.g., uranium 238, radium 226, polonium 210 which give off alpha par- ticles (= 2 protons + 2 neutrons, i.e., a doubly ionised helium atom). Alpha particles are slow and heavy, highly ionising (because of the double positive charge) and unable to travel very far (only a few cm in the air). They cannot penetrate the outer skin layers but can cause major cell damage if ingested in food or inhaled in air. Neutron radiation: free neutrons are produced by nuclear fission, which occurs in neutron rich and proton poor nuclei. Neutrons travel thousands of meters through air. They do not ionise atoms directly but being absorbed in a stable atom, the atom becomes more unstable. The unstable atom then emits ionising radiation (indirect ionisation). Particles capable of ionisation: Beta radiation: occurs during the radioactive decay in which an atomic nucleus emits a beta particle. Beta particles (= high-energy, high-speed elec- trons or positrons) are less ionising and can travel farther (a few meters in the air) than alpha par- ticles. They can penetrate the skin a few cm. Gamma radiation: a photon of energy (no mass, EMW) is emitted from an unstable nucleus. Photons can travel much farther than alpha and beta particles X-ray radiation: is produced by energy changes in an electron. X-rays (EMW) are produced in an X-ray tube. X-rays usually have lower energy than gamma radiation. Image reproduced from: https:commons.wikimedia.orgwikiFile:Penetrating_power_of_different_types_of_radiation_-_alpha,_beta,_ gamma_and_neutrons.svg</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Alpha radiation: occurs during the radioactive decay (alpha decay) of some radionuclides, e.g., uranium 238, radium 226, polonium 210 which give off alpha par- ticles (= 2 protons + 2 neutrons, i.e., a doubly ionised helium atom). Alpha particles are slow and heavy, highly ionising (because of the double positive charge) and unable to travel very far (only a few cm in the air). They cannot penetrate the outer skin layers but can cause major cell damage if ingested in food or inhaled in air. Neutron radiation: free neutrons are produced by nuclear fission, which occurs in neutron rich and proton poor nuclei. Neutrons travel thousands of meters through air. They do not ionise atoms directly but being absorbed in a stable atom, the atom becomes more unstable. The unstable atom then emits ionising radiation (indirect ionisation). Particles capable of ionisation: Beta radiation: occurs during the radioactive decay in which an atomic nucleus emits a beta particle. Beta particles (= high-energy, high-speed elec- trons or positrons) are less ionising and can travel farther (a few meters in the air) than alpha par- ticles. They can penetrate the skin a few cm. Gamma radiation: a photon of energy (no mass, EMW) is emitted from an unstable nucleus. Photons can travel much farther than alpha and beta particles Tia X radiation: is produced by energy changes in an electron. X-rays (EMW) are produced in an Tia X tube. X-rays usually have lower energy than gamma radiation. Image reproduced from: https:commons.wikimedia.orgwikiFile:Penetrating_power_of_different_types_of_radiation_-_alpha,_beta,_ gamma_and_neutrons.svg</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Absorbed Dose (D) The absorbed dose (D) is defined as the energy imparted by ionising radiation per unit mass of irradiated material. The absorbed dose is a measur- able quantity. The absorbed dose can be measured for all types of ionising radiation. 𝐷𝐷= !&quot;#$%&amp; &#x27;()) [+] [-%] The unit of the absorbed dose is the Gray [Gy] → 1 Gy = 1 Jkg. The absorbed dose describes the energy deposited into a volume of tissue anywhere in the body. It is used to assess the potential for biochemical changes in tissues.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Absorbed Dose (D) The absorbed dose (D) được định nghĩa là the energy imparted by ionising radiation per unit mass of irradiated material. The absorbed dose is a measur- able quantity. The absorbed dose can be measured for all types of ionising radiation. 𝐷𝐷= !&quot;#$%&amp; &#x27;()) [+] [-%] The unit of the absorbed dose is the Gray [Gy] → 1 Gy = 1 Jkg. The absorbed dose describes the energy deposited into a volume of tissue anywhere in the body. It is used to assess the potential for biochemical changes in tissues.</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Equivalent Dose (H) Not all types of radiation cause the same biologi- cal damage. The radiation weighting factor WR is the factor reflecting the relative effectiveness of the type of radiation in producing biological damage. TYPE OF RADIATION RADIATION WEIGHTING FACTOR W R The product of the absorbed dose by the radiation weight- ing factor WR is called the equivalent dose H. X-rays, gamma rays, beta particles 1 The unit of the equivalent dose is the Sievert [Sv] → 1 Sv = 1 Jkg. H takes the damaging prop- erties of different types of radiation into account. Alpha particles and multiple charged particles 20 *wR of neutrons is a continuous function of energy</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Equivalent Dose (H) Not all types of radiation cause the same biologi- cal damage. The radiation weighting factor WR is the factor reflecting the relative effectiveness of the type of radiation in producing biological damage. TYPE OF RADIATION RADIATION WEIGHTING FACTOR W R The product of the absorbed dose by the radiation weight- ing factor WR is called the equivalent dose H. X-rays, gamma rays, beta particles 1 The unit of the equivalent dose is the Sievert [Sv] → 1 Sv = 1 Jkg. H takes the damaging prop- erties of different types of radiation into account. Alpha particles and multiple charged particles 20 *wR of neutrons is a continuous function of energy</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Effective Dose (E) Not all tissues are equally sensi- tive to radiation. The tissue weighting factor WT reflects the pro- portion of the detriment from stochastic effects resulting from irradiation of that tissue compared to uniform whole-body irradiation. The WT were developed for a reference population of equal numbers of both gen- ders and a wide range of ages. Breast, Bone marrow, colon, lung, stomach, remainder* 0.12 The effective dose (E) is the sum of the prod- uct of the equivalent dose to each organ mul- tiplied with its weighting factor. Bladder, oesophagus, liver, thyroid 0.04 The unit of the effective dose is the Sievert [Sv]. Bone surface, brain, salivary gland, skin 0.01 E takes the radiosensitivity of different tis- sues into consideration. *shared by remainder tissues are adrenals, extrathoracic tissue, gallbladder, heart, kidneys, lymphatic nodes, muscle, oral mucosa, pancreas, prostate (male), small intestine, spleen, thymus, uteruscervix (female)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Effective Dose (E) Not all tissues are equally sensi- tive to radiation. The tissue weighting factor WT reflects the pro- portion of the detriment from stochastic effects resulting from irradiation of that tissue compared to uniform whole-body irradiation. The WT were developed for a reference population of equal numbers of both gen- ders and a wide range of ages. Tuyến vú, Bone marrow, colon, lung, stomach, remainder* 0.12 The effective dose (E) is the sum of the prod- uct of the equivalent dose to each organ mul- tiplied with its weighting factor. Bladder, oesophagus, Gan, thyroid 0.04 The unit of the effective dose is the Sievert [Sv]. Bone surface, brain, salivary gland, skin 0.01 E takes the radiosensitivity of different tis- sues into consideration. *shared by remainder tissues are adrenals, extrathoracic tissue, gallbladder, heart, kidneys, lymphatic nodes, muscle, oral mucosa, Tụy, prostate (male), small intestine, Lách, thymus, uteruscervix (female)</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Absorbed Dose, Equivalent Dose and Effective Dose Absorbed Dose D [Gy] Equivalent Dose H [Sv] Effective Dose E [Sv] Radiation weighting factor Tissueorgan weighting factor The absorbed dose is the energy absorbed per unit of mass. The equivalent dose is the product of the absorbed dose multiplied with the radiation weighting factor. The effective dose is the sum of the product of the equivalent dose to each organ multiplied with its weighting factor.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Absorbed Dose, Equivalent Dose and Effective Dose Absorbed Dose D [Gy] Equivalent Dose H [Sv] Effective Dose E [Sv] Radiation weighting factor Tissueorgan weighting factor The absorbed dose is the energy absorbed per unit of mass. The equivalent dose is the product of the absorbed dose multiplied with the radiation weighting factor. The effective dose is the sum of the product of the equivalent dose to each organ multiplied with its weighting factor.</p>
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
      <p>Principles of Radiation Biology and Radiation Protection Analogy using an apple tree The energy deposited by the apple falling on the man is measured in Gray &gt; Absorbed dose (D). The different types of apples (green or red) have different effectiveness in producing bio- logical damage, expressed in Sievert &gt; Equivalent dose (H). The effects are different depending on the location of the impact of the apple on the person&#x27;s body. The radiosensitivity of the irradiated area is considered and expressed in Sievert &gt; Effective dose (E).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Principles of Sinh học bức xạ and An toàn bức xạ Analogy using an apple tree The energy deposited by the apple falling on the man is measured in Gray &gt; Absorbed dose (D). The different types of apples (green or red) have different effectiveness in producing bio- logical damage, expressed in Sievert &gt; Equivalent dose (H). The effects are different depending on the location of the impact of the apple on the person&#x27;s body. The radiosensitivity of the irradiated area is considered and expressed in Sievert &gt; Effective dose (E).</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements regarding limits of radiation exposure isare correct? □There is no limit of radiation dose for the patient. □The limit for occupationally exposed personnel is 1 mSv per month. □The limit for occupationally exposed personnel is 20 mSv per year. □There is no limit of radiation dose for the public.</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements regarding limits of radiation exposure isare correct? □There is no limit of radiation dose for the patient. □The limit for occupationally exposed personnel is 1 mSv per month. □The limit for occupationally exposed personnel is 20 mSv per year. □There is no limit of radiation dose for the public.
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following statements regarding limits of radiation exposure isare correct? █There is no limit of radiation dose for the patient. □The limit for occupationally exposed personnel is 1 mSv per month. █The limit for occupationally exposed personnel is 20 mSv per year. □There is no limit of radiation dose for the public.</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following statements regarding limits of radiation exposure isare correct? █There is no limit of radiation dose for the patient. □The limit for occupationally exposed personnel is 1 mSv per month. █The limit for occupationally exposed personnel is 20 mSv per year. □There is no limit of radiation dose for the public.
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
