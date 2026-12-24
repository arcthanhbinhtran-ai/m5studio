/*
  DANH SÁCH PLUGIN CỦA M5 STUDIO
  ------------------------------
  Thêm plugin mới: chép nguyên một khối { ... } bên dưới, dán thêm vào danh sách
  (nhớ dấu phẩy giữa hai khối), rồi sửa chữ. Không cần sửa file HTML nào.

  Các ô:
    id         : tên ngắn không dấu, không cách (dùng làm đường dẫn trang chi tiết)
    ten        : tên hiện trên web
    moTaNgan   : một dòng hiện trên thẻ
    moTa       : đoạn giới thiệu ở trang chi tiết
    phanMem    : phần mềm plugin chạy trong, ví dụ "AutoCAD", "SketchUp", "Revit".
                 Có từ 2 phần mềm trở lên thì trang Plugin tự hiện hàng nút lọc theo phần mềm.
    trangThai  : "mien-phi"  = Miễn phí
                 "pro"       = có giá (ghi giá ở ô gia, ví dụ "199.000đ")
                 "sap-ra-mat"= Sắp ra mắt (chưa có nút Tải)
    gia        : giá, để "" nếu chưa định
    phienBan   : ví dụ "3.0", để "" nếu chưa có
    luotTai    : số lượt tải, để null nếu không muốn hiện
    anh        : ảnh trên thẻ (đặt file vào assets/img/)
    anhChup    : danh sách ảnh chụp giao diện ở trang chi tiết, mỗi ảnh { anh, chu }
    video      : link YouTube (dán nguyên link), để "" nếu chưa có
    taiVe      : link tải, để "" nếu chưa có
    khoa       : (tuỳ chọn) file .m5k đã mã hoá (tools/ma-hoa-file.html) - tải cần mật khẩu.
                 Nhiều mật khẩu: liệt kê nhiều file, mỗi file mã hoá bằng một mật khẩu.
    tenFile    : tên file .zip khi tải về từ ô khoa
    github     : (tuỳ chọn) kho GitHub dạng "tên-tài-khoản/tên-kho". Có ô này thì web tự lấy
                 bản mới nhất trên GitHub Releases: nút Tải tải thẳng file .zip, số phiên bản
                 tự cập nhật. Ô phienBan / taiVe chỉ dùng khi không đọc được GitHub.
    duoiTai    : (tuỳ chọn) đuôi file nút Tải lấy từ GitHub, mặc định "zip" (SketchUp dùng "rbz")
    cachCai    : (tuỳ chọn) { vi, en } dòng hướng dẫn cài dưới nút Tải, thay cho chữ cài AutoCAD
    huongDan   : (tuỳ chọn) file PDF hướng dẫn, đặt trong assets/docs/. Có thì hiện nút "Hướng dẫn (PDF)".
    tinhNang   : danh sách tính năng, mỗi dòng một chuỗi
    yeuCau     : phiên bản AutoCAD hỗ trợ
    deXuat     : true = gắn nhãn ĐỀ XUẤT trên thẻ
    en         : (tuỳ chọn) bản tiếng Anh, hiện khi người xem chọn EN: moTaNgan, moTa, tinhNang,
                 yeuCau, anhChup (danh sách chú thích ảnh, đúng thứ tự), giaoDien (dòng nói
                 giao diện plugin là tiếng gì). Ô nào thiếu thì web dùng bản tiếng Việt.
*/
window.M5_PLUGINS = [
  {
    id: "m5-do-dac",
    ten: "M5 ĐO ĐẠC",
    moTaNgan: "Đo tổng chiều dài, diện tích hatch / polyline kín, soát chồng lấn.",
    moTa: "Chọn đường hay vùng trên bản vẽ là có ngay tổng chiều dài, tổng diện tích, kèm bảng kết quả từng đối tượng và từng layer. Polyline hở được kẻ đỏ chỗ hở và hỏi tự đóng; vùng chồng lấn được tô đỏ và trừ khỏi tổng nếu muốn. Số tổng tự chép sẵn, Ctrl+V là dán vào Excel hay Word.",
    phanMem: "AutoCAD",
    trangThai: "mien-phi",
    gia: "",
    phienBan: "4.2",
    luotTai: null,
    anh: "assets/img/m5dodac-dien-tich.png",
    anhChup: [
      { anh: "assets/img/m5dodac-chieu-dai.png", chu: "Bảng kết quả tổng chiều dài" },
      { anh: "assets/img/m5dodac-dien-tich.png", chu: "Bảng kết quả diện tích, có trừ chồng lấn" },
      { anh: "assets/img/m5dodac-chua-kin.png", chu: "Phát hiện polyline chưa đóng kín" }
    ],
    video: "https://youtu.be/KkD2ICXNS90",
    taiVe: "https://github.com/arcthanhbinhtran-ai/m5-do-dac/releases/latest",
    github: "arcthanhbinhtran-ai/m5-do-dac",
    huongDan: "assets/docs/M5DODAC_HuongDan.pdf",
    tinhNang: [
      "Tổng chiều dài polyline, line, cung tròn, spline, elip",
      "Kiểm tra vạt (chamfer): từ hai đầu vạt tới điểm giao bao nhiêu",
      "Diện tích hatch và polyline kín, ra m² hoặc ha",
      "Soát và trừ phần chồng lấn, tô đỏ chỗ trùng",
      "Kẻ đỏ chỗ hở của polyline chưa kín, tự đóng nếu muốn",
      "Chuyển spline / elip sang polyline, làm mượt polyline",
      "Chia đều đường: đặt điểm, cắt rời, chèn block (xoay, lật)",
      "Thay block, đổi tên, đổi điểm gốc, bật Annotative khỏi mở Block Editor",
      "Tự kiểm tra bản mới"
    ],
    yeuCau: "AutoCAD 2015 – 2027",
    deXuat: true,
    en: {
      moTaNgan: "Total lengths and areas of hatches / closed polylines, with overlap checking.",
      moTa: "Select lines or areas in your drawing and instantly get the total length and total area, with a result table per object and per layer. Open polylines get a red mark at the gap and an offer to close them; overlapping areas are shaded red and can be subtracted from the total. The total is copied for you — just Ctrl+V into Excel or Word.",
      anhChup: [
        "Total length result table",
        "Area result table, with overlaps subtracted",
        "Finds polylines that are not closed"
      ],
      tinhNang: [
        "Total length of polylines, lines, arcs, splines, ellipses",
        "Chamfer check: distances from both chamfer ends to the corner",
        "Area of hatches and closed polylines, in m² or ha",
        "Find and subtract overlaps, shaded red",
        "Red marks on gaps of open polylines, close them if you want",
        "Convert splines / ellipses to polylines, smooth polylines",
        "Divide a path evenly: points, split pieces or blocks (rotate, mirror)",
        "Replace blocks, rename, change base point, toggle Annotative without the Block Editor",
        "Built-in update check"
      ],
      giaoDien: "Interface language: Vietnamese for now (an English interface is planned). Installer, updates and results work the same for everyone."
    }
  },
  {
    id: "alo",
    ten: "ALO",
    moTaNgan: "Tạo layout hàng loạt, bộ bản vẽ, field khung tên, sheet set và in PDF cả bộ.",
    moTa: "Dành cho người dựng hồ sơ nhiều bản vẽ: quét khung trong Model và tạo layout hàng loạt, quản lý bộ bản vẽ (số hiệu, tên, tỉ lệ, ngày), gán field khung tên để sửa một chỗ là mọi bản vẽ theo, đọc / sửa / thêm bản vẽ vào sheet set (.dst), xuất nhập Excel và in PDF cả bộ có mục lục theo nhóm.",
    phanMem: "AutoCAD",
    trangThai: "mien-phi",
    gia: "",
    phienBan: "1.8",
    luotTai: null,
    anh: "assets/img/alo-bo-ban-ve.png",
    anhChup: [
      { anh: "assets/img/alo-bo-ban-ve.png", chu: "Bảng bộ bản vẽ: số hiệu, tên, tỉ lệ, ngày, chia nhóm" },
      { anh: "assets/img/alo-sheet-set.png", chu: "Tab Sheet set: sửa hàng loạt file .dst, Excel, in PDF cả bộ" },
      { anh: "assets/img/alo-khung-ten.png", chu: "Tab Khung tên: đặt khung tên, ghi giá trị, gán field" },
      { anh: "assets/img/alo-cap-nhat.png", chu: "Tự kiểm tra và tải bản mới" }
    ],
    video: "",
    taiVe: "https://github.com/arcthanhbinhtran-ai/alo/releases/latest",
    github: "arcthanhbinhtran-ai/alo",
    huongDan: "assets/docs/ALO_HuongDan.pdf",
    tinhNang: [
      "Tạo layout hàng loạt từ khung bản vẽ trong Model",
      "Bộ bản vẽ: đánh số, chia nhóm, ghi xuống bản vẽ",
      "Gán field Sheet Set vào khung tên",
      "Tạo, đọc, sửa file sheet set (.dst), vòng Excel",
      "In PDF cả bộ chạy ngầm, vẽ tiếp được trong lúc in",
      "Ghi khung tên, gán field vào file dwg khác mà không cần mở",
      "Tự kiểm tra bản mới"
    ],
    yeuCau: "AutoCAD 2015 – 2027",
    deXuat: false,
    en: {
      moTaNgan: "Batch layouts, drawing sets, title block fields, sheet sets and whole-set PDF printing.",
      moTa: "For anyone producing multi-sheet drawing sets: scan the frames in Model space and create layouts in bulk, manage the drawing list (number, title, scale, date), link title block attributes to Sheet Set fields so one edit updates every sheet, read / edit / add sheets to real Sheet Set Manager files (.dst), round-trip with Excel, and print the whole set to one PDF with group bookmarks.",
      tinhNang: [
        "Create layouts in bulk from drawing frames in Model space",
        "Drawing list: numbering, grouping, write back to the drawing",
        "Link title blocks to Sheet Set fields",
        "Create, read and edit sheet set files (.dst), Excel round-trip",
        "Print the whole set to PDF in the background while you keep drawing",
        "Fill title blocks and fields in other DWG files without opening them",
        "Built-in update check"
      ],
      anhChup: [
        "Drawing list: number, title, scale, date, groups",
        "Sheet set tab: bulk-edit .dst files, Excel, whole-set PDF",
        "Title block tab: place title blocks, fill values, link fields",
        "Checks for and downloads new versions"
      ],
      giaoDien: "Interface language: Vietnamese for now (an English interface is planned). Installer, updates and results work the same for everyone."
    }
  },
  {
    id: "alo-lite",
    ten: "ALO Lite",
    moTaNgan: "Bản ALO cho AutoCAD LT 2024+: tạo layout hàng loạt, danh sách bản vẽ, khung tên, tạo và sửa sheet set.",
    moTa: "AutoCAD LT không nạp được plugin .NET nên không dùng được ALO bản đầy đủ. ALO Lite viết bằng AutoLISP, chạy trên AutoCAD LT 2024 trở lên (và AutoCAD thường 2021+), với cửa sổ giao diện M5 riêng: logo, nút to, tự co giãn theo màn hình 16 – 32 inch. Quét khung trong Model và tạo layout hàng loạt từ một layout mẫu, khung nhìn tự chọn tỉ lệ chuẩn và xoay theo khung; danh sách bản vẽ sửa thẳng trong bảng, đánh số lại, ghi / đọc khung tên; sửa nhiều bằng Excel; tạo bộ sheet set (.dst) có nhóm, số hiệu, tên, tỉ lệ, ngày; mở bộ có sẵn để sửa, thêm layout, gỡ sheet rồi ghi ngược an toàn (chép dự phòng, đếm lại sau khi ghi).",
    phanMem: "AutoCAD",
    trangThai: "mien-phi",
    gia: "",
    phienBan: "0.12",
    luotTai: null,
    anh: "assets/img/alo-lite.png",
    anhChup: ["assets/img/alo-lite-0.7.png"],
    video: "assets/video/ALOLite_HuongDan.mp4?v=0.9",
    taiVe: "https://github.com/arcthanhbinhtran-ai/alo-lite/releases/latest",
    github: "arcthanhbinhtran-ai/alo-lite",
    tinhNang: [
      "Quét khung trong Model (block hoặc rectang, cả khung xoay)",
      "Tạo layout hàng loạt từ layout mẫu, tự chọn tỉ lệ, khoá khung nhìn",
      "Danh sách bản vẽ: số hiệu, tên, tỉ lệ, ngày, đánh số lại",
      "Ghi vào / đọc từ khung tên",
      "Sửa nhiều bằng Excel (.csv)",
      "Tạo sheet set (.dst): nhóm, số hiệu, tên, tỉ lệ, ngày — đúng thứ tự",
      "Sửa bộ sheet set có sẵn: đánh số lại, đổi nhóm, ô riêng, qua Excel",
      "Mở và ghi .dst ngay trên máy chỉ có AutoCAD LT",
      "Thêm layout của bản vẽ đang mở vào bộ, gỡ sheet khỏi bộ",
      "Giao diện M5: logo, nút to, cỡ chữ A− / A+, vừa màn 16 – 32 inch",
      "Tab ALO Lite trên ribbon (AutoCAD LT), tự kiểm tra bản mới",
      "Chưa có: field, in PDF cả bộ — dùng ALO bản đầy đủ"
    ],
    yeuCau: "AutoCAD LT 2024 – 2027 (cả AutoCAD 2021 – 2027)",
    deXuat: false,
    en: {
      moTaNgan: "ALO for AutoCAD LT 2024+: batch layouts, drawing list, title blocks, create and edit sheet sets.",
      moTa: "AutoCAD LT cannot load .NET plugins, so the full ALO does not run there. ALO Lite is written in AutoLISP and runs on AutoCAD LT 2024 and later (and regular AutoCAD 2021+): scan frames in Model space and create layouts in bulk from a template layout, with the viewport scale picked automatically and rotated to match the frame; a drawing list with renumbering and title block read / write; bulk edits through Excel; creates Sheet Set (.dst) files with groups, numbers, titles, scale and date for the Sheet Set Manager; opens existing sets to edit numbers, titles, groups and custom properties, renumber, round-trip through Excel and write back safely. A test release, being refined.",
      tinhNang: [
        "Scan frames in Model space (blocks or rectangles, rotated too)",
        "Create layouts in bulk from a template layout, auto scale, locked viewports",
        "Drawing list: number, title, scale, date, renumbering",
        "Write to / read from title blocks",
        "Bulk edits through Excel (.csv)",
        "Create sheet sets (.dst): groups, numbers, titles, scale, date — in order",
        "Edit existing sheet sets: renumber, regroup, custom properties, via Excel",
        "ALO Lite ribbon tab (AutoCAD LT), built-in update check",
        "Not yet: adding / removing sheets, fields, whole-set PDF — use the full ALO"
      ],
      yeuCau: "AutoCAD LT 2024 – 2027 (also AutoCAD 2021 – 2027)",
      giaoDien: "Interface language: Vietnamese for now. Install: unzip, double-click CaiDat.bat, type ALOL."
    }
  },
  {
    id: "ihl",
    ten: "IHL",
    moTaNgan: "In PDF hàng loạt theo khung bản vẽ hoặc theo từng tab Layout — miễn phí cho sinh viên quy hoạch.",
    moTa: "Tự tìm các khung bản vẽ trong Model (hoặc từng tab Layout) và in ra PDF hàng loạt, gộp một file hoặc tách từng file, đặt tên theo bản vẽ. Có bảng In nâng cao để chọn đúng khung cần in, nhớ cách in của từng bản vẽ, tự soát trang in ra có trắng không. Miễn phí cho sinh viên khoa quy hoạch.",
    phanMem: "AutoCAD",
    trangThai: "mien-phi",
    gia: "",
    phienBan: "1.1",
    luotTai: null,
    anh: "assets/img/ihl-bang.png",
    anhChup: [
      { anh: "assets/img/ihl-bang.png", chu: "Bảng IHL: 4 bước — thiết lập in, khung in, xuất file, danh sách khung" },
      { anh: "assets/img/ihl-layout.png", chu: "In theo từng tab Layout: tích chọn layout cần in" },
      { anh: "assets/img/ihl-nang-cao.png", chu: "In nâng cao: sơ đồ khung trên bản vẽ, bấm để bỏ / lấy lại" },
      { anh: "assets/img/ihl-cap-nhat.png", chu: "Tự kiểm tra và tải bản mới" }
    ],
    video: "",
    taiVe: "https://github.com/arcthanhbinhtran-ai/ihl/releases/latest",
    github: "arcthanhbinhtran-ai/ihl",
    huongDan: "assets/docs/IHL_HuongDan.pdf",
    tinhNang: [
      "Tự nhận khung bản vẽ theo block",
      "In theo khung trong Model hoặc theo từng tab Layout",
      "In PDF gộp một file hoặc tách từng khung",
      "Nhớ cách in của từng bản vẽ",
      "Tự soát trang in ra bị trắng",
      "Tự kiểm tra bản mới"
    ],
    yeuCau: "AutoCAD 2018 – 2027",
    deXuat: false,
    en: {
      moTaNgan: "Batch PDF printing by drawing frame or by layout tab — free for planning students.",
      moTa: "Finds the drawing frames in Model space (or every Layout tab) and prints them to PDF in one go — one combined file or one file per sheet, named after each drawing. An advanced print panel lets you pick exactly which frames to print, remembers the print settings of each drawing and checks whether any printed page came out blank. Free for urban planning students.",
      tinhNang: [
        "Detects drawing frames by block",
        "Print by frames in Model space or by Layout tab",
        "One combined PDF or one file per frame",
        "Remembers print settings per drawing",
        "Warns about blank printed pages",
        "Built-in update check"
      ],
      anhChup: [
        "IHL panel: 4 steps — print setup, frames, output, frame list",
        "Print by Layout tab: tick the layouts to print",
        "Advanced printing: frame map on the drawing, click to skip / add back",
        "Checks for and downloads new versions"
      ],
      giaoDien: "Interface language: Vietnamese for now (an English interface is planned). Installer, updates and results work the same for everyone."
    }
  },
  {
    id: "hot-tree",
    ten: "Library asset",
    moTaNgan: "Rải cây, người, xe trong SketchUp: thư viện có sẵn 10 cây, 44 người, 4 xe, bấm để đặt, xoay và co giãn ngẫu nhiên, thả xuống địa hình.",
    moTa: "Bấm lên mô hình để đặt cây, người, xe — chân mẫu nằm đúng điểm bấm. Có sẵn thư viện 10 cây, 44 người (2D, luôn quay mặt về camera) và 4 xe; thêm thư mục .skp của bạn nếu muốn, có ảnh xem trước, tích nhiều mẫu thì mỗi lần bấm lấy ngẫu nhiên. Xoay và co giãn ngẫu nhiên để hàng cây trông tự nhiên, thả mọi thứ xuống mặt đất dốc chỉ một nút. Giao diện tiếng Anh, gọn; hướng dẫn PDF và video tiếng Việt. Bản thử, đang hoàn thiện.",
    phanMem: "SketchUp",
    trangThai: "sap-ra-mat",
    gia: "25.000 đ",
    phienBan: "1.0",
    luotTai: null,
    anh: "assets/img/hot-tree.png",
    anhChup: [
      { anh: "assets/img/hot-tree-toan-canh.jpg", chu: "Cây, người, xe rải trên đất dốc có đường" },
      { anh: "assets/img/hot-tree-thu-vien.jpg", chu: "Thư viện: thẻ Trees / People / Cars, mẫu có sẵn, bấm ảnh để tích" },
      { anh: "assets/img/hot-tree-dat.jpg", chu: "Place People + Along Path: người đúng cỡ, xe xếp dọc đường" },
      { anh: "assets/img/hot-tree-ngau-nhien.jpg", chu: "Rotate + Scale: mỗi cây một hướng, một cỡ" },
      { anh: "assets/img/hot-tree-tha.jpg", chu: "Drop to Terrain: chân cây chạm đúng mặt đất dốc" }
    ],
    video: "assets/video/HOTTREE_HuongDan.mp4?v=0.7",
    taiVe: "https://github.com/arcthanhbinhtran-ai/m5-rai-cay/releases/latest",
    github: "arcthanhbinhtran-ai/m5-rai-cay",
    huongDan: "assets/docs/HOTTREE_HuongDan.pdf?v=0.7",
    duoiTai: "rbz",
    muaMa: {
      vi: "<b>Dùng thử 30 lần đặt</b>, sau đó cần mã kích hoạt <b>25.000 đ</b> (một mã dùng mọi máy). Mua: quét mã QR bên cạnh (mức 25k), sửa nội dung chuyển khoản thành <b>HOTTREE + số điện thoại của bạn</b>, rồi nhắn <a href=\"https://www.facebook.com/M5Studiovn\" target=\"_blank\" rel=\"noopener\">Facebook M5 STUDIO</a> để nhận mã. Nhập mã ở ô cuối cửa sổ HOT TREE, hoặc <b>Extensions › HOT TREE › Enter Code</b>.",
      en: "<b>30 free placements</b>, then an activation code for <b>25,000 VND</b> (one code works on all your computers). To buy: scan the QR code (25k), set the transfer message to <b>HOTTREE + your phone number</b>, then message <a href=\"https://www.facebook.com/M5Studiovn\" target=\"_blank\" rel=\"noopener\">M5 STUDIO on Facebook</a> to get your code. Enter it at the bottom of the HOT TREE window, or <b>Extensions › HOT TREE › Enter Code</b>."
    },
    cachCai: {
      vi: "Tải file <b>.rbz</b>, mở SketchUp: <b>Extensions › Extension Manager › Install Extension</b> rồi chọn file vừa tải. Không thấy thanh công cụ: <b>View › Toolbars › HOT TREE</b>.",
      en: "Download the <b>.rbz</b> file, then in SketchUp open <b>Extensions › Extension Manager › Install Extension</b> and pick it. Toolbar missing: <b>View › Toolbars › HOT TREE</b>."
    },
    tinhNang: [
      "Load Library: thẻ Trees / People / Cars — mẫu có sẵn + thư mục .skp của bạn, có ảnh xem trước",
      "Place Tree / Place People / Place Car: bấm để đặt, tích nhiều mẫu thì lấy ngẫu nhiên",
      "Cây cao ngẫu nhiên 1500 – 2400 mm (sửa được); người và xe luôn đúng cỡ thật",
      "Along Path: chọn một đường, xe xếp dọc đường, cách nhau 8 – 15 m",
      "Có sẵn 10 cây, 44 người (2D quay mặt về camera), 4 xe: ô tô con, SUV, bán tải, xe máy",
      "Random Rotate / Random Scale / Rotate + Scale cho cây; xe chỉ xoay, người giữ nguyên",
      "Drop to Terrain: thả cây, người, xe xuống mặt đất dốc bên dưới",
      "Một nút HOT TREE, cửa sổ trắng đỏ; đặt xuống tự vào layer 099 - plants / 095 - human / 098 - vehicles",
      "Dùng thử 30 lần đặt, mã kích hoạt 25.000 đ dùng mọi máy; tự báo khi có bản mới"
    ],
    yeuCau: "SketchUp 2017 trở lên",
    deXuat: false,
    en: {
      moTaNgan: "Place trees, people and cars in SketchUp: built-in library of 10 trees, 44 people, 4 cars, click to place, random rotation and scale, drop to terrain.",
      moTa: "Click on the model to place trees, people and cars — the base lands exactly where you click. Comes with 10 trees, 44 people (2D, always facing the camera) and 4 cars; add your own .skp folder if you like, with previews; tick several models and each click picks one at random. Random rotation and scale make rows of trees look natural, and one button drops everything onto sloped ground. Compact English interface; PDF guide and video in Vietnamese. A test release, being refined.",
      tinhNang: [
        "Load Library: Trees / People / Cars tabs — built-in models + your own .skp folder, with previews",
        "Place Tree / Place People / Place Car: click to place, random pick when several are ticked",
        "Trees get a random height of 1500 – 2400 mm (editable); people and cars stay true size",
        "Along Path: select a line, cars line up along it 8 – 15 m apart",
        "Built-in: 10 trees, 44 people (2D, face the camera), 4 cars: sedan, SUV, pickup, motorbike",
        "Random Rotate / Random Scale / Rotate + Scale for trees; cars only rotate, people stay as they are",
        "Drop to Terrain: drop trees, people and cars onto the sloped surface below",
        "One HOT TREE button, white and red window; objects go on layers 099 - plants / 095 - human / 098 - vehicles",
        "30 free placements, then a 25,000 VND activation code for all your computers; tells you when an update is out"
      ],
      anhChup: [
        "Trees, people and cars on sloped ground with a road",
        "Library: Trees / People / Cars tabs, built-in models, click a picture to tick it",
        "Place People + Along Path: true-size people, cars lined up along the road",
        "Rotate + Scale: every tree gets its own direction and size",
        "Drop to Terrain: tree bases land exactly on the slope"
      ],
      yeuCau: "SketchUp 2017 and later",
      giaoDien: "Interface language: English. The PDF guide and video captions are in Vietnamese."
    }
  },
  {
    id: "max-import-pro",
    ten: "MAX IMPORT PRO",
    moTaNgan: "Mở file 3ds Max ngay trong Blender, không cần 3ds Max: nhập hàng loạt, tự nối vật liệu.",
    moTa: "Chọn một thư mục model .max (tải từ 3dsky, thư viện…) là Blender nhập hết, mỗi file một collection. Tự nối vật liệu VRay / Corona kể cả ảnh nằm sau Falloff, Mix; tự tìm texture; sửa góc xoay, cây cha-con, đơn vị mm / cm / m và đọc modifier FFD để model đúng hướng, đúng kích thước. Vải, gỗ để độ nhám vừa phải, không bóng như kính.",
    phanMem: "Blender",
    trangThai: "sap-ra-mat",
    gia: "",
    phienBan: "0.5",
    luotTai: null,
    anh: "assets/img/max-import-pro-the.png",
    anhChup: [
      { anh: "assets/img/max-import-pro-gioi-thieu.png", chu: "Giới thiệu: từ thư mục .max vào Blender trong một lần bấm" },
      { anh: "assets/img/max-import-pro-so-sanh.png", chu: "Thử trên 3 giường: so với addon gốc dùng một mình" }
    ],
    video: "",
    taiVe: "",
    khoa: ["assets/files/max-import-pro.m5k", "assets/files/max-import-pro-2.m5k"],
    tenFile: "MAX_Import_Pro_v0.5.zip",
    cachCai: {
      vi: "Bản thử cho admin, cần mật khẩu. Cài: mở Blender → Edit → Preferences → Get Extensions → mũi tên ⌄ góc phải → <b>Install from Disk</b> → chọn file .zip. Trong 3D Viewport bấm <b>N</b>, mở tab <b>MAX</b>. Không cần cài 3ds Max hay addon nào khác.",
      en: "Preview build for admins, password required. Install: in Blender, Edit → Preferences → Get Extensions → ⌄ menu → <b>Install from Disk</b> → pick the .zip. Press <b>N</b> in the 3D Viewport and open the <b>MAX</b> tab. No 3ds Max or other add-on needed."
    },
    tinhNang: [
      "Nhập nhiều file .max hoặc cả thư mục (kể cả thư mục con), mỗi file một collection",
      "Tự nối vật liệu VRay / Corona, dò cả ảnh nằm sau Falloff, Mix, Color Correction",
      "Tự tìm texture trong thư mục model hoặc thư mục texture riêng",
      "Sửa góc xoay, quan hệ cha-con: giường, ghế đứng đúng hướng",
      "Tự đoán đơn vị file mm / cm / m (có thể chọn tay)",
      "Đọc modifier FFD 2x2x2 / 3x3x3 / 4x4x4",
      "Tạo UV box cho mesh thiếu UV",
      "Vật liệu không bóng như kính: độ nhám tối thiểu chỉnh được",
      "Không trùng vật liệu giữa các file, ghi log từng file"
    ],
    yeuCau: "Blender 4.2 trở lên",
    deXuat: false,
    en: {
      moTaNgan: "Open 3ds Max files right in Blender, no 3ds Max needed: batch import with materials.",
      moTa: "Pick a folder of .max models and Blender imports them all, one collection per file. VRay / Corona materials are rebuilt, including bitmaps hidden behind Falloff or Mix maps; textures are found automatically; rotations, parenting, units and FFD modifiers are fixed so models come in upright and at the right size. Fabric and wood stay matte instead of glassy.",
      anhChup: [
        "Overview: from a .max folder into Blender in one click",
        "Tested on 3 beds, compared with the original add-on alone"
      ],
      tinhNang: [
        "Import many .max files or whole folders, one collection per file",
        "Rebuild VRay / Corona materials, incl. bitmaps behind Falloff, Mix, Color Correction",
        "Find textures in the model folder or an extra texture folder",
        "Fix rotations and parenting so furniture stands the right way",
        "Detect file units mm / cm / m (or set them yourself)",
        "Read FFD 2x2x2 / 3x3x3 / 4x4x4 modifiers",
        "Box UVs for meshes without UVs",
        "Matte materials: adjustable minimum roughness",
        "No shared materials between files, per-file log"
      ],
      yeuCau: "Blender 4.2 or newer",
      giaoDien: "Interface language: Vietnamese without diacritics."
    }
  },
  {
    id: "m5-scene-tools",
    ten: "M5 SCENE TOOLS",
    moTaNgan: "Scene như SketchUp cho Blender: lưu góc cam + ẩn/hiện, cô lập đối tượng, chỉnh cam, cut view.",
    moTa: "Lưu mỗi góc nhìn thành một scene giống SketchUp: camera, đối tượng ẩn/hiện, phương án, ngày/đêm. Bấm là chuyển. Kèm cô lập đối tượng như Isolate của 3ds Max, đưa cam về tầm mắt người đứng 1,2–1,5 m, chỉnh cut view từng 5 cm, bảng toạ độ camera, và tab Khối để đưa gốc về giữa khối, sửa kích thước tổng theo mm hoặc m.",
    phanMem: "Blender",
    trangThai: "sap-ra-mat",
    gia: "",
    phienBan: "1.0",
    luotTai: null,
    anh: "assets/img/m5-scene-tools-the.png",
    anhChup: [],
    video: "",
    taiVe: "",
    khoa: ["assets/files/m5-scene-tools.m5k"],
    tenFile: "M5_Scene_Tools_v1.0.zip",
    cachCai: {
      vi: "Bản thử cho admin, cần mật khẩu. Cài: Blender → Edit → Preferences → Add-ons → <b>Install from Disk</b> → chọn file .zip → tick bật. Trong 3D Viewport bấm <b>N</b>, mở tab <b>M5 Scene</b> / <b>M5 Khối</b>.",
      en: "Preview build for admins, password required. Install: Blender → Edit → Preferences → Add-ons → <b>Install from Disk</b> → pick the .zip → enable. Press <b>N</b> in the 3D Viewport, open the <b>M5 Scene</b> / <b>M5 Khối</b> tabs."
    },
    tinhNang: [
      "Scene giống SketchUp: lưu camera, ẩn/hiện, phương án, ngày/đêm — bấm là chuyển",
      "Cô lập đối tượng đang chọn (Alt+Q), bấm lại để hiện tất cả",
      "Cam đi theo chuột, cam ngang tầm mắt 1,2–1,5 m, không chúc / nghiêng",
      "Cut view: chỉnh từng 5 cm, xem giới hạn cắt ngay trên khung nhìn",
      "Bảng toạ độ, góc xoay, tiêu cự, shift của camera — sửa trực tiếp",
      "Tab Khối: đưa gốc về giữa khối, sửa kích thước X/Y/Z theo mm hoặc m",
      "Giao diện Việt / Anh, đổi bằng một nút"
    ],
    yeuCau: "Blender 4.2 trở lên",
    deXuat: false,
    en: {
      moTaNgan: "SketchUp-style scenes for Blender: camera + visibility per view, isolate, camera tools, cut view.",
      moTa: "Save each view as a SketchUp-like scene: camera, hidden/shown objects, design option, day/night. Click to switch. Also isolate selection like 3ds Max, eye-level camera at 1.2–1.5 m, cut view in 5 cm steps, a camera coordinates panel, and a Block tab to centre the origin and edit overall size in mm or m.",
      tinhNang: [
        "SketchUp-like scenes: camera, visibility, option, day/night — click to switch",
        "Isolate selection (Alt+Q), click again to show all",
        "Fly camera with the mouse, eye-level camera at 1.2–1.5 m, no tilt",
        "Cut view in 5 cm steps, with limits shown in the viewport",
        "Camera position, rotation, focal length and shift panel",
        "Block tab: origin to centre, edit X/Y/Z size in mm or m",
        "Vietnamese / English interface, one-click switch"
      ],
      yeuCau: "Blender 4.2 or newer",
      giaoDien: "Interface language: Vietnamese or English (switchable)."
    }
  },
  {
    id: "m5-blender-su",
    ten: "M5 BLENDER SU",
    moTaNgan: "Chép – dán 2 chiều SketchUp ↔ Blender: giữ vật liệu, texture, UV, group lồng nhau và Tag.",
    moTa: "Chọn đối tượng trong SketchUp, sang Blender bấm Ctrl+V là có model kèm vật liệu, texture, UV và cây group / component (thành collection lồng nhau). Ctrl+Shift+V dán đúng vị trí. Chiều ngược lại: chọn trong Blender bấm Ctrl+C, sang SketchUp dán, collection thành group có tên. Đồng bộ Tag (Layer) của SketchUp với collection của Blender, kèm bộ phím điều hướng Blender kiểu SketchUp.",
    phanMem: "Blender",
    trangThai: "sap-ra-mat",
    gia: "",
    phienBan: "1.3.0",
    luotTai: null,
    anh: "assets/img/m5-blender-su-the.svg",
    anhChup: [],
    video: "",
    taiVe: "",
    khoa: ["assets/files/m5-blender-su.m5k"],
    tenFile: "M5_Blender_SU_v1.3.0.zip",
    cachCai: {
      vi: "Bản thử cho admin, cần mật khẩu. File .zip gồm 2 phần. Blender: Edit → Preferences → Add-ons → <b>Install from Disk</b> → chọn <b>Blender/m5_blender_su.zip</b> → tick bật (Sidebar › <b>M5 SU</b>). SketchUp: Extensions → Extension Manager → <b>Install Extension</b> → chọn <b>SketchUp/M5_Blender_SU.rbz</b>; gán Ctrl+V / Ctrl+Shift+V cho lệnh dán từ Blender.",
      en: "Preview build for admins, password required. The .zip has 2 parts. Blender: Edit → Preferences → Add-ons → <b>Install from Disk</b> → pick <b>Blender/m5_blender_su.zip</b> → enable (Sidebar › <b>M5 SU</b>). SketchUp: Extensions → Extension Manager → <b>Install Extension</b> → pick <b>SketchUp/M5_Blender_SU.rbz</b>; map Ctrl+V / Ctrl+Shift+V to the paste-from-Blender commands."
    },
    tinhNang: [
      "SketchUp → Blender: Ctrl+V dán tại con trỏ 3D, Ctrl+Shift+V dán đúng vị trí",
      "Chế độ Basic / Full: Full giữ texture, UV, độ trong, thông số PBR",
      "Group / component lồng nhau thành collection lồng nhau",
      "Blender → SketchUp: Ctrl+C, collection thành group có tên, giữ vật liệu và UV",
      "Đồng bộ Tag (Layer) SketchUp ↔ collection Blender, giữ màu tag",
      "Cài một chạm bộ phím điều hướng Blender kiểu SketchUp"
    ],
    yeuCau: "Blender 4.2 trở lên · SketchUp 2017 trở lên",
    deXuat: false,
    en: {
      moTaNgan: "Two-way SketchUp ↔ Blender copy-paste: materials, textures, UVs, nested groups and Tags.",
      moTa: "Select objects in SketchUp, press Ctrl+V in Blender and the model arrives with materials, textures, UVs and its group / component tree as nested collections. Ctrl+Shift+V pastes in place. The other way: select in Blender, Ctrl+C, paste in SketchUp; collections become named groups. SketchUp Tags (Layers) sync with Blender collections, plus a SketchUp-style navigation keymap for Blender.",
      tinhNang: [
        "SketchUp → Blender: Ctrl+V at the 3D cursor, Ctrl+Shift+V in place",
        "Basic / Full modes: Full keeps textures, UVs, opacity, PBR values",
        "Nested groups / components become nested collections",
        "Blender → SketchUp: Ctrl+C, collections become named groups, materials and UVs kept",
        "SketchUp Tags (Layers) ↔ Blender collections sync, tag colours kept",
        "One-click SketchUp-style navigation keymap for Blender"
      ],
      yeuCau: "Blender 4.2 or newer · SketchUp 2017 or newer",
      giaoDien: "Interface language: English."
    }
  },
  {
    id: "m5-link-sb",
    ten: "M5 LINK SB",
    moTaNgan: "Liên kết SketchUp ↔ Blender bằng 2 nút: Nhận từ SketchUp, Gửi sang SketchUp.",
    moTa: "Bản gọn của cầu nối: không cần nhớ phím tắt, chỉ 2 nút trên thanh tiêu đề khung 3D của Blender. Nhận từ SketchUp đưa model kèm vật liệu, texture và Tag (thành collection có màu); Gửi sang SketchUp đưa đối tượng đang chọn về lại SketchUp.",
    phanMem: "Blender",
    trangThai: "sap-ra-mat",
    gia: "",
    phienBan: "1.2.0",
    luotTai: null,
    anh: "assets/img/m5-link-sb-the.svg",
    anhChup: [],
    video: "",
    taiVe: "",
    khoa: ["assets/files/m5-link-sb.m5k"],
    tenFile: "M5_Link_SB_v1.2.0.zip",
    cachCai: {
      vi: "Bản thử cho admin, cần mật khẩu. File .zip gồm 2 phần. Blender: Edit → Preferences → Add-ons → <b>Install from Disk</b> → chọn <b>Blender/m5_link_sb.zip</b> → tick bật (nút ở thanh tiêu đề khung 3D và Sidebar › <b>M5 Link SB</b>). SketchUp: Extensions → Extension Manager → <b>Install Extension</b> → chọn <b>SketchUp/M5_Link_SB.rbz</b>.",
      en: "Preview build for admins, password required. The .zip has 2 parts. Blender: Edit → Preferences → Add-ons → <b>Install from Disk</b> → pick <b>Blender/m5_link_sb.zip</b> → enable (buttons in the 3D View header and Sidebar › <b>M5 Link SB</b>). SketchUp: Extensions → Extension Manager → <b>Install Extension</b> → pick <b>SketchUp/M5_Link_SB.rbz</b>."
    },
    tinhNang: [
      "2 nút: Nhận từ SketchUp / Gửi sang SketchUp, không cần phím tắt",
      "Giữ vật liệu, texture, UV",
      "Tag SketchUp thành collection Blender có màu, gửi về giữ màu tag"
    ],
    yeuCau: "Blender 4.2 trở lên · SketchUp 2023 trở lên",
    deXuat: false,
    en: {
      moTaNgan: "SketchUp ↔ Blender link with 2 buttons: Receive from SketchUp, Send to SketchUp.",
      moTa: "The compact bridge: no shortcuts to remember, just 2 buttons in Blender's 3D View header. Receive brings the model in with materials, textures and Tags (as coloured collections); Send pushes the selected objects back to SketchUp.",
      tinhNang: [
        "2 buttons: Receive from SketchUp / Send to SketchUp, no shortcuts",
        "Keeps materials, textures, UVs",
        "SketchUp Tags become coloured Blender collections and back"
      ],
      yeuCau: "Blender 4.2 or newer · SketchUp 2023 or newer",
      giaoDien: "Interface language: Vietnamese."
    }
  },
  {
    id: "phanlo",
    ten: "M5 PHÂN LÔ",
    moTaNgan: "LISP quy hoạch phân lô: tạo ranh lô nhỏ từ hatch, đánh số, nhãn + dim, block tròn lô lớn, thống kê Excel.",
    moTa: "Từ bản vẽ chỉ có hatch lô lớn và đường chia lô, PHANLO tự cắt ra ranh từng lô nhỏ, đánh số theo đường đi, đặt nhãn lô tự xoay theo cạnh dài nhất kèm kích thước, nạp block tròn NHÃN LÔ TRÒN cho từng lô lớn (diện tích, tầng cao, MĐXD, HSSDĐ, số lô) và xuất bảng thống kê ra Excel. Làm theo 5 bước trên một bảng lệnh.",
    phanMem: "AutoCAD",
    trangThai: "sap-ra-mat",
    gia: "",
    phienBan: "1.2",
    luotTai: null,
    anh: "assets/img/phanlo-bang.png",
    anhChup: [
      { anh: "assets/img/phanlo-ranh-lo.png", chu: "Bước 1: từ hatch lô lớn ra ranh từng lô nhỏ" },
      { anh: "assets/img/phanlo-nhan-lo.png", chu: "Bước 2: nhãn lô tự xoay theo cạnh dài nhất, kèm kích thước" },
      { anh: "assets/img/phanlo-block-tron.png", chu: "Bước 4: block tròn lô lớn tự điền diện tích, số lô" }
    ],
    video: "",
    taiVe: "",
    khoa: ["assets/files/phanlo.m5k"],
    tenFile: "PHANLO_v1.2.zip",
    huongDan: "assets/docs/PHANLO_HuongDan.pdf",
    cachCai: {
      vi: "Bản thử cho admin, cần mật khẩu. Cài: giải nén → trong AutoCAD gõ <b>APPLOAD</b> → chọn <b>TL_PHANLO.lsp</b> → gõ <b>PHANLO</b>. Hướng dẫn PDF có trong file zip.",
      en: "Preview build for admins, password required. Install: unzip → in AutoCAD type <b>APPLOAD</b> → pick <b>TL_PHANLO.lsp</b> → type <b>PHANLO</b>. A PDF guide is inside the zip."
    },
    tinhNang: [
      "Tạo ranh lô nhỏ từ hatch lô lớn + đường chia lô (3.600 lô trong vài giây)",
      "Đánh số lô theo đường đi, ký hiệu khu tự động",
      "Nhãn lô tự xoay theo cạnh dài nhất, tự co cho vừa lô, khoá tỉ lệ 3 trục",
      "Kích thước cạnh lô (dim) tự động",
      "Block tròn NHÃN LÔ TRÒN: diện tích, tầng cao, MĐXD, HSSDĐ, số lô",
      "Xuất Excel + bảng thống kê đầu hồi / giữa dãy"
    ],
    yeuCau: "AutoCAD 2021 trở lên (bản đầy đủ)",
    deXuat: false,
    en: {
      moTaNgan: "Subdivision LISP: small-lot boundaries from hatches, numbering, labels + dims, round block per block, Excel stats.",
      moTa: "From a drawing with only large-block hatches and dividing lines, PHANLO cuts out each small lot, numbers lots along a path, places lot labels rotated to the longest edge with dimensions, fills a round block for each large block (area, floors, coverage, FAR, lot count) and exports statistics to Excel. Five steps in one dialog.",
      tinhNang: [
        "Small-lot boundaries from large-block hatches + dividing lines",
        "Lot numbering along a path, automatic block codes",
        "Labels rotated to the longest edge, scaled to fit, uniform scale locked",
        "Automatic lot edge dimensions",
        "Round block per large block: area, floors, coverage, FAR, lot count",
        "Excel export + corner / mid-row statistics table"
      ],
      yeuCau: "AutoCAD 2021 or newer (full version)",
      anhChup: ["Step 1: small-lot boundaries from large-block hatches", "Step 2: labels rotated to the longest edge, with dimensions", "Step 4: round block filled with area and lot count"],
      giaoDien: "Interface language: Vietnamese."
    }
  }
];
