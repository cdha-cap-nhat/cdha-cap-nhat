import { Post } from "@/types";

export const GROUP6_AI_PRACTICE_POSTS: Post[] = [
  {
    id: "post-giao-trinh-esr-tri-tue-nhan-tao-ai-trong-cdha",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Trí Tuệ Nhân Tạo (AI) Trong CĐHA",
    slug: "giao-trinh-esr-tri-tue-nhan-tao-ai-trong-cdha",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Merel Huisman, Elmar Kotter, Peter M. A. van Ooijen, Erik R. Ranschaert et al. (EuSoMII)",
    categories: ['Trí tuệ nhân tạo', 'Tin học Y khoa', 'ESR'],
    categorySlugs: ['tri-tue-nhan-tao', 'tin-hoc-y-khoa', 'esr'],
    modality: "Tổng hợp",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-tri-tue-nhan-tao-ai-trong-cdha/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-tri-tue-nhan-tao-ai-trong-cdha/ESR_AI in Radiology.pdf",
    excerpt: "Giáo trình tiên phong của ESR & EuSoMII về Trí tuệ nhân tạo trong y học: Lịch sử và các định nghĩa cốt lõi; học máy (Machine Learning), học sâu (Deep Learning) và mạng nơ-ron tích chập (CNN); ứng dụng phân đoạn ảnh, phát hiện tổn thương và Radiomics; quy trình phát triển, kiểm định lâm sàng; bảo mật dữ liệu y tế theo GDPR và các mô hình ngôn ngữ lớn (LLM).",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Trí Tuệ Nhân Tạo (AI) Trong CĐHA.', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 3300,
    readTime: "70 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Trí tuệ nhân tạo', 'Tin học Y khoa', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Trí Tuệ Nhân Tạo (AI) Trong CĐHA
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Artificial Intelligence in Radiology
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Merel Huisman, Elmar Kotter, Peter M. A. van Ooijen, Erik R. Ranschaert et al. (EuSoMII)<br>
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
      <a href="/posts/giao-trinh-esr-tri-tue-nhan-tao-ai-trong-cdha/ESR_AI in Radiology.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_AI in Radiology.pdf)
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

      <li><strong>ESR Core:</strong> Development and improvement of AI is largely based on the algorithm’s learning experience. As algorithms learn from data, a more comprehensive data access is crucial for improved accuracy and implementation and, ultimately, for a better service provided to healthcare.</li>
      <li><strong>ESR Core:</strong> GDPR - General Data Protection Regulation</li>
      <li><strong>ESR Core:</strong> In May 25th 2018 GDPR came into effect. It applies to all EU member states and concerns process- ing of personal data, including (although not specifically designed for) data concerning health.</li>
      <li><strong>ESR Core:</strong> GDPR is a binding law and supersedes pre-existing laws.</li>
      <li><strong>ESR Core:</strong> any information relating to an identified or identifiable natural person</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Development and improvement of AI is largely based on the algorithm’s learning experience. As algorithms learn from data, a more comprehensive data access is crucial for improved độ chính xác and implementation and, ultimately, for a better service provided to healthcare.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> GDPR - General Data Protection Regulation</li>
      <li><strong>Trọng tâm lâm sàng:</strong> In May 25th 2018 GDPR came into effect. It applies to all EU member states and concerns process- ing of personal data, including (although not specifically designed for) data concerning health.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> GDPR is a binding law and supersedes pre-existing laws.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> any information relating to an identified or identifiable natural person</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• AI in</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Radiology</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Introduction</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Fundamentals of AI</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Advanced Topics</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• about AI</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Future Aspects</span>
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
      <p>Advanced Topics in Artificial Intelligence Deep Learning and its Applications in Medical Imaging Algorithm Development, Deployment, and Evaluation Data Sharing Possible Benefits, Risks, and Available Evidence Why Should we Learn about AI? Brief History of AI Definitions Fundamentals of Artificial Intelligence Supervised Learning Unsupervised Learning Reinforcement Learning Bright Future of Radiology with AI Artificial General Intelligence Large Language Models Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Advanced Topics in Trí tuệ nhân tạo Học sâu (Deep Learning) and its Applications in Medical Imaging Algorithm Development, Deployment, and Evaluation Data Sharing Possible Benefits, Risks, and Available Evidence Why Should we Learn about AI? Brief History of AI Definitions Fundamentals of Trí tuệ nhân tạo Supervised Learning Unsupervised Learning Reinforcement Learning Bright Future of Radiology with AI Artificial General Intelligence Large Language Models Test Your Knowledge</p>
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
      <p>Why Should We Learn About AI? Artificial intelligence (AI) is a rapidly growing field, influenc- ing every aspect of our lives, including the way we practice medicine. Healthcare work- ers should keep up with the pace of digital development to advance the field. The use of AI in healthcare poses potential risks, such as large number of errors or additional unnecessary costs. Therefore, we should learn more about AI in order to deploy AI tools safely and effectively in medicine. Forecast Shortfall of ­Clinlcial Radiolgy ­Consultants in UK 2020-2025 Clinical Radiology Consultants While the volume and com- plexity of imaging is sky- rocketing, there is a rise in workforce shortages and strain on radiologists. As a result, quality decreases and reporting backlogs are grow- ing. AI may increase both the speed and quality of report- ing, while boosting physicians job satisfaction. In the following section we will learn more about the applications of AI in radiology, but first let&#x27;s look at the brief history of and fundamental information about AI. Adapted from Clinical radiology UK workforce census 2020 report https:www.rcr.ac.ukpublicationclinical-­ radiology-uk-workforce-census-2020-report</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Why Should We Learn About AI? Trí tuệ nhân tạo (AI) is a rapidly growing field, influenc- ing every aspect of our lives, including the way we practice medicine. Healthcare work- ers should keep up with the pace of digital development to advance the field. The use of AI in healthcare poses potential risks, such as large number of errors or additional unnecessary costs. Therefore, we should learn more about AI in order to deploy AI tools safely and effectively in medicine. Forecast Shortfall of ­Clinlcial Radiolgy ­Consultants in UK 2020-2025 Clinical Radiology Consultants While the volume and com- plexity of imaging is sky- rocketing, there is a rise in workforce shortages and strain on radiologists. As a result, quality decreases and reporting backlogs are grow- ing. AI may increase both the speed and quality of report- ing, while boosting physicians job satisfaction. In the following section we will learn more about the applications of AI in radiology, but first let&#x27;s look at the brief history of and fundamental information about AI. Adapted from Clinical radiology UK workforce census 2020 report https:www.rcr.ac.ukpublicationclinical-­ radiology-uk-workforce-census-2020-report</p>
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
      <p>Brief History of AI in Radiology Ada Lovelace conceptualised the first programming in 1842, marking the birth of computer science. Krizhevsky et al., won the ImageNet chal- lenge in 2012 with AlexNet, a convolu- tional neural network, and the field of Deep Learning has skyrocketed. In 1895, William Conrad Roentgen discov- ered the first X-ray, leading to the emer- gence of radiology as a specialty. First AI-based algorithm is cleared by FDA in 2017 and officially entered to clinical setting. Adapted from Clin Transl Sci (2020) 13, 216–218; doi:10.1111cts.12704</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Brief History of AI in Radiology Ada Lovelace conceptualised the first programming in 1842, marking the birth of computer science. Krizhevsky et al., won the ImageNet chal- lenge in 2012 with AlexNet, a convolu- tional Mạng nơ-ron, and the field of Học sâu (Deep Learning) has skyrocketed. In 1895, William Conrad Roentgen discov- ered the first Tia X, leading to the emer- gence of radiology as a specialty. First AI-based algorithm is cleared by FDA in 2017 and officially entered to clinical setting. Adapted from Clin Transl Sci (2020) 13, 216–218; doi:10.1111cts.12704</p>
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
      <p>Artificial Intelligence (AI): a field within com- puter science focused on creating solutions capable of performing tasks that are typically associated with human intelligence. It is a broad term that encompasses a wide range of tech- nologies, and even a basic rule-based model can be considered a form of AI. Deep Learning (DL): a subset of ML that utilises neural networks to learn patterns in data. It is considered a relatively new field within AI and has experienced a surge in popularity in recent years. Training a DL model usually requires large amounts of data and computational resources due to the complexity of neural network architec- tures. Nowadays, that’s feasible thanks to graphic cards specialised in matrix operations. Machine Learning (ML): a subset of AI that revolves around the creation of algorithms capable of learning from data and making predictions. However, these algorithms still rely on human supervision. ML is not a new concept within the AI field. In computer vision, traditional ML algorithms often entail image processing and explicit feature extraction. AI is an umbrella term and can be applied to many domains in many forms. In this chapter we focus mainly on deep learning in image recognition. AI ML DL</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Trí tuệ nhân tạo (AI): a field within com- puter science focused on creating solutions capable of performing tasks that are typically liên quan chặt chẽ với human intelligence. It is a broad term that encompasses a wide range of tech- nologies, and even a basic rule-based model can be considered a form of AI. Học sâu (Deep Learning) (DL): a subset of ML that utilises neural networks to learn patterns in data. It is considered a relatively new field within AI and has experienced a surge in popularity in recent years. Training a DL model usually requires large amounts of data and computational resources due to the complexity of Mạng nơ-ron architec- tures. Nowadays, that’s feasible thanks to graphic cards specialised in matrix operations. Học máy (Machine Learning) (ML): a subset of AI that revolves around the creation of algorithms capable of learning from data and making predictions. However, these algorithms still rely on human supervision. ML is not a new concept within the AI field. In computer vision, traditional ML algorithms often entail image processing and explicit feature extraction. AI is an umbrella term and can be applied to many domains in many forms. In this chapter we focus mainly on Học sâu (Deep Learning) in image recognition. AI ML DL</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 11)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Artificial Neural Network (ANN): a type of machine learning algorithm that mimics the struc- ture and function of the human brain. They contain multiple neurons organised in hierarchi- cal layers. The layers closest to the input layer are responsible for processing and transform- ing the input data to extract relevant features, whereas the output layer is responsible for the final output. Deep neural network (DNN): a specific type of neural net- work composed of multiple intermediate layers (i.e., hidden layers). They can be used to train powerful models based on large amounts of data. Adapted from M. Bahi and M. Batouche, &quot;Deep Learning for Ligand-Based Virtual Screening in Drug Discovery,&quot; doi: 10.1109PAIS.2018.8598488</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Artificial Mạng nơ-ron (ANN): a type of Học máy (Machine Learning) algorithm that mimics the struc- ture and function of the human brain. They contain multiple neurons organised in hierarchi- cal layers. The layers closest to the input layer are responsible for processing and transform- ing the input data to extract relevant features, whereas the output layer is responsible for the final output. Deep Mạng nơ-ron (DNN): a specific type of neural net- work composed of multiple intermediate layers (i.e., hidden layers). They can be used to train powerful models based on large amounts of data. Adapted from M. Bahi and M. Batouche, &quot;Học sâu (Deep Learning) for Ligand-Based Virtual Screening in Drug Discovery,&quot; doi: 10.1109PAIS.2018.8598488</p>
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
      <p>Radiomics: refers to extracting quantifiable and minable features from medical images. It is a rapidly growing research field and mostly applied in the field of oncological imaging. Currently, radiomics is still largely a research area, but efforts are being made to translate these research findings into the clinic. Depending on whether one uses hand-crafted or deep learning approaches, the radiomics workflow may include clinical and imag- ing data curation, image pre-processing, image segmentation, feature extraction, model develop- ment, and model validation. Courtesy of Tugba Akinci D’Antonoli</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Phân tích đặc trưng hình ảnh định lượng (Radiomics): refers to extracting quantifiable and minable features from medical images. It is a rapidly growing research field and mostly applied in the field of oncological imaging. Currently, Phân tích đặc trưng hình ảnh định lượng (Radiomics) is still largely a research area, but efforts are being made to translate these research findings into the clinic. Depending on whether one uses hand-crafted or Học sâu (Deep Learning) approaches, the Phân tích đặc trưng hình ảnh định lượng (Radiomics) workflow may include clinical and imag- ing data curation, image pre-processing, image segmentation, feature extraction, model develop- ment, and model validation. Courtesy of Tugba Akinci D’Antonoli</p>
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
      <p>Supervised Learning &gt;•&lt; Supervised learning is a ML paradigm that uses human-la- belled training data. Then, the model predicts (this is called ‘classification’) outcomes on a new, unlabelled data set. It is the most commonly used technique. Common supervised methods: Regression → estimates relationships between variables. Labels can be for example a region of interest (ROI) that points to a malignant breast tumour (see image below), a bounding box that indicates a focal lesion, or text-based label such as “fracture”. Decision tree algorithms, DTA (e.g., random forest) → DTA are used for classification &amp; regression tasks; they have a hierarchical tree structure with a root node, branches, internal nodes and leaf nodes. Support Vector Machine (SVM) → are used for classifi- cation &amp; regression tasks; they are especially useful to classify data into 2 groups. Created with BioRender.com</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Supervised Learning &gt;•&lt; Supervised learning is a ML paradigm that uses human-la- belled training data. Then, the model predicts (this is called ‘classification’) outcomes on a new, unlabelled data set. It is the most commonly used technique. Common supervised methods: Regression → estimates relationships between variables. Labels can be for example a region of interest (ROI) that points to a malignant Tuyến vú tumour (see image below), a bounding box that indicates a focal lesion, or text-based label such as “fracture”. Decision tree algorithms, DTA (e.g., random forest) → DTA are used for classification &amp; regression tasks; they have a hierarchical tree structure with a root node, branches, internal nodes and leaf nodes. Support Vector Machine (SVM) → are used for classifi- cation &amp; regression tasks; they are especially useful to classify data into 2 groups. Created with BioRender.com</p>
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
      <p>&gt;•&lt; Unsupervised Learning Unsupervised Learning bypasses manual data label- ling through clustering tech- niques such as k-means. The model is fed with typically a large amount of unlabelled data, and then finds patterns based on the data structure. Unsupervised learning is typically used for large sets of unstructured data, e.g., in discovering new biomarkers. In medical imaging, a common example is Generative Adver- sarial Network (GAN), used to make synthetic (=fake) images. Created with BioRender.com</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Unsupervised Learning Unsupervised Learning bypasses manual data label- ling through clustering tech- niques such as k-means. The model is fed with typically a large amount of unlabelled data, and then finds patterns based on the data structure. Unsupervised learning is typically used for large sets of unstructured data, e.g., in discovering new biomarkers. In medical imaging, a common example is Generative Adver- sarial Network (GAN), used to make synthetic (=fake) images. Created with BioRender.com</p>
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
      <p>&gt;•&lt; Reinforcement Learning Reinforcement learning is a learning approach based on rewards and punishments. An agent interacts with the environment by sensing its state and learning to perform actions to maximise long-term rewards. By this approach, the agent must maintain a bal- ance between reward and punishment with trial and errors to favour the actions that will yield the greatest benefit. state S1 reward R1 Rt+1 Adapted from the image by Shweta Bhatt. https:towardsdatascience.comreinforcement-learning-101-e24b50e1d292</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Reinforcement Learning Reinforcement learning is a learning approach based on rewards and punishments. An agent interacts with the environment by sensing its state and learning to perform actions to maximise long-term rewards. By this approach, the agent must maintain a bal- ance between reward and punishment with trial and errors to favour the actions that will yield the greatest benefit. state S1 reward R1 Rt+1 Adapted from the image by Shweta Bhatt. https:towardsdatascience.comreinforcement-learning-101-e24b50e1d292</p>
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
      <p>&gt;•&lt; Deep Learning Applications in Medical Imaging Medical imaging has been one of the main areas of interest when it comes to developing deep learning models for medical applications. Many examples can be found on algorithms developed for different imaging modalities (MR, CT, X-ray, ultrasound). On the next few pages, you will find the types of tasks where deep learning has been used, along with some examples of models: Classification: train a model that is able to categorise images. Binary classification: Normal vs abnormal chest X-ray without specification of a pathology. Anatomical planes (multi-class) classification: axial vs coronal vs sagittal. Positive for a specific disease vs negative (e.g., classification of brain MRs in positive or negative for Alzheimer’s Disease).</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Học sâu (Deep Learning) Applications in Medical Imaging Medical imaging has been one of the main areas of interest when it comes to developing Học sâu (Deep Learning) models for medical applications. Many examples can be found on algorithms developed for different imaging modalities (MR, CT, Tia X, Siêu âm). On the next few pages, you will find the types of tasks where Học sâu (Deep Learning) has been used, along with some examples of models: Classification: train a model that is able to categorise images. Binary classification: Normal vs abnormal Lồng ngực Tia X without specification of a pathology. Anatomical planes (multi-class) classification: axial vs coronal vs sagittal. Positive for a specific disease vs negative (e.g., classification of brain MRs in positive or negative for Alzheimer’s Disease).</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Detection: the goal of these algorithms is to identify anatomical or pathological ‘objects’ within an image. Often the detected object can be highlighted with the use of bounding boxes (see image). Landmark detection for spinal ­surgery planning on X-rays Lung nodule detection on CT scans Kidney stone detection on CT scans Liver lesion detection on CT scans Cheng PM. Published Online: September 01, 2021 https:doi.org10.1148rg.2021200210 Shared under a CC BY 4.0 license</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Detection: the goal of these algorithms is to identify anatomical or pathological ‘objects’ within an image. Often the detected object can be highlighted with the use of bounding boxes (see image). Landmark detection for spinal ­surgery planning on X-rays Lung nodule detection on CT scans Kidney stone detection on CT scans Gan lesion detection on CT scans Cheng PM. Published Online: September 01, 2021 https:doi.org10.1148rg.2021200210 Shared under a CC BY 4.0 license</p>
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
      <p>Segmentation: task of dividing the pixels of an image into multiple regions or segments, where each segment corresponds to a particular object or class (e.g., an organ or pathology). In general, this is the first step facilitating classification or quantification (e.g., measurement) as a next step. Segmentation of liver metastases on a CT scan. This type of application is one of the popular uses of DL in medical imaging. Prostate segmentation on MR Liver segmentation on CT Brain tumour segmentation on MR Cardiac segmentation on CTA Cheng PM. Published Online: September 01, 2021 Pulmonary tumour segmentation on CT Stroke segmentation on CTMR https:doi.org10.1148rg.2021200210 Shared under a CC BY 4.0 license</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Segmentation: task of dividing the pixels of an image into multiple regions or segments, where each segment corresponds to a particular object or class (e.g., an organ or pathology). In general, this is the first step facilitating classification or quantification (e.g., measurement) as a next step. Segmentation of Gan metastases on a CT scan. This type of application is one of the popular uses of DL in medical imaging. Prostate segmentation on MR Gan segmentation on CT Brain tumour segmentation on MR Tim mạch segmentation on CTA Cheng PM. Published Online: September 01, 2021 Pulmonary tumour segmentation on CT Stroke segmentation on CTMR https:doi.org10.1148rg.2021200210 Shared under a CC BY 4.0 license</p>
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
      <div class="text-slate-300 leading-relaxed">Artificial Intelligence in Medical Imaging: Opportunities, Applica- tions and Risks 1st ed. 2019 Edition by Erik R. Ranschaert (Edi- tor), Sergey Morozov (Editor), Paul R. Algra (Editor), Springer. Pesapane, F., Codari, M. &amp; Sardanelli, F. Artificial intelligence in medical imaging: threat or opportunity? Radiologists again at the forefront of innovation in medicine. Eur Radiol Exp 2, 35 (2018). https:doi.org10.1186s41747-018-0061-6 Mazurowski MA, Buda M, Saha A, Bashir MR. Deep learning in radiology: An overview of the concepts and a survey of the state of the art with focus on MRI. J Magn Reson Imaging. 2019 Apr;49(4):939-954. doi: 10.1002jmri.26534. Epub 2018 Dec 21. PMID: 30575178; PMCID: PMC6483404. Hosny A, Parmar C, Quackenbush J, Schwartz LH, Aerts HJWL. Artificial intelligence in radiology. Nat Rev Cancer. 2018 Aug;18(8):500-510. doi: 10.1038s41568-018-0016-5. PMID: 29777175; PMCID: PMC6268174. Kelly BS, Judge C, Bollard SM, Clifford SM, Healy GM, Aziz A, Mathur P, Islam S, Yeom KW, Lawlor A, Killeen RP. Radiology arti- ficial intelligence: a systematic review and evaluation of methods (RAISE). Eur Radiol. 2022 Nov;32(11):7998-8007. doi: 10.1007s00330-022-08784-6. Epub 2022 Apr 14. Erratum in: Eur Radiol. 2022 May 20;: PMID: 35420305; PMCID: PMC9668941. Kulkarni S, Seneviratne N, Baig MS, Khan AHA. Artificial Intel- ligence in Medicine: Where Are We Now? Acad Radiol. 2020 Jan;27(1):62-70. doi: 10.1016j.acra.2019.10.001. Epub 2019 Oct 19. PMID: 31636002.</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Trí tuệ nhân tạo in Medical Imaging: Opportunities, Applica- tions and Risks 1st ed. 2019 Edition by Erik R. Ranschaert (Edi- tor), Sergey Morozov (Editor), Paul R. Algra (Editor), Springer. Pesapane, F., Codari, M. &amp; Sardanelli, F. Trí tuệ nhân tạo in medical imaging: threat or opportunity? Radiologists again at the forefront of innovation in medicine. Eur Radiol Exp 2, 35 (2018). https:doi.org10.1186s41747-018-0061-6 Mazurowski MA, Buda M, Saha A, Bashir MR. Học sâu (Deep Learning) in radiology: An overview of the concepts and a survey of the state of the art with focus on MRI. J Magn Reson Imaging. 2019 Apr;49(4):939-954. doi: 10.1002jmri.26534. Epub 2018 Dec 21. PMID: 30575178; PMCID: PMC6483404. Hosny A, Parmar C, Quackenbush J, Schwartz LH, Aerts HJWL. Trí tuệ nhân tạo in radiology. Nat Rev Cancer. 2018 Aug;18(8):500-510. doi: 10.1038s41568-018-0016-5. PMID: 29777175; PMCID: PMC6268174. Kelly BS, Judge C, Bollard SM, Clifford SM, Healy GM, Aziz A, Mathur P, Islam S, Yeom KW, Lawlor A, Killeen RP. Radiology arti- ficial intelligence: a systematic review and evaluation of methods (RAISE). Eur Radiol. 2022 Nov;32(11):7998-8007. doi: 10.1007s00330-022-08784-6. Epub 2022 Apr 14. Erratum in: Eur Radiol. 2022 May 20;: PMID: 35420305; PMCID: PMC9668941. Kulkarni S, Seneviratne N, Baig MS, Khan AHA. Artificial Intel- ligence in Medicine: Where Are We Now? Acad Radiol. 2020 Jan;27(1):62-70. doi: 10.1016j.acra.2019.10.001. Epub 2019 Oct 19. PMID: 31636002.
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge What is TRUE about Deep Neural Networks? □Their success is due to better hardware (graphic cards) specialised in matrix operations □Need artificial biological, highly interconnected neurons to operate □Are the only form of machine learning □Need the manual extraction and coding of knowledge</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge What is TRUE about Deep Neural Networks? □Their success is due to better hardware (graphic cards) specialised in matrix operations □Need artificial biological, highly interconnected neurons to operate □Are the only form of Học máy (Machine Learning) □Need the manual extraction and coding of knowledge
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge What is TRUE about Deep Neural Networks? █Their success is due to better hardware (graphic cards) specialised in matrix operations □Need artificial biological, highly interconnected neurons to operate □Are the only form of machine learning □Need the manual extraction and coding of knowledge</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge What is TRUE about Deep Neural Networks? █Their success is due to better hardware (graphic cards) specialised in matrix operations □Need artificial biological, highly interconnected neurons to operate □Are the only form of Học máy (Machine Learning) □Need the manual extraction and coding of knowledge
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
    id: "post-giao-trinh-esr-tin-hoc-chan-doan-hinh-anh-y-khoa",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Tin Học Chẩn Đoán Hình Ảnh Y Khoa (Informatics)",
    slug: "giao-trinh-esr-tin-hoc-chan-doan-hinh-anh-y-khoa",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Emmanouil Koltsakis, Marcio Aloisio Rockenbach, Merel Huisman, Pinar Yilmaz et al. (EuSoMII)",
    categories: ['Tin học Y khoa', 'PACS', 'DICOM', 'ESR'],
    categorySlugs: ['tin-hoc-y-khoa', 'pacs', 'dicom', 'esr'],
    modality: "Tổng hợp",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-tin-hoc-chan-doan-hinh-anh-y-khoa/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-tin-hoc-chan-doan-hinh-anh-y-khoa/ESR_Medical Imaging Informatics.pdf",
    excerpt: "Giáo trình tin học hình ảnh y khoa của ESR: Kiến trúc hệ thống thông tin bệnh viện (HIS/RIS), hệ thống lưu trữ và truyền hình ảnh (PACS), chuẩn truyền thông y tế DICOM và HL7; quy trình làm việc khoa CĐHA (Radiology Workflow); báo cáo có cấu trúc (Structured Reporting); an ninh mạng và lưu trữ đám mây y tế.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Tin Học Chẩn Đoán Hình Ảnh Y Khoa (Informatics).', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1850,
    readTime: "60 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Tin học Y khoa', 'PACS', 'DICOM', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Tin Học Chẩn Đoán Hình Ảnh Y Khoa (Informatics)
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Medical Imaging Informatics
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Emmanouil Koltsakis, Marcio Aloisio Rockenbach, Merel Huisman, Pinar Yilmaz et al. (EuSoMII)<br>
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
      <a href="/posts/giao-trinh-esr-tin-hoc-chan-doan-hinh-anh-y-khoa/ESR_Medical Imaging Informatics.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Medical Imaging Informatics.pdf)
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

      <li><strong>ESR Core:</strong> The benefits of SWF profile can be divided into 3 categories and some of them are:</li>
      <li><strong>ESR Core:</strong> Benefits that minimise errors and improve patient care by</li>
      <li><strong>ESR Core:</strong> Eliminating mistakes in manual data entry as every piece of data is entered only once</li>
      <li><strong>ESR Core:</strong> Preventing complications related to allergies or pregnancy status by mak- ing the information available to all sys- tems involved in the workflow</li>
      <li><strong>ESR Core:</strong> Those that enhance efficiency by</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> The benefits of SWF profile can be divided into 3 categories and some of them are:</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Benefits that minimise errors and improve patient care by</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Eliminating mistakes in manual data entry as every piece of data is entered only once</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Preventing complications related to allergies or pregnancy status by mak- ing the information available to all sys- tems involved in the workflow</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Those that enhance efficiency by</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• IT-architecture</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Basic Workflow of</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Medical Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Radiology Reporting</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Medical</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Informatics</span>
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
      <p>Medical Imaging Informatics Chapter Outline Radiology Reporting Interoperability Hospital Information System (HIS) Electronic Health Record (EHR) Radiology Information System (RIS) Picture Archiving and Communication System (PACS) Digital Imaging and Communications in Medicine (DICOM) Health Level 7 (HL7) Integrating the Healthcare Enterprise International (IHE) Traditional Reporting Structured Reporting Traditional Reporting vs. Structured Reporting The Radiology Report of the Future Take-Home Messages References Test Your Knowledge Basic Workflow of Medical Imaging Past and Present Scheduled Workflow IHE profile</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa Chapter Outline Radiology Reporting Interoperability Hospital Information System (HIS) Electronic Health Record (EHR) Radiology Information System (RIS) Picture Archiving and Communication System (PACS) Digital Imaging and Communications in Medicine (DICOM) Health Level 7 (HL7) Integrating the Healthcare Enterprise International (IHE) Traditional Reporting Structured Reporting Traditional Reporting vs. Structured Reporting The Radiology Report of the Future Take-Home Messages References Test Your Knowledge Basic Workflow of Medical Imaging Past and Present Scheduled Workflow IHE profile</p>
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
      <p>Medical Imaging Informatics IT-architecture IT-architecture in radiology refers to the underlying technological framework that supports the nowadays fully digital workflow of a radiology department. Picture Archiving and Communication System (PACS) The core infrastructure of any modern radiology department is made up of modalities (e.g. computed tomography (CT) or x-ray), computers, software, the connectivity or networking capability between these devices and local servers or cloud serves. Radiology Information System (RIS) Digital Imaging and Communications in Medicine (DICOM) Exchange between modalities, PACS (see key terms), scheduling, billing, dictation, and report- ing systems is made possible through the adher- ence to internationally recognised standards. Computer systems are quite diverse and are often purpose-build. For instance, file servers prioritize rapid storage access and data transfer, while PACS client display stations offer diagnostic quality image display.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa IT-architecture IT-architecture in radiology refers to the underlying technological framework that supports the nowadays fully digital workflow of a radiology department. Picture Archiving and Communication System (PACS) The core infrastructure of any modern radiology department is made up of modalities (e.g. Cắt lớp vi tính (CT) (CT) or Tia X), computers, software, the connectivity or networking capability between these devices and local servers or cloud serves. Radiology Information System (RIS) Digital Imaging and Communications in Medicine (DICOM) Exchange between modalities, PACS (see key terms), scheduling, billing, dictation, and report- ing systems is made possible through the adher- ence to internationally recognised standards. Computer systems are quite diverse and are often purpose-build. For instance, file servers prioritize rapid storage access and data transfer, while PACS client display stations offer diagnostic quality image display.</p>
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
      <p>Medical Imaging Informatics Interoperability Interoperability refers to the ability of different computer systems, software applications, and devices to access, integrate, com- municate, exchange, and use data in a coordinated manner. For example, in a hospital, you might have various sys- tems like Electronic Health Records (EHR), Radiology Information System (RIS), Picture Archiving and Commu- nication System (PACS), and Laboratory Information Sys- tems (LIS). Interoperability ensures that these systems can share patient information, diagnostic images, and test results seamlessly without any hiccups or delays. Good interoperability improves the overall efficiency of health- care delivery, reduces errors, and enhances patient care. Image created with Bing Image Creator The Digital Imaging and Communications in Med- icine (DICOM) standard is a great example of a means to facilitate and improve interoperability. Interoperability is about making sure all the tech tools can &quot;talk&quot; to each other, share information, and work together smoothly, regardless of the manufacturer or developer, avoiding a “Babylonian confusion”. Interoperability is only possible by the use of standardized protocols (called ‘standards’), for example those endorsed by the Integration the Healthcare Enterprise (IHE)</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa Interoperability Interoperability refers to the ability of different computer systems, software applications, and devices to access, integrate, com- municate, exchange, and use data in a coordinated manner. For example, in a hospital, you might have various sys- tems like Electronic Health Records (EHR), Radiology Information System (RIS), Picture Archiving and Commu- nication System (PACS), and Laboratory Information Sys- tems (LIS). Interoperability ensures that these systems can share patient information, diagnostic images, and test results seamlessly without any hiccups or delays. Good interoperability improves the overall efficiency of health- care delivery, reduces errors, and enhances patient care. Image created with Bing Image Creator The Digital Imaging and Communications in Med- icine (DICOM) standard is a great example of a means to facilitate and improve interoperability. Interoperability is about making sure all the tech tools can &quot;talk&quot; to each other, share information, and work together smoothly, regardless of the manufacturer or developer, avoiding a “Babylonian confusion”. Interoperability is only possible by the use of standardized protocols (called ‘standards’), for example those endorsed by the Integration the Healthcare Enterprise (IHE)</p>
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
      <p>The General Radiology System Archi- tecture is depicted with each arrow representing a need for interoperabil- ity. As mentioned before interoperabil- ity is pivotal for proper functioning and communication of different systems. Image created with Biorender.com</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>The General Radiology System Archi- tecture is depicted with each arrow representing a need for interoperabil- ity. As mentioned before interoperabil- ity is pivotal for proper functioning and communication of different systems. Image created with Biorender.com</p>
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
      <p>Medical Imaging Informatics Hospital Information System (HIS) A HIS refers to a comprehensive, administrative and operational information system designed to facilitate all operational tasks in the hospital. It enables an overview of everything that hap- pens in the hospital from arrival and depar- ture of a patient to financial aspects. Key features of a HIS include: Patient registration and management Appointment scheduling and tracking Inpatient and outpatient management Billing and financial management Inventory and asset management Human resources management Hospital performance analysis and reporting Example of mock data stored in a HIS generated with ChatGPT 4.0</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa Hospital Information System (HIS) A HIS refers to a comprehensive, administrative and operational information system designed to facilitate all operational tasks in the hospital. It enables an overview of everything that hap- pens in the hospital from arrival and depar- ture of a patient to financial aspects. Key features of a HIS include: Patient registration and quản lý và điều trị Appointment scheduling and tracking Inpatient and outpatient quản lý và điều trị Billing and financial quản lý và điều trị Inventory and asset quản lý và điều trị Human resources quản lý và điều trị Hospital performance analysis and reporting Example of mock data stored in a HIS generated with ChatGPT 4.0</p>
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
      <p>Medical Imaging Informatics Electronic Health Record (EHR) EHR, also known as Electronic Medical Record (EMR), or Electronic Patient Record (EPR), is a dig- ital version of a patient&#x27;s medical history, main- tained by healthcare providers over time. Depending on the country, privacy regulations can be a big barrier to interhospital data sharing. It contains key clinical data relevant to a patient&#x27;s care, such as demographics, medical history, medi- cations, allergies, immunizations, lab results, radiology reports, surgery and pathology reports, and treat- ment plans. EHR gives access to radiology reports for clinicians, while it provides clinical information to radiologists for accurate image interpretation. Although the EHR is typically maintained by one healthcare provider, EHRs are designed to be shared across different healthcare settings, allowing for efficient collaboration among healthcare professionals. HIS or EHR? HIS focuses on the administrative and logistical aspects of running a hospital, while EHR focuses on managing and sharing clinical information about patients. Example of mock data stored in a EHR generated with ChatGPT 4.0</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa Electronic Health Record (EHR) EHR, also known as Electronic Medical Record (EMR), or Electronic Patient Record (EPR), is a dig- ital version of a patient&#x27;s medical history, main- tained by healthcare providers over time. Depending on the country, privacy regulations can be a big barrier to interhospital data sharing. It contains key clinical data relevant to a patient&#x27;s care, such as demographics, medical history, medi- cations, allergies, immunizations, lab results, radiology reports, surgery and pathology reports, and treat- ment plans. EHR gives access to radiology reports for clinicians, while it provides clinical information to radiologists for accurate image interpretation. Although the EHR is typically maintained by one healthcare provider, EHRs are designed to be shared across different healthcare settings, allowing for efficient collaboration among healthcare professionals. HIS or EHR? HIS focuses on the administrative and logistical aspects of running a hospital, while EHR focuses on managing and sharing clinical information about patients. Example of mock data stored in a EHR generated with ChatGPT 4.0</p>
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
      <p>Medical Imaging Informatics Radiology Information System (RIS) RIS is a specialized information system used to manage patient data, radiology workflows, and administrative tasks in a Radiology department. It streamlines the radiology workflow by automating processes such as patient registration, appointment scheduling, examination ordering, image and report tracking, and billing. Integrating RIS with PACS into one software environment can further enhance the overall efficiency of the Radiology department. The RIS is responsible for generating the unique exam accession numbers that are necessary for tracking studies in PACS. The protocol that RIS uses for communicating with other systems is HL7 (Health Level 7). RIS is like the control center for managing everything that goes on in a Radiology department. Example of mock data stored in RIS generated with ChatGPT 4.0</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa Radiology Information System (RIS) RIS is a specialized information system used to manage patient data, radiology workflows, and administrative tasks in a Radiology department. It streamlines the radiology workflow by automating processes such as patient registration, appointment scheduling, examination ordering, image and report tracking, and billing. Integrating RIS with PACS into one software environment can further enhance the overall efficiency of the Radiology department. The RIS is responsible for generating the unique exam accession numbers that are necessary for tracking studies in PACS. The protocol that RIS uses for communicating with other systems is HL7 (Health Level 7). RIS is like the control center for managing everything that goes on in a Radiology department. Example of mock data stored in RIS generated with ChatGPT 4.0</p>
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
      <p>Medical Imaging Informatics Picture Archiving and Communication System (PACS) PACS originated in radiology, and is the core technological infrastructure that stores, distrib- utes, manages and displays digital images. Most PACS are installed on local servers with a few being cloud based. However, there is an ongoing shift to completely cloud-based PACSRIS. The functionality of PACS is enhanced when combined with other clinical application systems, including the hospital information system (HIS), electronic health records (EHR), radiology information system (RIS), image post-processing systems and dictation or voice recognition sys- tems for gener- ating reports. The core components of a tradi- tional PACS environment include: Acquisition devices (modalities, post-pro- cessing workstations) Network Archive (short-term and long-term) Database (demographics, exam descrip- tion, associated reports etc) Image viewers (web-based or ‘diagnostic’) Interface enginebroker Other (connected) clinical systems like RIS and HIS Image created with Bing Image Creator A relatively recent development is that it can be used by any medical image producing department. This is called ‘Enterprise PACS’ if serving several departments, e.g., radiology, pathology, radiation oncology. The main difference between domains is the workstation connected to the PACS. Think of PACS as a digital photo album for medical images.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa Picture Archiving and Communication System (PACS) PACS originated in radiology, and is the core technological infrastructure that stores, distrib- utes, manages and displays digital images. Most PACS are installed on local servers with a few being cloud based. However, there is an ongoing shift to completely cloud-based PACSRIS. The functionality of PACS is enhanced when combined with other clinical application systems, including the hospital information system (HIS), electronic health records (EHR), radiology information system (RIS), image post-processing systems and dictation or voice recognition sys- tems for gener- ating reports. The core components of a tradi- tional PACS environment include: Acquisition devices (modalities, post-pro- cessing workstations) Network Archive (short-term and long-term) Database (demographics, exam descrip- tion, associated reports etc) Image viewers (web-based or ‘diagnostic’) Interface enginebroker Other (connected) clinical systems like RIS and HIS Image created with Bing Image Creator A relatively recent development is that it can be used by any medical image producing department. This is called ‘Enterprise PACS’ if serving several departments, e.g., radiology, pathology, radiation oncology. The main difference between domains is the workstation connected to the PACS. Think of PACS as a digital photo album for medical images.</p>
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
      <p>&gt;•&lt; Medical Imaging Informatics Digital Imaging and Communications in Medicine (DICOM) DICOM is the international standard for the transmission, storage, and sharing of med- ical images and related information. Standard vs. protocol: what’s the difference? A protocol defines a set of rules used by two or more parties to interact between themselves (=computer language). A standard is a formalized protocol accepted by most of the parties that implement it. Systems that are compatible with the DICOM stan- dard, are accompanied with the DICOM Conformance Statement. It ensures that different imaging equip- ment, PACS, and RIS from various manufacturers are interoperable and thus can communicate with each other seamlessly. It is widely used in Radiol- ogy and enables efficient image sharing and collab- oration among healthcare professionals. DICOM files are also used in pathology and telemedicine. The DICOM protocols specify how to retrieve and exchange images between PACS and an archive. More on DICOM: https:www.dicomstandard.org</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Medical Imaging Tin học Y khoa Digital Imaging and Communications in Medicine (DICOM) DICOM is the international standard for the transmission, storage, and sharing of med- ical images and related information. Standard vs. protocol: what’s the difference? A protocol defines a set of rules used by two or more parties to interact between themselves (=computer language). A standard is a formalized protocol accepted by most of the parties that implement it. Systems that are compatible with the DICOM stan- dard, are accompanied with the DICOM Conformance Statement. It ensures that different imaging equip- ment, PACS, and RIS from various manufacturers are interoperable and thus can communicate with each other seamlessly. It is widely used in Radiol- ogy and enables efficient image sharing and collab- oration among healthcare professionals. DICOM files are also used in pathology and telemedicine. The DICOM protocols specify how to retrieve and exchange images between PACS and an archive. More on DICOM: https:www.dicomstandard.org</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-emerald-600">FURTHER KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>&gt;•&lt; Medical Imaging Informatics Health Level (HL7) and FHIR Health Level Seven International (HL7) is a set of standards used to exchange and share healthcare data between different health- care systems, applications, and devices. Standardization&#x27;s (ISO) seven-layer OSI (Open Sys- tems Interconnection) communication model, which focuses on application-to-application communication. One of the most widely used HL7 standards is the HL7 Version 2.x (V2) messaging standard. It is a flexible, text-based standard that defines the struc- ture and format of messages to be exchanged between various healthcare IT systems. HL7 is a non-profit organization that develops these standards, with the primary goal of simplifying the exchange of clinical information across different healthcare providers and systems. The term &quot;Health Level Seven&quot; refers to the highest level (level seven = application layer) in the International Organization for Another significant, more modern (since early 2010) web-based, HL7 standard is the Fast Healthcare Interoperability Resources (FHIR, pronounced &quot;fire&quot;) standard, meant to be easier to imple- ment and more flexible. The shift from HL7 (V2), that has been the data interchange standard for more than 30 years, is already taking place. Example of HL7 (V2) for a new patient registration: MSH|^~\\&amp;|ADT1|REG|EHR|EHR|202105011230||ADT^A04|123456|P|2.3 EVN|A04|202105011230|||| PID|1|12345|12345^^^EHR^MR||DOE^JOHN^M||19700101|M|||123 MAIN ST^^ANYTOWN^NY^12345||(555)555-5555||||||987654321 NK1|1|DOE^JANE^A|SPO|||||||ORGANIZATION PV1|1|I|ICU^01^02^EHR|||||||||||||||- SUR|||||||||||||||||||||||||202105010000 https:www.hl7.orghttps:en.wikipedia.orgwikiOSI_model Example with mock data created with ChatGPT 4.0</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>&gt;•&lt; Medical Imaging Tin học Y khoa Health Level (HL7) and FHIR Health Level Seven International (HL7) is a set of standards used to exchange and share healthcare data between different health- care systems, applications, and devices. Standardization&#x27;s (ISO) seven-layer OSI (Open Sys- tems Interconnection) communication model, which focuses on application-to-application communication. One of the most widely used HL7 standards is the HL7 Version 2.x (V2) messaging standard. It is a flexible, text-based standard that defines the struc- ture and format of messages to be exchanged between various healthcare IT systems. HL7 is a non-profit organization that develops these standards, with the primary goal of simplifying the exchange of clinical information across different healthcare providers and systems. The term &quot;Health Level Seven&quot; refers to the highest level (level seven = application layer) in the International Organization for Another significant, more modern (since early 2010) web-based, HL7 standard is the Fast Healthcare Interoperability Resources (FHIR, pronounced &quot;fire&quot;) standard, meant to be easier to imple- ment and more flexible. The shift from HL7 (V2), that has been the data interchange standard for more than 30 years, is already taking place. Example of HL7 (V2) for a new patient registration: MSH|^~\\&amp;|ADT1|REG|EHR|EHR|202105011230||ADT^A04|123456|P|2.3 EVN|A04|202105011230|||| PID|1|12345|12345^^^EHR^MR||DOE^JOHN^M||19700101|M|||123 MAIN ST^^ANYTOWN^NY^12345||(555)555-5555||||||987654321 NK1|1|DOE^JANE^A|SPO|||||||ORGANIZATION PV1|1|I|ICU^01^02^EHR|||||||||||||||- SUR|||||||||||||||||||||||||202105010000 https:www.hl7.orghttps:en.wikipedia.orgwikiOSI_model Example with mock data created with ChatGPT 4.0</p>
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
      <p>Medical Imaging Informatics FHIR In comparison to the previously broadly used HL7v2, FHIR breaks down the information for each patient into individual components known as resources (think of it as groups). There are 5 groups, currently consisted of 161 resources: For more details about the FHIR resources check https:build.fhir.orgresourcelist.html</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa FHIR In comparison to the previously broadly used HL7v2, FHIR breaks down the information for each patient into individual components known as resources (think of it as groups). There are 5 groups, currently consisted of 161 resources: For more details about the FHIR resources check https:build.fhir.orgresourcelist.html</p>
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
      <p>Medical Imaging Informatics FHIR and modular structure of data The practicality of the resources is that differ- ent systems need different data. For instance Radiology images are not needed in EHR, infor- mation about the costs of hospital stay are not needed for PACS etc. Thus, the programme can retrieve and use only the information needed. REFERENCE Click on the following link. Can you find how many mg Theophylline the patient will take after discharge and the reason why Ventolin inhaler is discontinued? Check first the XMLJSON tab and then the Narrative Content. The control+F function can help you navigate faster through the code. You might have noticed that information was structured in resources. You now realise that for example PACS can easily access the needed demographic details and skip the resources about medication of discharge.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Medical Imaging Tin học Y khoa FHIR and modular structure of data The practicality of the resources is that differ- ent systems need different data. For instance Radiology images are not needed in EHR, infor- mation about the costs of hospital stay are not needed for PACS etc. Thus, the programme can retrieve and use only the information needed. REFERENCE Click on the following link. Can you find how many mg Theophylline the patient will take after discharge and the reason why Ventolin inhaler is discontinued? Check first the XMLJSON tab and then the Narrative Content. The control+F function can help you navigate faster through the code. You might have noticed that information was structured in resources. You now realise that for example PACS can easily access the needed demographic details and skip the resources about medication of discharge.</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following steps is not part of the radiology workflow? □An exam request is made by the clinician □A modality worklist is created in RIS □Images are acquired and sent to PACS □Interesting exams are saved in separate folders for educational purposes □Reporting of images by the radiologist</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following steps is not part of the radiology workflow? □An exam request is made by the clinician □A modality worklist is created in RIS □Images are acquired and sent to PACS □Interesting exams are saved in separate folders for educational purposes □Reporting of images by the radiologist
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of the following steps is not part of the radiology workflow? □An exam request is made by the clinician □A modality worklist is created in RIS □Images are acquired and sent to PACS █Interesting exams are saved in separate folders for educational purposes □Reporting of images by the radiologist</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of the following steps is not part of the radiology workflow? □An exam request is made by the clinician □A modality worklist is created in RIS □Images are acquired and sent to PACS █Interesting exams are saved in separate folders for educational purposes □Reporting of images by the radiologist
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
    id: "post-giao-trinh-esr-chi-dinh-hinh-anh-va-thuc-hanh-tot",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Chỉ Định Chẩn Đoán Hình Ảnh & Thực Hành Tốt",
    slug: "giao-trinh-esr-chi-dinh-hinh-anh-va-thuc-hanh-tot",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "ESR Quality, Safety and Standards Committee & ESR iGuide Working Group",
    categories: ['Thực hành tốt', 'Quy chuẩn', 'ESR'],
    categorySlugs: ['thuc-hanh-tot', 'quy-chuan', 'esr'],
    modality: "Tổng hợp",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-chi-dinh-hinh-anh-va-thuc-hanh-tot/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-chi-dinh-hinh-anh-va-thuc-hanh-tot/ESR_Prescription of Radiologic Imaging Ingredients for Good Practice.pdf",
    excerpt: "Hướng dẫn thực hành lâm sàng chuẩn mực của ESR: Nguyên tắc tính hợp lý của chỉ định (Justification of Imaging); hệ thống hỗ trợ ra quyết định lâm sàng (Clinical Decision Support - CDS / ESR iGuide); phòng tránh lạm dụng và chỉ định trùng lặp; quản lý nguy cơ sai sót chẩn đoán và giao tiếp hiệu quả giữa bác sĩ lâm sàng và bác sĩ CĐHA.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Chỉ Định Chẩn Đoán Hình Ảnh & Thực Hành Tốt.', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1620,
    readTime: "55 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Thực hành tốt', 'Quy chuẩn', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Chỉ Định Chẩn Đoán Hình Ảnh & Thực Hành Tốt
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Prescription of Radiologic Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        ESR Quality, Safety and Standards Committee & ESR iGuide Working Group<br>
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
      <a href="/posts/giao-trinh-esr-chi-dinh-hinh-anh-va-thuc-hanh-tot/ESR_Prescription of Radiologic Imaging Ingredients for Good Practice.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Prescription of Radiologic Imaging Ingredients for Good Practice.pdf)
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

      <li><strong>ESR Core:</strong> Risk factors and contraindications vary from one imaging modality to another. Some- times, they may warrant the choice of alterna- tive examination that gives similar information, for example, MRI instead of CT or vice-versa.</li>
      <li><strong>ESR Core:</strong> Also, any known contagious infectious diseases must be mentioned because some conditions may require special measures in the radiology department as they can cause health risks for other patients or health professionals who are using the same infrastructure.</li>
      <li><strong>ESR Core:</strong> The presence of a contraindication to a specific imaging technique may warrant an alternative modality that can give similar information, e.g., MRI instead of CT and vice-versa.</li>
      <li><strong>ESR Core:</strong> Prescription of Radio­logic Imaging: Ingredients for Good Practice Example of Safety Management in the Context of CT</li>
      <li><strong>ESR Core:</strong> CT may be contraindicated or warrant an alter- native modality in certain situations, e.g. ,</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Risk factors and contraindications vary from one imaging modality to another. Some- times, they may warrant the choice of alterna- tive examination that gives similar information, for example, MRI instead of CT or vice-versa.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Also, any known contagious infectious diseases must be mentioned because some conditions may require special measures in the radiology department as they can cause health risks for other patients or health professionals who are using the same infrastructure.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> The presence of a contraindication to a specific imaging technique may warrant an alternative modality that can give similar information, e.g., MRI instead of CT and vice-versa.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Example of Safety quản lý và điều trị in the Context of CT</li>
      <li><strong>Trọng tâm lâm sàng:</strong> CT may be contraindicated or warrant an alter- native modality in certain situations, e.g. ,</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Introduction</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• The Referrer’s</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Responsibilities</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Justification</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Decision Support</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Overuse of Diagnostic</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging</span>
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
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice Chapter Outline Completing the Prescription The Referrer’s Responsibilities General and Administrative Information Medical Information Safety Management Overuse of Diagnostic Imaging The Role of the Radiology Team Consequences of Inappropriate Use Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Chapter Outline Completing the Chỉ định hình ảnh The Referrer’s Responsibilities General and Administrative Information Medical Information Safety quản lý và điều trị Overuse of Diagnostic Imaging The Role of the Radiology Team Consequences of Inappropriate Use Test Your Knowledge</p>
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
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice Introduction Diagnostic imaging plays a key role in modern medicine. Although its benefits are beyond any doubt, inappropriate prescription may lead to overuse and increased costs and may expose patients to potential adverse effects due to radiation andor contrast materials. At the receiving end, the radiology team must ensure that the necessary medical, practical and administrative information has been made available and that the examination is justified. This chapter summarises some key points related to good practice of prescription of diagnostic imaging examinations for current and future referrers. It also discusses how common shortcomings can affect the quality of healthcare. Good practice of prescription also includes to convey all necessary information to the radiology team at the time of the examination. Although prescription of a standard radiography may be straightforward, prescription of advanced cross-sectional imaging modalities, e.g., Computed Tomography (CT), Magnetic Resonance Imaging (MRI) or Positron Emission Tomography CT (PET CT) is often much more complex. Referring physicians should be familiar with the specific information requirements that are necessary for optimal diagnostic procedures in which benefits outweigh risks.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Introduction Diagnostic imaging plays a key role in modern medicine. Although its benefits are beyond any doubt, inappropriate Chỉ định hình ảnh may lead to overuse and increased costs and may expose patients to potential adverse effects due to radiation andor contrast materials. At the receiving end, the radiology team must ensure that the necessary medical, practical and administrative information has been made available and that the examination is justified. This chapter summarises some key points related to good practice of Chỉ định hình ảnh of diagnostic imaging examinations for current and future referrers. It also discusses how common shortcomings can affect the quality of healthcare. Good practice of Chỉ định hình ảnh also includes to convey all necessary information to the radiology team at the time of the examination. Although Chỉ định hình ảnh of a standard radiography may be straightforward, Chỉ định hình ảnh of advanced cross-sectional imaging modalities, e.g., Cắt lớp vi tính (CT) (CT), Cộng hưởng từ (MRI) (MRI) or Positron Emission Tomography CT (PET CT) is often much more complex. Referring physicians should be familiar with the specific information requirements that are necessary for optimal diagnostic procedures in which benefits outweigh risks.</p>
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
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice The Referrer’s Responsibilities Correct indication and good practice of prescription are key components of the imaging quality chain because they have major implications for the plan- ning, performance, and safety of a radiologic study and for the usefulness of the final diagnostic report. If an imaging examination is correctly indicated, prescribed and performed, its benefits for the patient will outweigh its risks. Referrers should recognise that prescription of radio- logical studies and especially of advanced imaging, e.g., CT, MRI and PET CT is a medical rather than admin- istrative act. Therefore, delegation of the prescription process to non-medical administrative personnel is usually inadequate if optimal results are to be achieved. Prescription of complex radiological studies should be considered as a medical act and should not be delegated to administrative personnel.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice The Referrer’s Responsibilities Correct indication and good practice of Chỉ định hình ảnh are key components of the imaging quality chain because they have major implications for the plan- ning, performance, and safety of a radiologic study and for the usefulness of the final diagnostic report. If an imaging examination is correctly indicated, prescribed and performed, its benefits for the patient will outweigh its risks. Referrers should recognise that Chỉ định hình ảnh of radio- logical studies and especially of advanced imaging, e.g., CT, MRI and PET CT is a medical rather than admin- istrative act. Therefore, delegation of the Chỉ định hình ảnh process to non-medical administrative personnel is usually inadequate if optimal results are to be achieved. Chỉ định hình ảnh of complex radiological studies should be considered as a medical act and should not be delegated to administrative personnel.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 4 (Trang 12)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice Justification The referring physician also must assess if imaging is useful and necessary in a given clinical situation followed by the decision which modality is the most appropriate and which anatomical region(s) must be examined In order to answer a specific clinical question. The referring physician must decide if imaging is necessary for the diagnostic process. Therefore he or she must know the criteria for the choice of the most appropriate modality. In view of the complexity of modern imaging pro- tocols as well as the locally available infrastructure and expertise some referrers may find it difficult to make the right choice among the different imag- ing modalities. This is especially true for general physicians who have to deal with many patholo- gies in all organ systems and body regions. As a referring physician, ask yourself: What am I trying to confirm or rule out? Will this imaging examination change my management plan? Do I follow generallocal guidelines?</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Justification The referring physician also must assess if imaging is useful and necessary in a given clinical situation followed by the decision which modality is the most appropriate and which anatomical region(s) must be examined In order to answer a specific clinical question. The referring physician must decide if imaging is necessary for the diagnostic process. Therefore he or she must know the criteria for the choice of the most appropriate modality. In view of the complexity of modern imaging pro- tocols as well as the locally available infrastructure and expertise some referrers may find it difficult to make the right choice among the different imag- ing modalities. This is especially true for general physicians who have to deal with many patholo- gies in all organ systems and body regions. As a referring physician, ask yourself: What am I trying to confirm or rule out? Will this imaging examination change my quản lý và điều trị plan? Do I follow generallocal guidelines?</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 5 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice Decision Support Referrers may obtain advice in the form of locally available guide- lines or diagnostic pathways that have been defined and validated in collaboration between senior referring physicians and radiologists. Local guidelines take the available infrastructure and expertise into consideration and are based on evidence wherever possible. In today’s digital environment, algorithms based on artificial intel- ligence may become increasingly integrated in the prescription process in order to provide the referring clinician with additional information when entering his prescriptions into the ordering system In case of doubt, however, direct contact with the responsible radiologist may be needed in order to clarify the situation. Local guidelines, diagnostic pathways and clinical decision support systems may assist referrers when prescribing imaging studies.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Decision Support Referrers may obtain advice in the form of locally available guide- lines or diagnostic pathways that have been defined and validated in collaboration between senior referring physicians and radiologists. Local guidelines take the available infrastructure and expertise into consideration and are based on evidence wherever possible. In today’s digital environment, algorithms based on artificial intel- ligence may become increasingly integrated in the Chỉ định hình ảnh process in order to provide the referring clinician with additional information when entering his prescriptions into the ordering system In case of doubt, however, direct contact with the responsible radiologist may be needed in order to clarify the situation. Local guidelines, diagnostic pathways and clinical decision support systems may assist referrers when prescribing imaging studies.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 15)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Prescription guidelines for studies have been developed as recommendations by several national radiological societies around the globe in order to facilitate the referrers’ choice, thus helping referrers to avoid inappropriate prescriptions Clinical decision support tools may be web- based or integrated into the user interfaces of health IT systems. For example, the ESR iGuide, has been developed as a clinical decision support system based on a collabo- ration between the European and American Societies of Radiology. This tool is accessible online and can be integrated in the local clinical prescription software. It is available in several European languages (reference). The ESR iGuide reports an Area Under the Curve (AUC) score using a 9-point scale ranging from 1 to 9: The ESR iGuide appropriateness score is designed to assist clinicians in making informed decisions about imaging. It is not a binary classification (simple yesno) but the AUC scale provides a range of appropriateness. 1 - 3: Generally, not recommended 4 - 6: Possibly appropriate 7 - 9: Generally appropriate European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh guidelines for studies have been developed as recommendations by several national radiological societies around the globe in order to facilitate the referrers’ choice, thus helping referrers to avoid inappropriate prescriptions Clinical decision support tools may be web- based or integrated into the user interfaces of health IT systems. For example, the ESR iGuide, has been developed as a clinical decision support system based on a collabo- ration between the European and American Societies of Radiology. This tool is accessible online and can be integrated in the local clinical Chỉ định hình ảnh software. It is available in several European languages (reference). The ESR iGuide reports an Area Under the Curve (AUC) score using a 9-point scale ranging from 1 to 9: The ESR iGuide appropriateness score is designed to assist clinicians in making informed decisions about imaging. It is not a binary classification (simple yesno) but the AUC scale provides a range of appropriateness. 1 - 3: Generally, not recommended 4 - 6: Possibly appropriate 7 - 9: Generally appropriate European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Example from the ESR iGuide: 50-year-old patient with suspected pancreatitis. Different clinical scenarios are possible, e.g., initial epi- sode of acute pancreatitis, critically ill patient with acute pancre- atitis, patient with severe acute pancreatitis &gt; 7 days, etc. Depending on the clinical scenario, the choice of the most appropriate imaging modality can differ. The appropriateness of imaging exams is indicated by colours. European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Example from the ESR iGuide: 50-year-old patient with suspected pancreatitis. Different clinical scenarios are possible, e.g., initial epi- sode of acute pancreatitis, critically ill patient with acute pancre- atitis, patient with severe acute pancreatitis &gt; 7 days, etc. Depending on the clinical scenario, the choice of the most appropriate imaging modality can differ. The appropriateness of imaging exams is indicated by colours. European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Vice-versa, the appro- priateness of a particular imaging procedure can be evaluated for its suitability for a specific clinical scenario, e.g., to answer the ques- tion whether CT of the abdomen without iv. contrast is appropri- ate in a patient with an initial episode of acute pancreatitis (generally, not recommended). The ESR iGuide was extended as an e-Learning tool to the teaching of medical students and doctors under the name ESR eGuide. It allows to successfully train medical students and doctors in choosing the best radiological imaging modality in typical scenarios. European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide Dietkoff T, Kainberger F, Oleaga L, Dewey M, Zimmermann E. Effectiveness of the clinical decision support tool ESR eGUIDE for teaching medical students the appropriate selection of imag- ing tests: randomized cross-over evaluation. Eur Radiol. 2020 Oct;30(10):5684-5689. doi: 10.1007s00330-020-06942-2.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Vice-versa, the appro- priateness of a particular imaging procedure can be evaluated for its suitability for a specific clinical scenario, e.g., to answer the ques- tion whether CT of the abdomen without iv. contrast is appropri- ate in a patient with an initial episode of acute pancreatitis (generally, not recommended). The ESR iGuide was extended as an e-Learning tool to the teaching of medical students and doctors under the name ESR eGuide. It allows to successfully train medical students and doctors in choosing the best radiological imaging modality in typical scenarios. European Society of Radiology (2019) ESR iGuide clinical decision support using European imaging referral guidelines. https:www.myesr.orgesriguide Dietkoff T, Kainberger F, Oleaga L, Dewey M, Zimmermann E. Effectiveness of the clinical decision support tool ESR eGUIDE for teaching medical students the appropriate selection of imag- ing tests: randomized cross-over evaluation. Eur Radiol. 2020 Oct;30(10):5684-5689. doi: 10.1007s00330-020-06942-2.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 20)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice Overuse of Diagnostic Imaging The role of diagnostic imaging has increased in almost all fields of modern medicine over the past few decades, and the number of examinations, and especially the cross- sectional modalities CT and MRI, has constantly grown. At the same time, it has been recognised that some of this growth may be due to unnecessary exam- inations, a phenomenon termed overprescription, leading to overuse of medical imaging (reference 1). Overuse of medical imaging may result in unnecessary radiation exposure, side effects, labour, and cost in many Western countries. Overuse refers to the ordering of imaging studies that are not clinically justified, offer no net benefit to the patient, or are unlikely to alter patient management. It has been estimated by some authors that as many as 20%–50% of all prescribed advanced imaging stud- ies do not improve patient outcomes (reference 2). 1. Hendee WR, Becker GJ, Borgstede JP, Bosma J, Casarella WJ, Erickson BA, Maynard CD, Thrall JH, Wallner PE. Addressing overutilization in medical imaging. Radiology. 2010 Oct;257(1):240-5. doi: 10.1148radiol.10100063. 2. Levin, D.C., Rao, V.M., &amp; Parker, L. (2010). Trends in the utilization of outpatient advanced imaging after the Deficit Reduction Act. JAMA Internal Medicine, 170(10), 920-924. doi:10.1001archinternmed.2010.89</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Overuse of Diagnostic Imaging The role of diagnostic imaging has increased in almost all fields of modern medicine over the past few decades, and the number of examinations, and especially the cross- sectional modalities CT and MRI, has constantly grown. At the same time, it has been recognised that some of this growth may be due to unnecessary exam- inations, a phenomenon termed overprescription, leading to overuse of medical imaging (reference 1). Overuse of medical imaging may result in unnecessary radiation exposure, side effects, labour, and cost in many Western countries. Overuse refers to the ordering of imaging studies that are not clinically justified, offer no net benefit to the patient, or are unlikely to alter patient quản lý và điều trị. It has been estimated by some authors that as many as 20%–50% of all prescribed advanced imaging stud- ies do not improve patient outcomes (reference 2). 1. Hendee WR, Becker GJ, Borgstede JP, Bosma J, Casarella WJ, Erickson BA, Maynard CD, Thrall JH, Wallner PE. Addressing overutilization in medical imaging. Radiology. 2010 Oct;257(1):240-5. doi: 10.1148radiol.10100063. 2. Levin, D.C., Rao, V.M., &amp; Parker, L. (2010). Trends in the utilization of outpatient advanced imaging after the Deficit Reduction Act. JAMA Internal Medicine, 170(10), 920-924. doi:10.1001archinternmed.2010.89</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 11 (Trang 21)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice Driving Factors of Overuse Some typical causes for overuse of diagnostic imaging include the following: Duplicate examinations due to lack of ­communication between treating physicians Conflict of interest (self-referral and self- performance of imaging by the treating physician rather than referral to the radiologist) Referrers ceding to unjustified patient expectations (“Doctor, I want an MRI of my lumbar spine”) Availability bias, where access to imaging technology encourages its use, even when not warranted Referrer’s lack of clinical confidence or judgment Absence or non respect of guidelines leading to unnecessary examinations Organisation of workflow (prescription of imaging studies without gathering clinical information or without seeing the patient) Fear of medicolegal claims (“­defensive imaging”) Referrers and radiologists should be aware of the different causes of overprescription and take action to avoid them as far as possible.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Driving Factors of Overuse Some typical causes for overuse of diagnostic imaging include the following: Duplicate examinations due to lack of ­communication between treating physicians Conflict of interest (self-referral and self- performance of imaging by the treating physician rather than referral to the radiologist) Referrers ceding to unjustified patient expectations (“Doctor, I want an MRI of my lumbar Cột sống”) Availability bias, where access to imaging technology encourages its use, even when not warranted Referrer’s lack of clinical confidence or judgment Absence or non respect of guidelines leading to unnecessary examinations Organisation of workflow (Chỉ định hình ảnh of imaging studies without gathering clinical information or without seeing the patient) Fear of medicolegal claims (“­defensive imaging”) Referrers and radiologists should be aware of the different causes of overprescription and take action to avoid them as far as possible.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 23)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Prescription of Radio­logic Imaging: Ingredients for Good Practice Incorrect Use of Diagnostic Imaging Ordering an inappropriate modality (e.g., MRI instead of CT in acute head trauma). Improper timing of tests (e.g., repeating imaging too soon in the course of a clin- ical condition or situation). Incorrect use of diagnostic imaging contributes significantly to wasted healthcare spending. (reference). Poor clinical indication, where imaging is not justified with regard to the patient&#x27;s symp- toms or presumably fails to answer a spe- cific diagnostic question. Institute of Medicine. (2012). Best Care at Lower Cost: The Path to Continu- ously Learning Health Care in America. National Academies Press. https:nap. nationalacademies.orgcatalog13444best-care-at-lower-cost-the-path-to- continuously-learning</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Chỉ định hình ảnh of Radio­logic Imaging: Ingredients for Good Practice Incorrect Use of Diagnostic Imaging Ordering an inappropriate modality (e.g., MRI instead of CT in acute head trauma). Improper timing of tests (e.g., repeating imaging too soon in the course of a clin- ical condition or situation). Incorrect use of diagnostic imaging contributes significantly to wasted healthcare spending. (reference). Poor clinical indication, where imaging is not justified with regard to the patient&#x27;s symp- toms or presumably fails to answer a spe- cific diagnostic question. Institute of Medicine. (2012). Best Care at Lower Cost: The Path to Continu- ously Learning Health Care in America. National Academies Press. https:nap. nationalacademies.orgcatalog13444best-care-at-lower-cost-the-path-to- continuously-learning</p>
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
    id: "post-giao-trinh-esr-chan-doan-hinh-anh-benh-vung",
    title: "Giáo Trình CĐHA Châu Âu (ESR): Chẩn Đoán Hình Ảnh Bền Vững & Môi Trường",
    slug: "giao-trinh-esr-chan-doan-hinh-anh-benh-vung",
    date: "30 Tháng 11, 2026",
    updatedDate: "30 Tháng 11, 2026",
    author: "Michael Jackson et al. (Royal Hospital for Children and Young People & ESR)",
    categories: ['Bền vững', 'Môi trường', 'Quản lý', 'ESR'],
    categorySlugs: ['ben-vung', 'moi-truong', 'quan-ly', 'esr'],
    modality: "Tổng hợp",
    specialty: "Tổng hợp",
    specialtySlug: "tong-hop",
    coverImage: "/posts/giao-trinh-esr-chan-doan-hinh-anh-benh-vung/cover.jpg",
    downloadUrl: "/posts/giao-trinh-esr-chan-doan-hinh-anh-benh-vung/ESR_Sustainable Imaging.pdf",
    excerpt: "Giáo trình ESR về tính bền vững và giảm thiểu tác động môi trường trong ngành CĐHA: Đánh giá lượng phát thải carbon của các thiết bị y tế (máy MRI tiêuthu điện và khí Heli, CT scanner); quản lý chất thải thuốc cản quang y tế; chiến lược tiết kiệm năng lượng tại khoa CĐHA và 4 nguyên tắc hướng tới khoa chẩn đoán hình ảnh xanh.",
    content: ['Giáo trình chuẩn hóa cấp châu Âu của Hội Điện quang Châu Âu (ESR) về Giáo Trình CĐHA Châu Âu (ESR): Chẩn Đoán Hình Ảnh Bền Vững & Môi Trường.', 'Cung cấp toàn diện từ cơ sở vật lý, giải phẫu hình ảnh học đến dấu hiệu chẩn đoán bệnh lý chuyên sâu.', 'Hướng dẫn thực hành tiếp cận có hệ thống, tiêu chuẩn phân loại quốc tế và kiểm soát chất lượng hình ảnh.', 'Bộ câu hỏi lượng giá và thông điệp cốt lõi (Take-Home Messages) giúp ôn luyện văn bằng chuyên khoa châu Âu (EDiR).'],
    views: 1420,
    readTime: "50 phút",
    source: "European Society of Radiology (ESR) – Modern Radiology eBook",
    tags: ['Bền vững', 'Môi trường', 'Quản lý', 'ESR', 'Song ngữ', 'EDiR', 'European Society of Radiology'],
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
      Giáo Trình CĐHA Châu Âu (ESR): Chẩn Đoán Hình Ảnh Bền Vững & Môi Trường
    </h1>
    <p class="text-lg md:text-xl text-sky-200 font-medium mb-6">
      ESR European Training Curriculum: Sustainable Imaging
    </p>

    <div class="grid grid-cols-1 md:grid-cols-2 gap-4 pt-6 border-t border-slate-700/60 text-xs sm:text-sm text-slate-300">
      <div>
        <strong class="text-white block font-semibold mb-1">Ban Biên soạn &amp; Đơn vị công tác:</strong>
        Michael Jackson et al. (Royal Hospital for Children and Young People & ESR)<br>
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
      <a href="/posts/giao-trinh-esr-chan-doan-hinh-anh-benh-vung/ESR_Sustainable Imaging.pdf" 
         target="_blank" 
         class="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs sm:text-sm shadow-md transition-all duration-200">
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4"></path>
        </svg>
        Tải Toàn Văn PDF Gốc (ESR_Sustainable Imaging.pdf)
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

      <li><strong>ESR Core:</strong> Sustainable Imaging Ethical Considerations</li>
      <li><strong>ESR Core:</strong> The Four Principles (or Pillars) of Medical Ethics are:</li>
      <li><strong>ESR Core:</strong> While historically these have largely been applied to consider specific case-by-case ethical conundrums, in the era of the climate crisis, we must utilise these principles more broadly to guide our practice and work towards limiting the impact of medical imaging on climate change.</li>
      <li><strong>ESR Core:</strong> Regarding issues of sustainability and climate justice, principles 2. (Non-maleficence) and 4. (Justice)</li>
      <li><strong>ESR Core:</strong> are of relevance. As pointed out by some authors, climate change is not only an ethical and justice issue, but it can also be considered a human rights challenge because it affects disproportionally poor and vulnerable individuals both in low- and high-income countries [ref 1, ref 2]. Promoting climate change literacy, helping medical institutions to reduce their environ- mental impact and ensuring that</li>
    </ul>
    <ul class="list-disc pl-5 space-y-2 md:border-l md:border-slate-300 md:pl-5 text-slate-900">

      <li><strong>Trọng tâm lâm sàng:</strong> Bền vững Imaging Ethical Considerations</li>
      <li><strong>Trọng tâm lâm sàng:</strong> The Four Principles (or Pillars) of Medical Ethics are:</li>
      <li><strong>Trọng tâm lâm sàng:</strong> While historically these have largely been applied to consider specific case-by-case ethical conundrums, in the era of the climate crisis, we must utilise these principles more broadly to guide our practice and work towards limiting the impact of medical imaging on climate change.</li>
      <li><strong>Trọng tâm lâm sàng:</strong> Regarding issues of sustainability and climate justice, principles 2. (Non-maleficence) and 4. (Justice)</li>
      <li><strong>Trọng tâm lâm sàng:</strong> are of relevance. As pointed out by some authors, climate change is not only an ethical and justice issue, but it can also be considered a human rights challenge because it affects disproportionally poor and vulnerable individuals both in low- and high-income countries [ref 1, ref 2]. Promoting climate change literacy, helping medical institutions to reduce their environ- mental impact and ensuring that</li>
    </ul>
  </div>
</div>


<div class="my-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
  <div class="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2.5 flex items-center gap-1.5">
    <span>📚 Khung Chương Trình Đào Tạo (Curriculum Modules):</span>
  </div>
  <div class="flex flex-wrap gap-1.5">

    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Sustainable</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Imaging</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• C H A P T E R  O U T L I N E :</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Introduction</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Background</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Four Principles of</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Sustainable Health</span>
    <span class="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white border border-slate-200 text-slate-700 shadow-2xs">• Care</span>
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
      <p>Personal Protective Equipment (PPE) Iodinated Contrast Agents Gadolinium-based Contrast Agents Helium Ultrasound Microbubbles Miscellaneous Four Principles of Sustainable Health Care Ultrasound and Computed Tomography (CT) Magnetic Resonance Imaging (MRI) and Nuclear Medicine Ethical Considerations Preventable Disease Risk-Benefit Analysis Imaging Begets Imaging Avoiding an Apocalyptic Death Spiral Additional Energy Costs Transport Artificial Intelligence (AI) Test Your Knowledge</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Personal Protective Equipment (PPE) Iodinated Thuốc cản quang / Thuốc đối quang từ Gadolinium-based Thuốc cản quang / Thuốc đối quang từ Helium Siêu âm Microbubbles Miscellaneous Four Principles of Bền vững Health Care Siêu âm and Cắt lớp vi tính (CT) (CT) Cộng hưởng từ (MRI) (MRI) and Y học hạt nhân Ethical Considerations Preventable Disease Risk-Benefit Analysis Imaging Begets Imaging Avoiding an Apocalyptic Death Spiral Additional Energy Costs Transport Trí tuệ nhân tạo (AI) Test Your Knowledge</p>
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
      <p>Introduction The Climate Emergency is one of the largest threats to human health and wellbeing, a global health crisis of greater severity than the Covid-19 pandemic. Healthcare in general, and medical imaging in partic- ular, is an energy intensive activity with a substantial environmental impact. In recent years it has become increasingly clear than this environmental impact can lead to loss of human lives and livelihoods. intensive downstream treatment one that can continue when some diseases are potentially preventable? Although focusing on imaging, the content and themes of this chapter are applicable to most other areas of medicine. As healthcare providers we have an ethical responsibility to ensure that the care we deliver is not only safe and appropriate for the patient in front of us, but also sustainable and justifiable. This chapter will examine the carbon cost of imaging together with additional associated envi- ronmental pollutants, looking at several spe- cific imaging modalities, consumables and other related energy use such as transport. We will consider modifications to current practice which can help reduce the impact of imaging but will also contemplate broader questions related to how healthcare is delivered. Is the current model of energy</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Introduction The Climate Emergency is one of the largest threats to human health and wellbeing, a global health crisis of greater severity than the Covid-19 pandemic. Healthcare in general, and medical imaging in partic- ular, is an energy intensive activity with a substantial environmental impact. In recent years it has become increasingly clear than this environmental impact can lead to loss of human lives and livelihoods. intensive downstream treatment one that can continue when some diseases are potentially preventable? Although focusing on imaging, the content and themes of this chapter are applicable to most other areas of medicine. As healthcare providers we have an ethical responsibility to ensure that the care we deliver is not only safe and appropriate for the patient in front of us, but also Bền vững and justifiable. This chapter will examine the carbon cost of imaging together with additional associated envi- ronmental pollutants, looking at several spe- cific imaging modalities, consumables and other related energy use such as transport. We will consider modifications to current practice which can help reduce the impact of imaging but will also contemplate broader questions related to how healthcare is delivered. Is the current model of energy</p>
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
      <p>Sustainable Imaging Background billion out of the 52 billion metric tons of CO2 globally emitted in 2011 — or 5% of global C02 emissions.[ref 2] The Climate Emergency is one of the larg- est threats to human health and wellbeing. The health sectors of the United States, Austra- lia, England, and Canada emit a combined 748 million metric tons of carbon dioxide annually. If the health sectors of these countries were a sin- gle independent nation, they would rank seventh in the world for greenhouse gas emissions. [ref 3] Climate change is directly contributing to human- itarian emergencies from heatwaves, wildfires, floods, tropical storms and hurricanes and they are increasing in scale, frequency and intensity. While healthcare can undoubtedly deliver great benefits, it is increasingly clear that the environmental impact of healthcare-related emissions is also contributary to loss of human lives and livelihoods. Healthcare professionals and the public alike are ever more aware of the need to address sustainability in all healthcare activities and decisions. 37% of heat-related deaths are attributed to human-in- duced climate change. Heat-related deaths among those over 65 have risen by 70% in two decades. In 2020, 98 million more experienced food insecurity compared to the 1981–2010 average. The WHO conservatively projects 250 000 additional yearly deaths by the 2030s due to climate change impacts on diseases like malaria, undernutrition, diarrhoea and coastal flooding. [ref 1] In 2017, the World Bank, in collaboration with Health Care Without Harm, published an estimated calculation which found that the health care sector generated 2.6 Ref 1: https:www.who.inthealth-topicsclimate-change#tab=tab_1 Ref 2:: Climate-Smart Healthcare: Low-carbon and Resilience Strategies for the Health Sector. World Bank 2017 Ref 3: Sustainability in Health Care. Howard Hu, Gary Cohen, Bhavna Sharma, Hao Yin, Rob McConnell. Annual Review of Environment and Resources 2022 47:1, 173-196. https:www.annualreviews.orgcontentjournals10.1146annurev-environ-112320-095157</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Background billion out of the 52 billion metric tons of CO2 globally emitted in 2011 — or 5% of global C02 emissions.[ref 2] The Climate Emergency is one of the larg- est threats to human health and wellbeing. The health sectors of the United States, Austra- lia, England, and Canada emit a combined 748 million metric tons of carbon dioxide annually. If the health sectors of these countries were a sin- gle independent nation, they would rank seventh in the world for greenhouse gas emissions. [ref 3] Climate change is directly contributing to human- itarian emergencies from heatwaves, wildfires, floods, tropical storms and hurricanes and they are increasing in scale, frequency and intensity. While healthcare can undoubtedly deliver great benefits, it is increasingly clear that the environmental impact of healthcare-related emissions is also contributary to loss of human lives and livelihoods. Healthcare professionals and the public alike are ever more aware of the need to address sustainability in all healthcare activities and decisions. 37% of heat-related deaths are attributed to human-in- duced climate change. Heat-related deaths among those over 65 have risen by 70% in two decades. In 2020, 98 million more experienced food insecurity compared to the 1981–2010 average. The WHO conservatively projects 250 000 additional yearly deaths by the 2030s due to climate change impacts on diseases like malaria, undernutrition, diarrhoea and coastal flooding. [ref 1] In 2017, the World Bank, in collaboration with Health Care Without Harm, published an estimated calculation which found that the health care sector generated 2.6 Ref 1: https:www.who.inthealth-topicsclimate-change#tab=tab_1 Ref 2:: Climate-Smart Healthcare: Low-carbon and Resilience Strategies for the Health Sector. World Bank 2017 Ref 3: Sustainability in Health Care. Howard Hu, Gary Cohen, Bhavna Sharma, Hao Yin, Rob McConnell. Annual Review of Environment and Resources 2022 47:1, 173-196. https:www.annualreviews.orgcontentjournals10.1146annurev-environ-112320-095157</p>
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
      <p>Sustainable Imaging The Climate Crisis is a Health Crisis. Impact of climate change on human health (Source: U.S. Centers for Disease Control and Prevention) The diagram on the right demonstrates how the multifactorial impacts of global heating can com- bine to impact health: Diagram from: Duindam, D. Transitioning to Sustainable Healthcare: Decarbonising Healthcare Clinics, a Literature Review. Challenges 2022, 13, 68. https:doi.org10.3390challe13020068 Creative Commons Attribution 4.0 International</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging The Climate Crisis is a Health Crisis. Impact of climate change on human health (Source: U.S. Centers for Disease Control and Prevention) The diagram on the right demonstrates how the multifactorial impacts of global heating can com- bine to impact health: Diagram from: Duindam, D. Transitioning to Bền vững Healthcare: Decarbonising Healthcare Clinics, a Literature Review. Challenges 2022, 13, 68. https:doi.org10.3390challe13020068 Creative Commons Attribution 4.0 International</p>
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
      <p>Sustainable Imaging Within healthcare, medical imaging represents a significant proportion of carbon- based emissions, and also produces additional environmental pollution. Estimates vary, but imaging is thought to account for approximately 10% of health- care related emissions [ref 1], which would equate to around 0.5% of global emissions. deaths every year on this basis or using the higher estimate of 1% some 83,400 deaths per annum. Although some countries which have a high imag- ing-related energy use will utilise sustainably gen- erated electricity, when we remember that these estimated air pollution related premature deaths do not factor in the additional premature deaths WHO anticipates as the result of global heat- ing, the figures remain highly concerning. In 2016, CO2 emissions from magnetic res- onance imaging and computed tomogra- phy, calculated in 120 countries, accounted for 0.77% of total global emissions [ref 1]. Another estimate puts this propor- tion higher still at 1% [ref 2]. Whilst there is some variation amongst these figures, it is clear that medical imaging makes a significant contribution to greenhouse gas emissions. Recent research estimates that fossil fuel emissions causes 8.34 million premature deaths related to air pollution per year [ref 3]. Using the lower estimate of 0.5%, medical imaging would be responsible for 41,700 premature Ref 1 Picano E, Mangia C, D&#x27;Andrea A. Climate Change, Carbon Dioxide Emis- sions, and Medical Imaging Contribution. J Clin Med. 2022 Dec 27;12(1):215. doi: 10.3390jcm12010215. PMID: 36615016; PMCID: PMC9820937 Ref 2 The Lancet Digital Health. Curbing the carbon footprint of health care. Lan- cet Digit Health. 2023 Dec;5(12):e848. doi: 10.1016S2589-7500(23)00229- 7. PMID: 38000867 Ref 3 Lelieveld J, Haines A, Burnett R, Tonne C, KlingmÃ¼ller K, MÃ¼nzel T et al. Air pollution deaths attributable to fossil fuels: observational and modelling study BMJ 2023; 383 :e077784 doi:10.1136bmj-2023-077784</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Within healthcare, medical imaging đại diện cho / biểu hiện a significant proportion of carbon- based emissions, and also produces additional environmental pollution. Estimates vary, but imaging is thought to account for approximately 10% of health- care related emissions [ref 1], which would equate to around 0.5% of global emissions. deaths every year on this basis or using the higher estimate of 1% some 83,400 deaths per annum. Although some countries which have a high imag- ing-related energy use will utilise sustainably gen- erated electricity, when we remember that these estimated air pollution related premature deaths do not factor in the additional premature deaths WHO anticipates as the result of global heat- ing, the figures remain highly concerning. In 2016, CO2 emissions from magnetic res- onance imaging and computed tomogra- phy, calculated in 120 countries, accounted for 0.77% of total global emissions [ref 1]. Another estimate puts this propor- tion higher still at 1% [ref 2]. Whilst there is some variation amongst these figures, it is clear that medical imaging makes a significant contribution to greenhouse gas emissions. Recent research estimates that fossil fuel emissions causes 8.34 million premature deaths related to air pollution per year [ref 3]. Using the lower estimate of 0.5%, medical imaging would be responsible for 41,700 premature Ref 1 Picano E, Mangia C, D&#x27;Andrea A. Climate Change, Carbon Dioxide Emis- sions, and Medical Imaging Contribution. J Clin Med. 2022 Dec 27;12(1):215. doi: 10.3390jcm12010215. PMID: 36615016; PMCID: PMC9820937 Ref 2 The Lancet Digital Health. Curbing the carbon footprint of health care. Lan- cet Digit Health. 2023 Dec;5(12):e848. doi: 10.1016S2589-7500(23)00229- 7. PMID: 38000867 Ref 3 Lelieveld J, Haines A, Burnett R, Tonne C, KlingmÃ¼ller K, MÃ¼nzel T et al. Air pollution deaths attributable to fossil fuels: observational and modelling study BMJ 2023; 383 :e077784 doi:10.1136bmj-2023-077784</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 6 (Trang 14)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Sustainable Imaging Four Principles of Sustainable Healthcare Within healthcare, medical imaging represents a significant proportion of carbon- based emissions, and also produces additional environmental pollution. In considering how to deliver less harmful imaging services it is useful to recall the four principles of sustainable healthcare [Mortimer F, 2010]: Promoting health and preventing disease by tackling the causes of illnesses and inequalities. Streamlining care systems to minimise wasteful activities. 2. Patient Self-Care Empowering patients to take a greater role in managing their own health and healthcare. Prioritising treatments and technologies with a lower environmental impact. Mortimer F. The sustainable physician. Clin Med (Lond). 2010 Apr;10(2):110-1. doi: 10.7861clinmedicine.10-2-110. PMID: 20437974; PMCID: PMC4952075</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Four Principles of Bền vững Healthcare Within healthcare, medical imaging đại diện cho / biểu hiện a significant proportion of carbon- based emissions, and also produces additional environmental pollution. In considering how to deliver less harmful imaging services it is useful to recall the four principles of Bền vững healthcare [Mortimer F, 2010]: Promoting health and preventing disease by tackling the causes of illnesses and inequalities. Streamlining care systems to minimise wasteful activities. 2. Patient Self-Care Empowering patients to take a greater role in managing their own health and healthcare. Prioritising treatments and technologies with a lower environmental impact. Mortimer F. The Bền vững physician. Clin Med (Lond). 2010 Apr;10(2):110-1. doi: 10.7861clinmedicine.10-2-110. PMID: 20437974; PMCID: PMC4952075</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 7 (Trang 16)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Sustainable Imaging Imaging Modalities Medical Imaging or radiology utilises several different examination techniques or modalities, covered in detail elsewhere in the eBook for Undergraduate Education in Radiology. While radiology departments endeavour to use resources judiciously regardless of sustainability issues, examination of the relative carbon cost of different imaging techniques may be helpful in planning imaging departments of the future, and working out how imaging can best serve patients more broadly. Each modality has particular advantages and disadvantages in relation to demonstrating different body regions and pathologies, but there is also variation in the carbon footprint of each modality.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Imaging Modalities Medical Imaging or radiology utilises several different examination techniques or modalities, covered in detail elsewhere in the eBook for Undergraduate Education in Radiology. While radiology departments endeavour to use resources judiciously regardless of sustainability issues, examination of the relative carbon cost of different imaging techniques may be helpful in planning imaging departments of the future, and working out how imaging can best serve patients more broadly. Each modality has particular advantages and disadvantages in relation to demonstrating different body regions and pathologies, but there is also variation in the carbon footprint of each modality.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 8 (Trang 17)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Sustainable Imaging Ultrasound The use of sulphur hexafluoride microbubbles as contrast agent for ultrasound examinations increases the environmental impact (see Consumables: Ultrasound Microbubbles). Ultrasound does have some technical limitations, with visibility of the chest and abdomen partly limited by the ribs and bowel gas respectively and is known to be operator dependent, meaning reliability of findings is more variable compared to CT or MRI. However, image quality continues to improve with developing technol- ogy and in view of the relatively low carbon footprint ultrasound may become increasingly useful in settings where cross-sectional imaging resources are limited. In most situations ultrasound has the lowest greenhouse gas emissions, particularly compared to cross-sectional imaging. An abdominal ultrasound is estimated to produce 0.5 Kg CO2e, compared to 9.2 kg for an abdominal CT scan and 17.5kg for and abdominal MRI.</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Siêu âm The use of sulphur hexafluoride microbubbles as contrast agent for Siêu âm examinations increases the environmental impact (see Consumables: Siêu âm Microbubbles). Siêu âm does have some technical limitations, with visibility of the Lồng ngực and abdomen partly limited by the ribs and bowel gas respectively and is known to be operator dependent, meaning reliability of findings is more variable compared to CT or MRI. However, image quality continues to improve with developing technol- ogy and in view of the relatively low carbon footprint Siêu âm may become increasingly useful in settings where cross-sectional imaging resources are limited. In most situations Siêu âm has the lowest greenhouse gas emissions, particularly compared to cross-sectional imaging. An abdominal Siêu âm is estimated to produce 0.5 Kg CO2e, compared to 9.2 kg for an abdominal CT scan and 17.5kg for and abdominal MRI.</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 9 (Trang 18)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Sustainable Imaging Computed Tomography (CT) While an abdominal scan is estimated to produce 9.2 Kg CO2e, whole body scans or multi-phase acquisitions can result in some examinations exceeding 30Kg CO2e. Schöckel L et al {2020] estimated 350mil- lion CT examinations are performed glob- ally each year. Assuming a CO2e of 9.2Kg per examination, CT scans would contribute some 3.2 million tonnes of CO2 globally each year. Schöckel L, Jost G, Seidensticker P, Lengsfeld P, Palkowitsch P, Pietsch H. Developments in X-Ray Contrast Media and the Potential Impact on Computed Tomography. Invest Radiol. 2020 Sep;55(9):592-597. doi: 10.1097RLI.0000000000000696. PMID: 32701620</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Cắt lớp vi tính (CT) (CT) While an abdominal scan is estimated to produce 9.2 Kg CO2e, whole body scans or multi-phase acquisitions can result in some examinations exceeding 30Kg CO2e. Schöckel L et al {2020] estimated 350mil- lion CT examinations are performed glob- ally each year. Assuming a CO2e of 9.2Kg per examination, CT scans would contribute some 3.2 million tonnes of CO2 globally each year. Schöckel L, Jost G, Seidensticker P, Lengsfeld P, Palkowitsch P, Pietsch H. Developments in Tia X Contrast Media and the Potential Impact on Cắt lớp vi tính (CT). Invest Radiol. 2020 Sep;55(9):592-597. doi: 10.1097RLI.0000000000000696. PMID: 32701620</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 10 (Trang 19)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Sustainable Imaging Magnetic Resonance Imaging (MRI) MRI requires a very strong magnetic field to operate (most clinical scanners using field strength of 1.5 or 3 Tesla) &gt; see eBook chapter on MRI. The carbon cost of installing and maintaining supercon- ducting magnets is substantial (see also MRI: Helium). An estimate of carbon footprint suggests an abdominal MRI scan produces 17.5Kg CO2e, approximately double that of an abdominal CT scan and some 35 times the carbon cost of an abdominal ultrasound scan. [McAlister S, et al 2022] MRI often delivers information that is not readily provided by other imaging modalities, but this high energy consump- tion is prompting radiology departments to examine how to perform examinations in a more sustainable fashion. For example, implementation of power-save mode for 12 hours overnight instead of off mode on all out- patient MRI units in the United States could save U.S. health care 58 863.2–76 288.2 MW-hours, $8.2–$10.7 million, and 41 606.4–54 088.3 met- ric tons of CO2e [Wollen SA et al 2023].</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Cộng hưởng từ (MRI) (MRI) MRI requires a very strong magnetic field to operate (most clinical scanners using field strength of 1.5 or 3 Tesla) &gt; see eBook chapter on MRI. The carbon cost of installing and maintaining supercon- ducting magnets is substantial (see also MRI: Helium). An estimate of carbon footprint suggests an abdominal MRI scan produces 17.5Kg CO2e, approximately double that of an abdominal CT scan and some 35 times the carbon cost of an abdominal Siêu âm scan. [McAlister S, et al 2022] MRI often delivers information that is not readily provided by other imaging modalities, but this high energy consump- tion is prompting radiology departments to examine how to perform examinations in a more Bền vững fashion. For example, implementation of power-save mode for 12 hours overnight instead of off mode on all out- patient MRI units in the United States could save U.S. health care 58 863.2–76 288.2 MW-hours, $8.2–$10.7 million, and 41 606.4–54 088.3 met- ric tons of CO2e [Wollen SA et al 2023].</p>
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
      <p>Sustainable Imaging Nuclear Medicine Energy costs related to nuclear medicine imaging techniques including gamma cameras, SPECT and PET scanners are also likely to be substantial, although relatively little published literature exists currently. McAlister S, McGain F, Petersen M, Story D, Charlesworth K, Ison G, Barratt A. The car- bon footprint of hospital diagnostic imaging in Australia. Lancet Reg Health West Pac. 2022 May 3;24:100459. doi: 10.1016j.lanwpc.2022.100459. PMID: 35538935; PMCID: PMC9079346 Woolen SA, Becker AE, Martin AJ, Knoerl R, Lam V, Folsom J, Eusemann C, Hess CP, Deshpande V. Ecodesign and Operational Strategies to Reduce the Carbon Footprint of MRI for Energy Cost Savings. Radiology. 2023 May;307(4):e230441. doi: 10.1148radiol.230441. Epub 2023 Apr 25. Erratum in: Radiol- ogy. 2023 Jul;308(1):e239020. PMID: 37097133</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Y học hạt nhân Energy costs related to Y học hạt nhân imaging techniques including gamma cameras, SPECT and PET scanners are also likely to be substantial, although relatively little published literature exists currently. McAlister S, McGain F, Petersen M, Story D, Charlesworth K, Ison G, Barratt A. The car- bon footprint of hospital diagnostic imaging in Australia. Lancet Reg Health West Pac. 2022 May 3;24:100459. doi: 10.1016j.lanwpc.2022.100459. PMID: 35538935; PMCID: PMC9079346 Woolen SA, Becker AE, Martin AJ, Knoerl R, Lam V, Folsom J, Eusemann C, Hess CP, Deshpande V. Ecodesign and Operational Strategies to Reduce the Carbon Footprint of MRI for Energy Cost Savings. Radiology. 2023 May;307(4):e230441. doi: 10.1148radiol.230441. Epub 2023 Apr 25. Erratum in: Radiol- ogy. 2023 Jul;308(1):e239020. PMID: 37097133</p>
    </div>
  </div>
</div>


<div class="bilingual-card my-6 p-5 rounded-2xl bg-white border border-slate-200 shadow-xs hover:border-blue-300 transition-colors">
  <div class="flex items-center justify-between pb-3 mb-3 border-b border-slate-100">
    <div class="flex items-center gap-2">
      <span class="px-2 py-0.5 rounded text-[11px] font-black text-white bg-blue-600">CORE KNOWLEDGE</span>
      <span class="text-xs font-bold text-slate-500">Mục 12 (Trang 22)</span>
    </div>
    <span class="text-[11px] text-slate-400">ESR European Curriculum</span>
  </div>

  <div class="grid grid-cols-1 md:grid-cols-2 gap-4 lg:gap-8 items-start">
    <div class="en-col text-xs sm:text-sm text-slate-700 leading-relaxed font-normal">
      <div class="text-[11px] font-bold text-slate-400 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇬🇧 Original English Text:</span>
      </div>
      <p>Sustainable Imaging Transport In the UK, patient and staff transport is thought to account for approximately 10% of the National Health Service (NHS) carbon footprint. In England alone there are over 9.5bn NHS related road miles per year, accounting for around 3.5% of all road travel.[ref 1] While transport logistics are largely beyond the control of radiology departments, there is scope to modify working practice to reduce unnecessary travel: ”hub and spoke” service delivery where subspecial- ist radiologists attend district general hospitals to deliver examination lists closer to the local commu- nity, reducing travel to the tertiary centre Portable CT scanners and mammog- raphy units located at convenient sites within the community Image created by M. Jackson using Image Creator via Copilot App Modify working practice to utilise teleradiol- ogy or off-site systems to reduce unnec- essary staff commuting Ref 1: The NHS: Carbon Footprint Faculty of Public Health Special Interest Group document 2020 https:www.fph.org.ukmedia3126k9-fph-sig-nhs-carbon-footprint-final.pdf</p>
    </div>

    <div class="vi-col text-xs sm:text-sm text-slate-900 leading-relaxed font-normal md:border-l md:border-slate-200 md:pl-6">
      <div class="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-1.5 flex items-center gap-1">
        <span>🇻🇳 Bản dịch tiếng Việt chuyên khoa:</span>
      </div>
      <p>Bền vững Imaging Transport In the UK, patient and staff transport is thought to account for approximately 10% of the National Health Service (NHS) carbon footprint. In England alone there are over 9.5bn NHS related road miles per year, accounting for around 3.5% of all road travel.[ref 1] While transport logistics are largely beyond the control of radiology departments, there is scope to modify working practice to reduce unnecessary travel: ”hub and spoke” service delivery where subspecial- ist radiologists attend district general hospitals to deliver examination lists closer to the local commu- nity, reducing travel to the tertiary centre Portable CT scanners and mammog- raphy units located at convenient sites within the community Image created by M. Jackson using Image Creator via Copilot App Modify working practice to utilise teleradiol- ogy or off-site systems to reduce unnec- essary staff commuting Ref 1: The NHS: Carbon Footprint Faculty of Public Health Special Interest Group document 2020 https:www.fph.org.ukmedia3126k9-fph-sig-nhs-carbon-footprint-final.pdf</p>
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
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge According to a recent study how much iodinated contrast flowed into the Netherlands from Germany along the river Rhine in 2020?</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge According to a recent study how much iodinated contrast flowed into the Netherlands from Germany along the river Rhine in 2020?
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 2:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge Which of these imaging modalities typically has the highest carbon footprint per examination?</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge Which of these imaging modalities typically has the highest carbon footprint per examination?
      </div>
    </div>


    <div class="p-4 rounded-2xl bg-slate-800/80 border border-slate-700 text-xs sm:text-sm space-y-2">
      <div class="font-bold text-amber-300">Câu hỏi 3:</div>
      <div class="text-slate-300 leading-relaxed">Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of these imaging modalities typically has the highest carbon footprint per examination?</div>
      <div class="pt-2 border-t border-slate-700/60 text-slate-200 italic leading-relaxed">
        <strong class="text-emerald-400 not-italic">Dịch nghĩa &amp; Trọng tâm:</strong> Test Your Knowledge &gt;•&lt; FURTHER KNOWLEDGE Which of these imaging modalities typically has the highest carbon footprint per examination?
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
