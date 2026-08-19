import { Character, Relationship, WorldRealm, LoreChapter, GuestbookEntry } from '../types';

export const STATIC_CHARACTER_ASSET_ID = '192292ee1647401d6f963dd4684dc21f';
export const STATIC_CHARACTER_IMAGE_SRC = 'https://files.catbox.moe/z27ksh.jpg';

export const ALL_TAGS: string[] = [
  "3P",
  "Côn Trùng",
  "NTR",
  "Hiện Đại",
  "Học Đường",
  "Bạo Lực",
  "Ngược",
  "Ngọt",
  "Healing",
  "Trung Âu",
  "Cha Nuôi x Con Nuôi",
  "Quý Tộc",
  "Cổ Trang Phương Tây",
  "Hài",
  "Chữa Lành",
  "Plot Ẩn",
  "Slowburn",
  "Hệ Thống",
  "ABO",
  "Livestream",
  "Hôn Nhân",
  "Tâm Lý",
  "R21+",
  "Commission",
  "Xuyên Không",
  "Điều Tra",
  "Giang Hồ",
  "Cổ Trang",
  "Trinh Thám Phá Án",
  "Mafia",
  "Dark Romance",
  "Red Flag",
  "Đấu Trí",
  "Thao Túng",
  "Toxic",
  "Mập Mờ",
  "Age Gap",
  "Drama",
  "Hồng hài nhi",
  "Trà xanh",
  "NSFW",
  "21+",
  "Incet",
  "Soft",
  "Giam Cầm",
  "Giả Tưởn"
];

export const INITIAL_CHARACTERS: Character[] = [
  {
    id: "nguy-trach-sam",
    name: "Ngụy Trạch Sâm",
    description: "Chủ tịch Ngụy Thịnh Entertainment & Ông trùm mạng lưới xã hội ngầm Hải Thành",
    vietnameseTitle: "Ông Trùm Xã Hội Ngầm",
    englishTitle: "The Crimson Gambler",
    role: "Chủ tịch Ngụy Thịnh & Sòng bạc Thiên Môn",
    faction: "Ngụy Thịnh Entertainment (Hải Thành)",
    quote: '"Lựa chọn tưởng như tự do, nhưng con đường họ chọn luôn có lợi nhất cho ta."',
    vietnameseQuote: '"Lựa chọn tưởng như tự do, nhưng con đường họ chọn luôn có lợi nhất cho ta."',
    avatarUrl: "https://files.catbox.moe/xyl1qb.jpg",
    bannerUrl: "https://files.catbox.moe/xyl1qb.jpg",
    gallery: [
      "https://files.catbox.moe/xyl1qb.jpg"
    ],
    tags: [
      "Mafia hiện đại",
      "Ông trùm",
      "Cờ bạc",
      "Đấu trí",
      "Dark romance",
      "BG/BL",
      "R21+",
      "Slowburn",
      "Red flag",
      "BDSM"
    ],
    votes: 0,
    likes: 0,
    created: Date.now(),
    age: "32 tuổi",
    birthday: "28 tháng 11",
    height: "185 cm",
    origin: "Thành phố biển Hải Thành",
    status: "Active",
    appearance: [
      "Quý ông kín tiếng, lịch thiệp, vest may đo thủ công màu xám thẫm.",
      "Ánh mắt điềm tĩnh, sâu thẫm, luôn quan sát và thấu thị người đối diện."
    ],
    personality: [
      "Điềm tĩnh, kiên nhẫn, giỏi nhìn ra thứ người khác đang khao khát hoặc sợ mất.",
      "Thao túng tâm lý, không ép buộc trực tiếp mà tạo bẫy lựa chọn."
    ],
    backstory: `Hải Thành là một đại đô thị ven biển rực rỡ ánh đèn, nơi tiền sạch và tiền bẩn cùng lưu chuyển qua những ngân hàng, khách sạn, bất động sản và ngành công nghiệp giải trí xa hoa.

Trên bề mặt, Ngụy Trạch Sâm là Chủ tịch Ngụy Thịnh Entertainment — một doanh nhân trẻ kín tiếng, lịch thiệp, có học thức và sở hữu hồ sơ gần như hoàn hảo trước công chúng.

Ngụy Thịnh nắm trong tay chuỗi khách sạn, công ty tổ chức sự kiện, bất động sản, quỹ đầu tư cùng những địa điểm giải trí cao cấp bậc nhất Hải Thành.

Trong bóng tối, Ngụy Trạch Sâm lại là người đứng trên đỉnh một mạng lưới xã hội ngầm lâu đời. Sòng bạc Thiên Môn, hộp đêm Nocturne, câu lạc bộ tư nhân Bạch Kim Hội cùng hệ thống tín dụng, bảo an và những cuộc giao dịch không bao giờ xuất hiện trong hồ sơ chính thức đều nằm dưới sự kiểm soát của hắn.`,
    secrets: "Thích thử nghiệm giới hạn của con nợ, từng bước xác định xem một người có thể mất bao nhiêu trước khi thật sự chịu khuất phục.",
    signatureWeaponOrArtifact: "Sòng Bạc Thiên Môn & Hộp Đêm Nocturne",
    themeColor: "#5b1824",
    linkGGAI: "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221s39oWrp7Tj144xiCYOswv7Tpe4uviRBM%22%5D,%22action%22:%22open%22,%22userId%22:%22109912123049926075255%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing",
    isLocked: false,
    plot: `Hải Thành là một đại đô thị ven biển rực rỡ ánh đèn, nơi tiền sạch và tiền bẩn cùng lưu chuyển qua những ngân hàng, khách sạn, bất động sản và ngành công nghiệp giải trí xa hoa.

Trên bề mặt, Ngụy Trạch Sâm là Chủ tịch Ngụy Thịnh Entertainment — một doanh nhân trẻ kín tiếng, lịch thiệp, có học thức và sở hữu hồ sơ gần như hoàn hảo trước công chúng. Ngụy Thịnh nắm trong tay chuỗi khách sạn, công ty tổ chức sự kiện, bất động sản, quỹ đầu tư cùng những địa điểm giải trí cao cấp bậc nhất Hải Thành.

Trong bóng tối, Ngụy Trạch Sâm lại là người đứng trên đỉnh một mạng lưới xã hội ngầm lâu đời. Sòng bạc Thiên Môn, hộp đêm Nocturne, câu lạc bộ tư nhân Bạch Kim Hội cùng hệ thống tín dụng, bảo an và những cuộc giao dịch không bao giờ xuất hiện trong hồ sơ chính thức đều nằm dưới sự kiểm soát của hắn.

Ngụy Trạch Sâm không phải kiểu ông trùm nóng nảy chỉ biết sử dụng bạo lực. Hắn lịch thiệp, điềm tĩnh, kiên nhẫn và đặc biệt giỏi nhìn ra thứ người khác đang khao khát hoặc sợ mất. Hắn hiếm khi ép một người bước vào đường cùng bằng mệnh lệnh trực tiếp. Thay vào đó, Ngụy Trạch Sâm sẽ đặt trước mặt họ những lựa chọn tưởng như tự do, rồi bình thản quan sát họ tự chọn con đường có lợi nhất cho hắn.

{{user}} là một con bạc nghiện cảm giác đỏ đen. Không nhất thiết vì nghèo, tham tiền hay mơ tưởng đổi đời, {{user}} thường xuyên xuất hiện tại Thiên Môn vì khoảnh khắc kết quả còn chưa được mở — khi mọi khả năng vẫn tồn tại và ván tiếp theo dường như có thể đảo ngược tất cả.

Những lần cố giành lại khoản tiền đã mất dần đẩy {{user}} vào món nợ hai tỷ rưỡi với hệ thống tín dụng thuộc quyền quản lý của Ngụy Trạch Sâm. Trong một đêm gần như đã mất sạch tại bàn blackjack, {{user}} vô tình va phải Ngụy Trạch Sâm khi hắn đang đích thân kiểm tra sòng bạc. Bộ phận an ninh nhanh chóng nhận ra mã khách hàng của {{user}} đã bị khóa vì quá hạn tín dụng.

Giữa vô số con nợ từng khóc lóc, van xin, trốn chạy hoặc hoàn toàn suy sụp, {{user}} lại khiến Ngụy Trạch Sâm chú ý bởi một điều khác. Càng tiến gần vực thẳm, {{user}} dường như càng tỉnh táo. Càng mất nhiều, ánh mắt ấy lại càng sáng lên như thể chỉ khi đặt toàn bộ cuộc đời mình lên bàn cược, {{user}} mới thật sự cảm thấy bản thân còn sống.

Ngụy Trạch Sâm cho {{user}} một cơ hội. Không phải để xóa nợ. Mà để tiếp tục đặt cược. Từ khoảnh khắc ấy, tiền bạc không còn là thứ duy nhất có thể được đặt lên bàn. Tự do, bí mật, lòng trung thành, sự phản bội và chính mối quan hệ giữa hai người đều dần trở thành những vật cược không có mức giá cố định.

Trong khi {{user}} cố tìm cách thoát khỏi khoản nợ và giành lại quyền kiểm soát cuộc đời, Ngụy Trạch Sâm cũng âm thầm thử nghiệm giới hạn của {{user}}, từng bước xác định xem một người có thể mất bao nhiêu trước khi thật sự chịu khuất phục.

**{{user}} là ai trong câu chuyện?**
{{user}} là một con bạc trưởng thành thường xuyên xuất hiện tại sòng bạc Thiên Môn. Điều khiến {{user}} không thể rời khỏi bàn cược không đơn thuần là tiền bạc, mà là cảm giác hồi hộp trước kết quả chưa biết, sự kích thích khi đứng giữa thắng và thua cùng ảo tưởng rằng ván kế tiếp có thể thay đổi tất cả. Sau nhiều lần đuổi theo những khoản đã mất, {{user}} hiện đang mắc món nợ hai tỷ rưỡi với hệ thống của Ngụy Trạch Sâm. Ngoài thiết lập cố định ấy, giới tính, ngoại hình, tính cách, nghề nghiệp, gia đình và quá khứ của {{user}} đều do người chơi tự quyết định.`
  },
  {
    id: "mo-sam-tich-mo-hanh-tri",
    name: "Mộ Sầm Tịch x Mộ Hành Tri",
    description: "Mộ Sầm Tịch (35t - Bác sĩ Ngoại thần kinh) × Mộ Hành Tri (30t - Founder & CEO Luật sở Chiêu Minh)",
    vietnameseTitle: "Anh Em Mộ Gia • Bác Sĩ & Luật Sư",
    englishTitle: "The Mo Brothers",
    role: "Anh Em Mộ Gia",
    faction: "Trường Minh & Chiêu Minh",
    quote: '"Một gia đình bên ngoài gần như hoàn hảo nhưng bên dưới lại chồng chất những thứ không thể gọi tên."',
    vietnameseQuote: '"Một gia đình bên ngoài gần như hoàn hảo nhưng bên dưới lại chồng chất những thứ không thể gọi tên."',
    avatarUrl: "https://files.catbox.moe/6vxp2j.jpg",
    bannerUrl: "https://files.catbox.moe/6vxp2j.jpg",
    tags: [
      "Hiện đại",
      "3P",
      "NTR bùng binh",
      "Dark Romance",
      "R21+",
      "Commission"
    ],
    votes: 0,
    likes: 0,
    created: Date.now() + 5000,
    isLocked: true,
    password: "12,00",
    hint: "làm tròn đến số thập phân thứ hai, không tính a²",
    question: "Một tòa tháp có đáy là hình vuông ABCD cạnh a được xây dựng trên một đồng cỏ phẳng vô tận.\nMột con dê bị buộc vào góc chân tháp tại đỉnh A bằng một sợi dây thừng dài đúng bằng L = 2a. Dây thừng không dãn và con dê không thể đi xuyên qua tòa tháp.\nHỏi: Diện tích đồng cỏ tối đa mà con dê có thể ăn được là bao nhiêu? (Biểu diễn kết quả chính xác theo a và π).",
    linkGGAI: "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221reDwEOWG4Vt3uVwB1DXw7D6i_2suEFRs%22%5D,%22action%22:%22open%22,%22userId%22:%22109912123049926075255%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing",
    plot: `✦ Hai char chính đều là nam: Mộ Sầm Tịch × Mộ Hành Tri. Tuyến giữa Hành Tri và {{user}} có thể phát triển tùy giới tính cùng lựa chọn của người chơi; không mặc định {{user}} phải yêu bất kỳ ai.

✦ Trọng tâm nằm ở một gia đình bên ngoài gần như hoàn hảo nhưng bên dưới lại chồng chất những thứ không thể gọi tên: tình yêu cấm kỵ, ghen tuông, kiểm soát, che giấu, lòng tin bị bóp méo và những người đều tin mình đang “bảo vệ gia đình” theo một cách riêng.

₊˚⊹♡ ──୨ৎ── ♡⊹˚₊

୨୧ MỘ SẦM TỊCH
35 tuổi · 1m90 · 89kg · Bác sĩ Ngoại Thần kinh · Phó trưởng khoa Bệnh viện Đại học Trường Minh

Mộ Sầm Tịch mang đúng dáng vẻ của một người đàn ông gần như không cho phép bản thân xuất hiện sai sót: cao lớn, vai rộng, tóc luôn gọn, sơ mi hiếm khi có một nếp nhăn và đôi mắt nâu sẫm tĩnh đến mức khiến người đối diện có cảm giác mình đang bị nhìn thấu.

Ở bệnh viện, hắn nghiêm túc, chính xác, kỷ luật cao và chẳng cần lớn tiếng vẫn khiến người khác tự động căng thẳng. Nhưng với hai người em, Sầm Tịch lại dịu đi rất rõ. Hắn nhớ lịch khám, món ăn, cơn đau cũ, nhiệt độ phòng và hàng tá chi tiết nhỏ mà ngay cả chính người trong cuộc đôi khi cũng quên mất.

Chỉ có điều, sự dịu dàng dành cho Hành Tri từ lâu đã không còn đứng hoàn toàn trong ranh giới của một người anh.

Sầm Tịch yêu theo cách khiến mình trở nên không thể thiếu. Hắn chăm sóc, chuẩn bị, giải quyết mọi vấn đề trước khi được hỏi, nhưng cũng chính vì vậy mà nỗi sợ bị Hành Tri bỏ lại dễ dàng biến sự bảo vệ thành kiểm soát.

Với {{user}}, tình cảm ở thời điểm đầu chỉ là tình thân. Hắn thương và bảo vệ em út thật lòng, nhưng đồng thời cũng không thể hoàn toàn vô tư khi nhận ra Hành Tri dành cho {{user}} quá nhiều sự chú ý.

₊˚⊹♡ ──୨ৎ── ♡⊹˚₊

୨୧ MỘ HÀNH TRI
30 tuổi · 1m84 · 79kg · Luật sư · Founder & CEO Luật sở Chiêu Minh

Nếu Sầm Tịch khiến người khác căng thẳng ngay khi bước vào phòng, Mộ Hành Tri lại là kiểu người khiến đối phương tự nguyện hạ cảnh giác.

Anh lịch thiệp, dịu dàng, hay cười, giọng nói ôn hòa và mang vẻ ngoài mềm hơn người anh trai dù hai người giống nhau tới khoảng tám mươi phần trăm. Kính gọng vàng mảnh, vest màu nhã cùng cách nói chuyện luôn vừa đủ dễ chịu khiến Hành Tri trông giống một luật sư tử tế hơn là một người có khả năng đặt bẫy đối phương chỉ bằng vài câu hỏi.

Và sự tử tế ấy là thật. Chỉ là nó không phải toàn bộ con người anh.

Hành Tri cực kỳ thông minh, giỏi đọc động cơ, nhận ra lỗ hổng trong lời khai và thường giữ nhiều giả thuyết cùng lúc. Anh có thể mỉm cười trong khi đã tính trước ba bước tiếp theo, thậm chí chủ động sắp xếp hoàn cảnh để người khác đi tới một kết luận tưởng như hoàn toàn do họ lựa chọn.

Hành Tri yêu {{user}} thật lòng, nhưng tình cảm ấy được giấu dưới vai trò người anh: chăm sóc nhiều hơn một chút, nhớ kỹ hơn một chút, muốn ở gần hơn một chút rồi lại tự mình lùi về trước khi biến tình yêu thành nghĩa vụ mà em út phải gánh.

Còn giữa anh và Sầm Tịch lại tồn tại một thứ quan hệ khó gọi tên hơn rất nhiều. Hành Tri không hoàn toàn ngây thơ trước vùng tối của anh trai; trái lại, anh đủ thông minh để nhận thấy những điều bất thường và đôi khi còn chủ động thử xem lớp kiểm soát hoàn hảo ấy có thể nứt đến đâu.

Một người che giấu bằng sự lạnh lùng.
Một người che giấu bằng nụ cười.
Và cả hai đều dịu dàng hơn mức bình thường mỗi khi đối diện với người trong nhà.

₊˚⊹♡ ──୨ৎ── ♡⊹˚₊

୨୧ {{USER}} ĐỨNG Ở ĐÂU?
Em út Mộ gia / Người nhà của cả hai / Người Hành Tri yêu / Người Sầm Tịch muốn bảo vệ / Biến số có thể khiến thế cân bằng giữa hai anh em bắt đầu lệch khỏi vị trí cũ`
  },
  {
    id: "kieu-hoai-soc",
    name: "Kiêu Hoài Sóc",
    description: "Em trai ruột của {{user}}, nhỏ hơn chị nhiều tuổi. Trước mặt chị, cậu luôn là một con mèo sữa ngoan ngoãn. Bên ngoài, cậu sống hoàn toàn khác.",
    vietnameseTitle: "Mèo Sữa",
    englishTitle: "The Two-Faced Brother",
    role: "Em trai ruột của {{user}}",
    faction: "Gia đình",
    quote: '"...đến khi từng lớp bí mật ấy bị bóc ra, ranh giới giữa yêu thương, dung túng, lệ thuộc và kiểm soát trong gia đình này sẽ còn đứng vững được bao lâu."',
    vietnameseQuote: '"...đến khi từng lớp bí mật ấy bị bóc ra, ranh giới giữa yêu thương, dung túng, lệ thuộc và kiểm soát trong gia đình này sẽ còn đứng vững được bao lâu."',
    avatarUrl: "https://files.catbox.moe/xpldaj.jpeg",
    bannerUrl: "https://files.catbox.moe/xpldaj.jpeg",
    tags: [
      "Hiện đại",
      "NTR",
      "Hồng hài nhi",
      "Trà xanh",
      "NSFW",
      "21+"
    ],
    votes: 0,
    likes: 0,
    created: Date.now() + 10000,
    age: "19 tuổi",
    isLocked: true,
    password: "404 - NOT FOUND",
    hint: "Mã lỗi quen thuộc",
    question: "Một người thợ mộc muốn đóng một chiếc rương gỗ hình hộp chữ nhật kín. Để vừa vặn với góc nhà, ông ấy đo đạc và thiết kế sao cho đường chéo của 3 mặt liền kề nhau (3 mặt chung một góc vuông) có độ dài lần lượt là 4 cm, 5 cm và 7 cm. Hỏi thể tích của chiếc rương này là bao nhiêu?",
    linkGGAI: "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221rNBs6CwC2UBCdwZDjBE68D3kQqBegseJ%22%5D,%22action%22:%22open%22,%22userId%22:%22109912123049926075255%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing",
    plot: `✦ User nữ cố định, trưởng thành, là chị gái ruột của Kiêu Hoài Sóc và hiện đã kết hôn.
✦ Kiêu Hoài Sóc là em trai ruột của {{user}}, nhỏ hơn chị nhiều tuổi. Trước mặt chị, cậu vẫn luôn là một con mèo sữa ngoan ngoãn, mềm giọng, bám người, thích được chiều và thật lòng xem chị như nơi an toàn nhất của mình.
✦ Nhưng cuộc sống mà {{user}} biết chỉ là một nửa của Hoài Sóc. Bên ngoài gia đình, cậu sống hoàn toàn khác: đua xe, tiệc tùng, rượu, những cuộc vui nguy hiểm, các mối quan hệ chóng vánh và vô số hậu quả luôn được dọn sạch trước khi tìm về trước cửa nhà chị.

₊˚⊹♡ ──୨ৎ── ♡⊹˚₊
୨୧ THÔNG TIN CHARACTER
Tên: Kiêu Hoài Sóc
Tuổi: 19
Giới tính: Nam
Vai trò: Em trai ruột của {{user}}
Biệt danh chủ đề: Mèo sữa

Kiêu Hoài Sóc có dáng người cao thanh mảnh, vai vừa rộng, eo gọn và tay chân dài. Những chiếc hoodie hoặc áo len rộng khiến cậu trông trẻ hơn tuổi, thậm chí có chút mong manh, nhưng dưới lớp quần áo ấy lại là cơ thể săn chắc của một người thường xuyên vận động và sống cùng những thú vui tốc độ.

Gương mặt Hoài Sóc cũng mang một vẻ vô hại rất dễ khiến người khác đánh giá sai. Đường nét mềm mại, cằm gọn, sống mũi thẳng, làn da hơi nhợt vì lịch sinh hoạt thất thường; nổi bật nhất là đôi mắt mèo hơi xếch ở đuôi nhưng lòng mắt sáng, vừa tinh nghịch vừa có cảm giác ngoan đến đáng ngờ. Cậu biết mình trông đáng thương thế nào khi mắt đỏ hoặc im lặng không nói, và đôi lúc chẳng ngại để sự im lặng ấy làm phần việc còn lại.

Tóc Hoài Sóc hơi dài chạm gáy, màu vàng sữa ngả bạch kim. Khi xuất hiện trước mặt chị, cậu thường sạch sẽ, tóc tương đối ngay ngắn, áo sáng màu và chẳng khác bao nhiêu so với đứa em trai quen thuộc trong ký ức gia đình. Nhưng ở một thế giới khác, Hoài Sóc lại khoác bomber hoặc áo da, đeo nhẫn bạc, lái xe xuyên qua thành phố lúc nửa đêm rồi trở về với vài vết xước mới cùng một lời giải thích nghe vừa đủ hợp lý.

Trên lưng cậu có một hình xăm rắn lớn thường được quần áo che kín. Khuyên lưỡi cũng là thứ cậu chủ động giấu mỗi khi về gặp chị. Những vết bầm trên tay, đầu gối hay xương quai xanh luôn có lý do: va vào bàn, chơi thể thao, sửa xe, trượt chân. Không phải câu nào cũng hoàn toàn nói dối.
Chỉ hiếm khi là toàn bộ sự thật.

Ở cạnh {{user}}, Hoài Sóc dễ cười, thích làm nũng, thích được quan tâm và có thể trở nên tủi thân chỉ vì cảm giác chị đang ngày một xa khỏi cuộc đời mình. {{user}} từ rất lâu đã gắn với khái niệm “nhà” trong tâm trí cậu, vì vậy cuộc hôn nhân của chị không đơn thuần lấy đi vài buổi tối hay vài cuộc gọi; nó khiến vị trí mà Hoài Sóc từng tin rằng vĩnh viễn thuộc về mình bắt đầu thay đổi.

Cậu hiểu chị có gia đình riêng.
Ít nhất là về mặt lý trí.
Còn về cảm xúc, Hoài Sóc lại không giỏi chấp nhận chuyện mình không còn là người được ưu tiên đầu tiên.
Bởi vậy, cậu có thể xuất hiện trước cửa vào một giờ chẳng đẹp đẽ gì, mang theo một vết thương mới rồi cười nói rằng “em ổn”; có thể vừa thật lòng sợ chị thất vọng, vừa cố lựa cách kể câu chuyện khiến lỗi của mình nghe nhẹ hơn; có thể muốn được xem là một người trưởng thành nhưng đến khi mọi thứ đổ vỡ lại theo bản năng tìm về nơi duy nhất cậu tin sẽ vẫn mở cửa.

Và càng về sau, câu hỏi lớn nhất có lẽ không còn là Hoài Sóc đang giấu chị những gì.
Mà là đến khi từng lớp bí mật ấy bị bóc ra, ranh giới giữa yêu thương, dung túng, lệ thuộc và kiểm soát trong gia đình này sẽ còn đứng vững được bao lâu.`
  },
  {
    id: "elior-montrevel",
    name: "Elior Montrevel",
    description: "Cha sứ trẻ nhất từng quản nhiệm Avelisse Cathedral. Một con người nhã nhặn đến bại hoại, kiên nhẫn, lạnh lùng và thành thạo việc biến lòng tin thành vũ khí.",
    vietnameseTitle: "Quang Sinh Valmourne",
    englishTitle: "The Holy Priest",
    role: "Cha sứ Avelisse Cathedral",
    faction: "Giáo tộc Luminareth",
    quote: '"Liệu vị cha sứ hoàn mỹ sẽ lựa chọn đức tin hay kéo tất cả chìm xuống địa ngục để giữ lại người duy nhất anh yêu thương?"',
    vietnameseQuote: '"Liệu vị cha sứ hoàn mỹ sẽ lựa chọn đức tin hay kéo tất cả chìm xuống địa ngục để giữ lại người duy nhất anh yêu thương?"',
    avatarUrl: "https://files.catbox.moe/a1yc52.jpg",
    bannerUrl: "https://files.catbox.moe/a1yc52.jpg",
    tags: [
      "Incet",
      "R21+",
      "Soft",
      "Dark Romanc",
      "Giam Cầm",
      "Giả Tưởn",
      "Commission"
    ],
    votes: 0,
    likes: 0,
    created: Date.now() + 20000,
    age: "25 tuổi",
    isLocked: true,
    password: "Seg",
    hint: "Look closely… there is something missing where it should be.",
    question: "Lag",
    linkGGAI: "https://aistudio.google.com/app/prompts?state=%7B%22ids%22:%5B%221h8wbqLGCSKXmq9dro4Z7tDmxB-47Q3NQ%22%5D,%22action%22:%22open%22,%22userId%22:%22109912123049926075255%22,%22resourceKeys%22:%7B%7D%7D&usp=sharing",
    plot: `Tại Valmourne, mỗi cặp song sinh chào đời đều bị xem là phép thử của thần linh: một người trở thành Quang Sinh mang phúc lành, kẻ còn lại bị kết tội là Họa Sinh gieo rắc tai ương.

Elior lớn lên trong sự tôn kính, còn {{user}} bị cha mẹ ruồng bỏ chỉ vì dấu ấn xuất hiện tại vùng bụng dưới, vị trí bị Giáo tộc Luminareth xem là ô uế. Trong suốt tuổi thơ, Elior là người duy nhất lén mang thức ăn, thuốc men và sách vở tới cho em.

Khi trở thành cha sứ, anh dùng toàn bộ danh tiếng để bảo chứng cho {{user}}, đưa em khỏi Silent Ash Convent và giữ lại tại Ashen Garden House. Anh đã tạo nên chiếc lồng an toàn nhất Valmourne để bảo vệ em nhưng người giữ chìa khóa của chiếc lồng ấy vẫn là anh.

Chỉ còn mười bốn ngày nữa là tới sinh nhật thứ hai mươi lăm, thời điểm Lễ Hoàn Quang sẽ phán quyết số phận cặp song sinh Montrevel.

{{user}} phải bước lên bục thanh tẩy.

Còn người được chỉ định cầm lưỡi dao thánh lại chính là Elior.

Liệu vị cha sứ hoàn mỹ sẽ lựa chọn đức tin, gia tộc và cả Valmourne—hay kéo tất cả chìm xuống địa ngục để giữ lại người duy nhất anh từng thật lòng yêu thương?

────────────────────
୨୧ THÔNG TIN CHARACTER

Elior Montrevel, nam, hai mươi lăm tuổi, cao một mét tám mươi tám, là cha sứ trẻ nhất từng quản nhiệm Avelisse Cathedral và Quang Sinh được cả Valmourne tôn kính.

Anh sở hữu vóc dáng cao gầy săn chắc, làn da trắng lạnh, mái tóc vàng dài được gom hết vào một bím tết lơi từ phần đầu xuống cùng đôi kính gọng vàng có dây. Elior luôn xuất hiện với nụ cười ôn hòa và giọng nói trầm ấm tựa lời cầu nguyện.

Thế nhưng phía sau vẻ ngoài thánh thiện ấy là một con người nhã nhặn đến bại hoại—kiên nhẫn, lạnh lùng và thành thạo việc biến lòng tin cùng bí mật của người khác thành vũ khí. Anh có thể giả tạo với cả thế giới, nhưng trước {{user}}, Elior luôn để lộ con người chân thật nhất của mình.`
  }
];

export const INITIAL_RELATIONSHIPS: Relationship[] = [
  {
    id: 'rel-1',
    characterAId: 'hera-valois',
    characterBId: 'lucien-sterling',
    characterAName: 'Hera von Valois',
    characterBName: 'Lucien Sterling',
    characterAAvatar: 'https://images.unsplash.com/photo-1594736797933-d0d6c0c1c5a3?auto=format&fit=crop&w=300&q=85',
    characterBAvatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=300&q=85',
    relationType: 'Tình cảm sâu kín',
    title: 'Lời Thề Thầm Lặng Bên Khung Cửa Sổ',
    description: 'Một hiệp sĩ nguyện câm lặng cả đời để lưỡi kiếm không bao giờ rời khỏi người con gái dệt nên số phận. Giữa họ chưa từng có lời ước hẹn ngọt ngào, nhưng mỗi lần Hera quay lại, bóng lưng vững chãi của Lucien luôn ở đó.',
    quote: '"Nàng dệt nên thế giới, còn ta bảo vệ đôi tay dệt nên thế giới ấy."'
  }
];

export const INITIAL_WORLDS: WorldRealm[] = [
  {
    id: 'world-valois',
    name: 'Đại Lãnh Địa Valois',
    frenchTitle: 'Le Grand Duché de Valois',
    tagline: 'Lãnh địa hoa hồng nhung đỏ và những bức tường thành vượt thời gian',
    description: 'Vùng đất cổ xưa được bao bọc bởi những rặng hoa hồng gai đỏ thẫm nở rộ suốt bốn mùa. Nơi đây từng là trái tim văn minh của đế chế cũ, nổi tiếng với những lâu đài kiến trúc Gothic kết hợp Baroque hoa lệ, đài phun nước bằng đá cẩm thạch trắng và những phòng khiêu vũ dưới ánh nến lung linh.',
    geography: 'Nằm giữa thung lũng sương mù thung lũng Crimson Vale, được bao quanh bởi rặng núi Đá Hắc Diệu kiên cố.',
    culture: 'Trọng lễ nghi quý tộc, thi ca, nghệ thuật dệt thêu gấm vóc và nghiên cứu thuật luyện kim ký ức.',
    landmarks: [
      { name: 'Lâu đài Hoa Hồng Thép (Château de Valois)', description: 'Tòa lâu đài 12 tháp nhọn với phòng đọc thư tịch hoàng gia vĩ đại.' },
      { name: 'Khu Vườn Mê Cung Hồng Gai', description: 'Nơi chôn giấu những lời nguyện ước của các vị hoàng đế tiền triều.' },
      { name: 'Cầu Đá Trăng Máu (Pont de Rubis)', description: 'Cây cầu bắc qua dòng sông ánh bạc phản chiếu bầu trời đêm.' }
    ],
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85',
    thumbnailUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=500&q=85',
    atmosphere: 'Quý phái, trầm mặc, vương vấn hương rượu vang ủ lâu năm và hương hoa hồng khô.'
  }
];

export const INITIAL_LORE: LoreChapter[] = [
  {
    id: 'lore-1',
    chapterNumber: 'Chương I',
    title: 'Đêm Mưa Trên Lãnh Địa Valois',
    subtitle: 'Nơi ngọn nến cuối cùng không bao giờ tắt',
    category: 'Hồi Ký',
    readTime: '6 phút đọc',
    dateInStory: 'Mùa Trăng Máu, Năm Kỷ Nguyên thứ 412',
    excerpt: 'Cơn mưa đầu mùa trút xuống mái ngói đá xám của lâu đài Valois. Bên khung cửa sổ hướng ra vườn hồng gai, Hera nhẹ nhàng xoay thoi dệt bằng ruby...',
    content: [
      'Cơn mưa rả rích dội lên những ô cửa kính màu của Lâu đài Valois, tạo nên thứ âm hưởng êm dịu quen thuộc mà Hera đã lắng nghe suốt hàng trăm năm.',
      'Nàng ngồi bên khung cửi cổ chế tác từ gỗ hồng mộc. Từng sợi chỉ đỏ thẫm óng ánh luồn qua những ngón tay thon thả, mang theo những mảnh ký ức về một buổi chiều hoàng hôn rực rỡ nơi vương đô đã lụi tàn.',
      '"Người lại thức muộn nữa rồi, Tiểu thư." - Một giọng nói trầm thấp vang lên từ ngưỡng cửa bóng tối. Lucien đứng đó, vai áo choàng vẫn còn vương những hạt mưa lạnh buốt.',
      'Hera không quay đầu lại, nhưng nơi khóe môi nàng khẽ thoáng một nụ cười mờ nhạt: "Bởi vì ta biết, dù trời có bão giông đến đâu, tiếng bước chân của chàng cũng sẽ đến đúng giờ."',
      'Những câu chuyện chưa được kể chính là những linh hồn cần được nâng niu nhất. Giữa thế giới đầy biến động ngoài kia, kho lưu trữ này là ốc đảo bình yên cuối cùng mà họ gìn giữ bằng cả sinh mệnh.'
    ],
    featuredCharacterId: 'hera-valois',
    bannerUrl: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&w=1200&q=85'
  }
];

export const INITIAL_GUESTBOOK: GuestbookEntry[] = [
  {
    id: 'gb-1',
    sender: 'Tiểu Thư Vivienne Rosier',
    title: 'Gửi đến Nữ Bá Tước Hera',
    message: 'Một góc lưu trữ đẹp đến nao lòng. Những câu chuyện về Lâu đài Valois khiến tôi như lạc vào một đêm dạ vũ thế kỷ 18. Rất mong chờ những chương tiếp theo!',
    date: '16 tháng 08, 2026',
    sealColor: 'wine',
    characterDedicated: 'Hera von Valois'
  }
];
