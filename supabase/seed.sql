-- PROPOSED curriculum seed: owner approval required before hosted execution.
-- Source: Giáo trình, Lộ trình và Theo dõi tiến độ tiếng Anh QA/QC (12 tuần).
-- Idempotent by stable curriculum IDs; no learner data is inserted or removed.
begin;
insert into public.lessons (code, week_number, title, objective, content_markdown) values
  ('T01', 1, 'Giới thiệu bản thân', 'Tự giới thiệu trong 45–60 giây và hỏi lại tên, bộ phận của người đối diện.', '**Mục tiêu:** Tự giới thiệu trong 45–60 giây và hỏi lại tên, bộ phận của người đối diện.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| introduce | giới thiệu |
| team | nhóm, bộ phận |
| quality control | kiểm soát chất lượng |
| work in | làm việc ở bộ phận |
| be from | đến từ |
| be responsible for | phụ trách |
| shift | ca làm việc |
| Nice to meet you | Rất vui được gặp bạn |

**Mẫu câu.** I am → I’m. I work in + tên bộ phận. I work at + tên công ty hoặc địa điểm làm việc. Dùng What do you do? để hỏi công việc và Where do you work? để hỏi nơi làm.

**Phát âm.** Nói rõ âm cuối trong work và team. Nhấn vào tên và bộ phận.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| I’m from Da Nang. I work in quality control. | Tôi đến từ Đà Nẵng. Tôi làm ở bộ phận kiểm soát chất lượng. |
| I’m responsible for checking labels. | Tôi phụ trách kiểm tra nhãn. |
| What do you do on the morning shift? | Bạn làm gì trong ca sáng? |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Colleague | Hi, I’m Alex. What team are you on? | Chào bạn, tôi là Alex. Bạn làm ở bộ phận nào? |
| You | I’m Minh. I work in quality control. | Tôi là Minh. Tôi làm ở bộ phận kiểm soát chất lượng. |
| Colleague | Nice to meet you, Minh. | Rất vui được gặp bạn, Minh. |

**Bài đọc và lấy dữ liệu**

> Hi, I’m Lan. I’m from Da Nang. I work in quality control. On the morning shift, I check labels and write short reports. My colleague Sam checks packaging.

1. Lan đến từ đâu?
2. Lan làm hai việc gì trong ca sáng?
3. Ai kiểm bao bì?

**Bài nghe và ghi chú**

Ghi 3 tên và một thông tin về một người. Dò lời thoại sau hai lượt nghe. [Meeting other students (A1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a1/meeting-other-students).

Nhờ người học cùng đọc kịch bản T01 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Người nói tên gì?
2. Người nói làm ở bộ phận nào?
3. Họ bắt đầu lúc mấy giờ?

**Bài luyện câu**

1. I ___ Minh. (am / work)
2. I work ___ quality control. (at / in)
3. Đặt câu hỏi để biết người đối diện làm công việc gì.

**Kiểm tra nhanh**

1. To introduce your department, say…

   A. I work quality control in.  
   B. I work in quality control.  
   C. I am work in quality control.

2. What team are you on? hỏi điều gì?

   A. Hôm nay bạn làm ca nào?  
   B. Bạn kiểm bao nhiêu mẫu?  
   C. Bạn làm ở bộ phận nào?

**Bài nói.** Tự giới thiệu tên, bộ phận và một việc bạn làm. Sau đó hỏi lại tên hoặc bộ phận của người đối diện.

**Bài viết.** Viết tin nhắn 4–5 câu giới thiệu với đồng nghiệp mới. Nêu tên, nơi ở, việc thường làm và một câu hỏi.

**Bài kiểm tra cuối tuần.** Thu âm 45–60 giây. Có lời chào, tên, nơi ở hoặc bộ phận, một nhiệm vụ và một câu hỏi. Mở bài mẫu sau lượt đầu.'),
  ('T02', 2, 'Số, giờ và yêu cầu nhắc lại', 'Nghe hoặc đọc lại chính xác số lượng, mã lô, giờ và đơn vị.', '**Mục tiêu:** Nghe hoặc đọc lại chính xác số lượng, mã lô, giờ và đơn vị.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| quantity | số lượng |
| batch number | mã lô |
| unit | đơn vị hoặc sản phẩm |
| read back | đọc lại để xác nhận |
| carton | thùng carton |
| extension | số máy lẻ |
| zero | số không |
| Could you spell that? | Bạn có thể đánh vần giúp không? |

**Mẫu câu.** Dùng at + giờ và on + ngày. Sau số lớn hơn một, dùng units/cartons/boxes. Đọc mã theo từng chữ và số khi cần xác nhận, chẳng hạn B-204 là B, two, zero, four.

**Phát âm.** Luyện nghe và nói thirteen/thirty, fifteen/fifty, eighteen/eighty. Đọc mã theo từng ký tự và nhắc lại đơn vị.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| Did you say thirteen or thirty? | Bạn nói 13 hay 30? |
| Let me read that back: M-804, eighteen cartons. | Để tôi đọc lại: M-804, 18 thùng. |
| The call is at 4:15 p.m. | Cuộc gọi lúc 4 giờ 15 chiều. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Colleague | Please check fifteen units from batch B-204 at 10:30. | Hãy kiểm 15 sản phẩm của lô B-204 lúc 10:30. |
| You | Did you say fifteen or fifty? | Bạn nói 15 hay 50? |
| Colleague | Fifteen. One-five. | Mười lăm. Một-năm. |
| You | Got it. Fifteen units, batch B-204, at ten thirty. | Tôi hiểu rồi. 15 sản phẩm, lô B-204, lúc 10:30. |

**Bài đọc và lấy dữ liệu**

> Pick list. Batch R-506. Quantity: 15 cartons. Sample size: 8 units. Inspection: 10:30 a.m. Contact: Alex, extension 308.

1. Mã lô nào?
2. Kiểm bao nhiêu sản phẩm mẫu và lúc mấy giờ?
3. Số máy lẻ của Alex là gì?

**Bài nghe và ghi chú**

Ghi người gọi, số điện thoại và yêu cầu chính. So sánh số đã ghi với lời thoại. [A voicemail message (A1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a1/voicemail-message?page=0).

Nhờ người học cùng đọc kịch bản T02 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Đơn 1: mã lô, số thùng, số mẫu, giờ kiểm.
2. Đơn 2: mã lô, số thùng, số mẫu, giờ kiểm.
3. Số máy lẻ và hạn gửi ghi chú.

**Bài luyện câu**

1. Viết bằng chữ 15 cartons và 50 cartons.
2. Điền giới từ: The inspection is ___ 10:30 ___ Tuesday.
3. Hỏi lại khi nghe chưa rõ 18 hay 80.

**Kiểm tra nhanh**

1. Chọn câu để xác nhận số nghe chưa rõ.

   A. How do I spell your name?  
   B. Is the batch late?  
   C. Did you say fifteen or fifty?

2. ‘50 mm’ nên đọc với đơn vị nào?

   A. Fifty millimeters.  
   B. Fifty centimeters.  
   C. Fifteen millimeters.

**Bài nói.** Nhờ một người đọc 10 thông tin trộn giữa số lượng, giờ, mã lô và đơn vị. Ghi lại rồi nhắc lại. Mục tiêu 9/10.

**Bài viết.** Xác nhận lô R-506, kiểm 8 mẫu lúc 10:30 sáng. Nhờ người nhận xác nhận mã và giờ. Viết 2–3 câu.

**Bài kiểm tra cuối tuần.** Làm bài nghe 10 dữ liệu trong tuần này với người đọc. Nếu đã đọc trước, nhờ đổi hai mã, bốn số lượng, hai giờ, số máy lẻ và hạn gửi. Chấm mỗi dữ liệu 1 điểm, mục tiêu 9/10.'),
  ('T03', 3, 'Hỏi đường, mua đồ và hỏi vị trí', 'Xử lý ba cuộc hội thoại ngắn. Hỏi chỗ, gọi món hoặc hỏi về một món hàng.', '**Mục tiêu:** Xử lý ba cuộc hội thoại ngắn. Hỏi chỗ, gọi món hoặc hỏi về một món hàng.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| next to | bên cạnh |
| across from | đối diện |
| receipt | hóa đơn mua hàng |
| packing area | khu đóng gói |
| entrance | lối vào |
| turn left | rẽ trái |
| to take away | mang đi |
| How much is it? | Giá bao nhiêu? |

**Mẫu câu.** Where is + danh từ số ít? Is there a + địa điểm? Dùng next to để nói bên cạnh, across from để nói đối diện. Dùng Could I have…? hoặc Can I have…? khi gọi món.

**Phát âm.** Chia câu dài thành cụm. Hạ giọng ở cuối câu hỏi Where is the packing area?

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| Is there a café near here? | Có quán cà phê nào gần đây không? |
| Go straight and turn left at the entrance. | Đi thẳng rồi rẽ trái ở lối vào. |
| Could I have a tea to take away, please? | Cho tôi một ly trà mang đi được không? |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| You | Excuse me, where is the packing area? | Xin hỏi khu đóng gói ở đâu? |
| Colleague | It’s next to the loading dock. | Nó ở cạnh khu bốc dỡ hàng. |
| You | Thanks. Is it on the ground floor? | Cảm ơn. Nó ở tầng trệt phải không? |

**Bài đọc và lấy dữ liệu**

> From the entrance, go straight to the lift. The café is across from the lift. The packing area is next to the loading dock. The loading dock is on the ground floor.

1. Quán cà phê ở đâu so với thang máy?
2. Khu đóng gói cạnh đâu?
3. Khu bốc dỡ ở tầng nào?

**Bài nghe và ghi chú**

Chọn hai lượt gọi món. Ghi món, giá và dùng tại chỗ hay mang đi nếu được nêu. [Ordering in a café (A1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a1/ordering-cafe).

Nhờ người học cùng đọc kịch bản T03 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Quán ở đâu?
2. Gọi những món gì và dùng ở đâu?
3. Giá bao nhiêu, cần xin gì?

**Bài luyện câu**

1. Hỏi nhà vệ sinh ở đâu.
2. Nói khu kiểm hàng đối diện thang máy.
3. Gọi một ly trà nhỏ mang đi.

**Kiểm tra nhanh**

1. Bạn muốn hỏi khu đóng gói nằm ở đâu.

   A. Where is the packing area?  
   B. How much is the packing material?  
   C. When is the inspection?

2. ‘Across from the entrance’ nghĩa là gì?

   A. Bên trong lối vào.  
   B. Đối diện lối vào.  
   C. Bên cạnh lối vào.

**Bài nói.** Đóng vai hỏi đường đến khu đóng gói, gọi một món và xin hóa đơn. Đổi địa điểm và món ở lượt hai.

**Bài viết.** Viết chỉ dẫn 3 câu từ cửa chính đến một địa điểm bạn biết. Dùng ít nhất hai cụm chỉ vị trí.

**Bài kiểm tra cuối tuần.** Đóng vai hỏi đường, gọi món và xin hóa đơn. Mỗi cảnh cần ít nhất một câu hỏi, một lượt đáp và một lời kết lịch sự. Đổi dữ liệu giữa hai lượt.'),
  ('T04', 4, 'Đặt lịch và đổi lịch', 'Hẹn một thời điểm, đổi lịch và chốt lại ngày giờ bằng tin nhắn.', '**Mục tiêu:** Hẹn một thời điểm, đổi lịch và chốt lại ngày giờ bằng tin nhắn.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| available | có thời gian, rảnh |
| appointment | cuộc hẹn |
| reschedule | đổi lịch |
| confirm | xác nhận |
| meeting invite | lời mời họp |
| time zone | múi giờ |
| bring forward | dời sớm lên |
| postpone | dời sang muộn hơn |

**Mẫu câu.** Dùng Are you available on… at…? để hỏi lịch. Dùng Could we move the call to…? để đề xuất lịch khác. Khi chốt, dùng on + ngày/thứ, at + giờ, rồi nêu múi giờ nếu cần.

**Phát âm.** Nói rõ thứ, ngày, giờ. Khi có người ở múi giờ khác, nói rõ giờ Việt Nam.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| Are you available on Tuesday at 2 p.m.? | Bạn rảnh lúc 2 giờ chiều thứ Ba không? |
| Could we move the call to Thursday morning? | Mình chuyển cuộc gọi sang sáng thứ Năm được không? |
| Just to confirm, we’ll meet at 10 a.m. Vietnam time. | Tôi xác nhận lại mình sẽ gặp lúc 10 giờ sáng theo giờ Việt Nam. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| You | Are you available on Tuesday at 2 p.m.? | Bạn rảnh lúc 2 giờ chiều thứ Ba không? |
| Customer | Could we move it to Wednesday morning? | Mình chuyển sang sáng thứ Tư được không? |
| You | Sure. Just to confirm, Wednesday at 10 a.m. Vietnam time. | Được. Tôi xác nhận lại là thứ Tư lúc 10 giờ sáng theo giờ Việt Nam. |

**Bài đọc và lấy dữ liệu**

> The original call was on Tuesday at 2 p.m. Alex can’t make it. Wednesday at 10 a.m. Vietnam time works for both teams. Alex will send the updated invite.

1. Lịch cũ là khi nào?
2. Lịch mới là khi nào, theo múi giờ nào?
3. Ai gửi lịch cập nhật?

**Bài nghe và ghi chú**

Ghi giờ cũ, giờ chốt lại và người sẽ gửi lời mời mới. [Changing a meeting time (A2) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a2/changing-meeting-time).

Nhờ người học cùng đọc kịch bản T04 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Lịch cũ?
2. Ngày, giờ và múi giờ mới?
3. Ai gửi lịch mới và khi nào?

**Bài luyện câu**

1. Điền giới từ: ___ Wednesday ___ 10 a.m.
2. Đề xuất chuyển lịch sang thứ Năm lúc 10 giờ sáng.
3. Bạn đã thống nhất và muốn nhờ khách xác nhận múi giờ.

**Kiểm tra nhanh**

1. Chọn câu đề nghị lùi lịch lịch sự.

   A. We met on Wednesday.  
   B. Could we move it to Wednesday?  
   C. Where were you on Wednesday?

2. Giới từ đúng trong ‘Wednesday ___ 10 a.m.’ là gì?

   A. in  
   B. on  
   C. at

**Bài nói.** Gọi giả lập để đổi lịch từ thứ Ba sang thứ Tư. Gửi lại tin nhắn hai câu gồm ngày, giờ và múi giờ.

**Bài viết.** Viết tin nhắn 3 câu: nêu lịch cũ, chốt lịch thứ Năm lúc 10:15 sáng theo giờ Việt Nam và nhờ xác nhận.

**Bài kiểm tra cuối tuần.** Làm bài kiểm tra chặng 1 (T04-B6). Thu âm giới thiệu 45–60 giây. Nhờ người học cùng đọc kịch bản kiểm tra T04-B6 trong Phần C để ghi 10 dữ liệu mới. Sau đó đóng vai đổi cuộc gọi từ thứ Ba 14:00 sang thứ Năm 10:15 theo giờ Việt Nam. Người kia từ chối lịch thứ Tư. Gửi tin nhắn chốt lịch mới gồm ngày, giờ và múi giờ. Mốc đạt nằm trong Lộ trình.'),
  ('T05', 5, 'Chuẩn bị và xác nhận yêu cầu kiểm', 'Đọc checklist đơn giản, hỏi phiên bản spec, mẫu chuẩn và kích thước mẫu cần kiểm.', '**Mục tiêu:** Đọc checklist đơn giản, hỏi phiên bản spec, mẫu chuẩn và kích thước mẫu cần kiểm.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| specification | quy cách, yêu cầu kỹ thuật |
| approved sample | mẫu đã được phê duyệt |
| sample size | số đơn vị lấy kiểm |
| inspection checklist | danh sách mục cần kiểm |
| revision | phiên bản sửa đổi |
| inspection criteria | tiêu chí kiểm |
| label artwork | bản thiết kế nhãn |
| purchase order | đơn đặt hàng |

**Mẫu câu.** Which hỏi lựa chọn hoặc phiên bản. How many + danh từ số nhiều hỏi số lượng. Could you confirm which revision we should use? là câu hỏi lịch sự. Sau confirm, dùng trật tự we should use.

**Phát âm.** Nhấn âm tiết CA trong specification: spec-i-fi-CA-tion.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| Which revision are we using for this lot? | Mình dùng phiên bản nào cho lô này? |
| Could you confirm the sample size? | Bạn xác nhận giúp số sản phẩm cần lấy kiểm được không? |
| Please check the label against the approved artwork. | Vui lòng đối chiếu nhãn với thiết kế đã duyệt. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| You | Which version of the specification should we use? | Chúng ta nên dùng phiên bản quy cách nào? |
| Lead | Use revision C and the approved sample. | Dùng bản sửa đổi C và mẫu đã duyệt. |
| You | Could you confirm how many units we should inspect? | Bạn xác nhận giúp chúng ta cần kiểm bao nhiêu sản phẩm được không? |

**Bài đọc và lấy dữ liệu**

> Practice inspection sheet. Batch MP-120. Specification: revision C. Sample size: 12 units. Approved reference sample: R-02. Label artwork: revision B. Checks: appearance, dimensions and label.

1. Phiên bản nào cho quy cách, phiên bản nào cho nhãn?
2. Kiểm bao nhiêu mẫu và lấy mẫu chuẩn nào?
3. Ba mục cần kiểm là gì?

**Bài nghe và ghi chú**

Nhờ người học cùng đọc kịch bản T05 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Mã lô và giờ bắt đầu?
2. Hai tài liệu dùng phiên bản nào?
3. Số mẫu và mã mẫu chuẩn?

**Bài luyện câu**

1. Hỏi số sản phẩm cần kiểm.
2. Hỏi quy cách dùng phiên bản nào.
3. Hỏi nhãn được đối chiếu với bản thiết kế đã duyệt hay mẫu khác.

**Kiểm tra nhanh**

1. Từ nào chỉ mẫu đã được duyệt?

   A. Batch number.  
   B. Sample size.  
   C. Approved sample.

2. Bạn cần hỏi bản sửa đổi nào phải sử dụng.

   A. Which revision should we use?  
   B. Is the label scratched?  
   C. How many defects did we find?

**Bài nói.** Soạn ba câu hỏi cho trưởng nhóm về phiên bản quy cách, mẫu chuẩn và số lượng cần kiểm. Nhắc lại phần đã được xác nhận.

**Bài viết.** Bạn có hai bản quy cách B và C. Viết tin nhắn yêu cầu trưởng nhóm xác nhận phiên bản, số mẫu và mẫu chuẩn cho lô MP-120.

**Bài kiểm tra cuối tuần.** Đọc phiếu MP-120, nói lại đúng mã, phiên bản quy cách, phiên bản nhãn, 12 mẫu và R-02. Sau đó hỏi lại khi người đối diện đưa một phiên bản khác.'),
  ('T06', 6, 'Mô tả lỗi và vị trí', 'Mô tả sáu lỗi bằng loại lỗi, vị trí và số sản phẩm bị ảnh hưởng.', '**Mục tiêu:** Mô tả sáu lỗi bằng loại lỗi, vị trí và số sản phẩm bị ảnh hưởng.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| scratch | vết xước |
| dent | vết móp |
| crack | vết nứt |
| incorrect label | nhãn sai |
| rear panel | mặt sau |
| loose seam | đường may lỏng |
| top edge | mép trên |
| left side | bên trái |
| damaged seal | tem niêm phong hỏng |
| missing label | thiếu nhãn |

**Mẫu câu.** Dùng There is a scratch khi có một vết xước và There are two scratches khi có hai vết. Dùng We found scratches on three of the 20 units checked để nêu phạm vi. Gắn lỗi với mã sản phẩm khi một sản phẩm có nhiều lỗi.

**Phát âm.** Đọc đủ âm cuối của scratch, dent và crack khi nói từng cụm.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| There is a dent on the top edge. | Có một vết móp ở mép trên. |
| Unit S01 has two scratches on the front panel. | Sản phẩm S01 có hai vết xước trên mặt trước. |
| Three units were affected, and one had two issues. | Có ba sản phẩm bị ảnh hưởng, trong đó một sản phẩm có hai vấn đề. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Lead | What did you find during the visual check? | Bạn phát hiện gì khi kiểm ngoại quan? |
| You | We found scratches on the front panel of three units. | Chúng tôi phát hiện vết xước trên mặt trước của ba sản phẩm. |
| Lead | Please take a close-up photo of each scratch. | Hãy chụp ảnh cận cảnh từng vết xước. |

**Bài đọc và lấy dữ liệu**

> Observation log. S01: one scratch on the front panel and one dent on the top edge. S02: one crack near the left corner. S03: missing rear label. S04: damaged seal on the right side and one scratch on the bottom.

1. Có bao nhiêu phát hiện riêng lẻ và bao nhiêu sản phẩm khác nhau bị ảnh hưởng?
2. Sản phẩm nào có cả xước và móp?
3. Sản phẩm nào thiếu nhãn, nhãn ở vị trí nào?

**Bài nghe và ghi chú**

Nhờ người học cùng đọc kịch bản T06 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. S01 có gì và ở đâu?
2. S02 có gì và ở đâu?
3. S03 thiếu gì?

**Bài luyện câu**

1. Sửa câu: There are a dent on the side.
2. Viết ‘một sản phẩm có hai lỗi’.
3. Mô tả S04 từ phiếu quan sát.

**Kiểm tra nhanh**

1. Chọn câu diễn đạt ‘một sản phẩm có hai vết xước’.

   A. One unit has two scratches.  
   B. Two units have one scratch each.  
   C. Two units have scratches.

2. Mô tả nào nêu rõ vị trí lỗi?

   A. There is a defect.  
   B. There is a dent on the top edge.  
   C. It looks wrong.

**Bài nói.** Dùng đồ vật hoặc ảnh tự chuẩn bị để mô tả sáu quan sát. Thêm vị trí, số lượng và ảnh cần gửi. Phân biệt một sản phẩm có nhiều lỗi với số sản phẩm bị lỗi.

**Bài viết.** Từ phiếu quan sát, viết 4 dòng bàn giao gồm mã sản phẩm, lỗi và vị trí. Thêm tổng số sản phẩm bị ảnh hưởng.

**Bài kiểm tra cuối tuần.** Mô tả đủ sáu quan sát và nêu đúng bốn sản phẩm bị ảnh hưởng. Nhờ người nghe ghi lại tên lỗi và vị trí, rồi đổi vai.'),
  ('T07', 7, 'Đo, so sánh và ghi kết quả', 'Nói rõ kết quả đo, giới hạn cho phép và kết luận cho mục vừa kiểm.', '**Mục tiêu:** Nói rõ kết quả đo, giới hạn cho phép và kết luận cho mục vừa kiểm.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| measurement | số đo |
| tolerance | dung sai |
| within range | trong giới hạn |
| outside the specified range | ngoài khoảng quy định |
| upper limit | giới hạn trên |
| lower limit | giới hạn dưới |
| caliper | thước cặp |
| decimal point | dấu thập phân |

**Mẫu câu.** The allowed range is 9.5 to 10.5 millimeters nói khoảng cho phép. It measured 10.7 millimeters nói số đã đo. Dùng within hoặc outside the specified range cho từng số đo. Trong ca này, hai giá trị ở biên được tính trong khoảng.

**Phát âm.** Đọc 10.7 là ten point seven. Đọc rõ chữ số sau dấu thập phân và luôn nhắc đơn vị.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| It measured ten point seven millimeters. | Kết quả đo là 10,7 mm. |
| The lower limit is nine point five millimeters. | Giới hạn dưới là 9,5 mm. |
| This measurement is above the upper limit. | Số đo này cao hơn giới hạn trên. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Lead | What was the measured length? | Chiều dài đo được là bao nhiêu? |
| You | It measured 10.7 millimeters. The allowed range is 9.5 to 10.5 millimeters. | Đo được 10,7 mm. Khoảng cho phép là từ 9,5 đến 10,5 mm. |
| Lead | Please record it as outside the specified range. | Hãy ghi kết quả là ngoài khoảng quy định. |

**Bài đọc và lấy dữ liệu**

> Training sheet. Allowed length: 9.5–10.5 mm, inclusive. S01: 9.4 mm. S02: 9.5 mm. S03: 10.0 mm. S04: 10.5 mm. S05: 10.7 mm.

1. Mẫu nào ngoài khoảng?
2. Mẫu nào nằm đúng hai giới hạn?
3. Số đo cao nhất là bao nhiêu?

**Bài nghe và ghi chú**

Nhờ người học cùng đọc kịch bản T07 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Khoảng cho phép?
2. S02 đo được bao nhiêu và ở trong hay ngoài?
3. S05 đo được bao nhiêu và ở trong hay ngoài?

**Bài luyện câu**

1. Viết cách đọc 9.05 mm bằng tiếng Anh.
2. Nêu kết quả mẫu đo 9.4 mm.
3. Điền từ: 10.5 mm is at the ___ limit.

**Kiểm tra nhanh**

1. Nếu khoảng cho phép 9.5–10.5 mm, 10.7 mm được mô tả thế nào?

   A. Within the specified range.  
   B. Outside the specified range.  
   C. Exactly at the lower limit.

2. Cách đọc 10.7 mm là gì?

   A. Ten point zero seven millimeters.  
   B. Seventeen millimeters.  
   C. Ten point seven millimeters.

**Bài nói.** Đọc năm số đo thành tiếng. Với khoảng 9.5–10.5 mm, lần lượt kiểm 9.4, 9.5, 10.0, 10.5, 10.7 mm và giải thích từng kết quả. Giả định hai biên nằm trong khoảng.

**Bài viết.** Viết một ghi chú nêu khoảng cho phép và hai mẫu nằm ngoài khoảng. Ghi đủ mã và đơn vị.

**Bài kiểm tra cuối tuần.** Đọc to cả năm số đo, rồi so sánh từng mẫu với giới hạn. Mốc gợi ý là ít nhất 4/5 kết quả đúng và đọc chuẩn đơn vị cả năm mẫu.'),
  ('T08', 8, 'Báo cáo kết quả và bàn giao', 'Báo cáo trong 60–90 giây với phạm vi, phát hiện, bằng chứng và bước tiếp theo.', '**Mục tiêu:** Báo cáo trong 60–90 giây với phạm vi, phát hiện, bằng chứng và bước tiếp theo.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| inspection findings | phát hiện khi kiểm |
| affected units | sản phẩm bị ảnh hưởng |
| on hold | đang tạm giữ hoặc tạm dừng |
| pending review | đang chờ xem xét |
| inspection scope | phạm vi kiểm |
| visual check | kiểm ngoại quan |
| photo log | bảng hoặc danh mục ảnh |
| next step | bước tiếp theo |

**Mẫu câu.** Dùng inspected và found cho việc đã làm. I’ve attached the photos dùng khi ảnh đã đính kèm. I’ll send… by 3 p.m. nói việc sẽ làm chậm nhất lúc 3 giờ. Dùng pending review khi kết luận đang chờ rà soát.

**Phát âm.** Tách cụm số liệu khỏi phần hành động để người nghe kịp ghi.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| We inspected 20 units from batch B-204. | Chúng tôi đã kiểm 20 sản phẩm thuộc lô B-204. |
| We found scratches on three of the units inspected. | Chúng tôi thấy vết xước trên ba sản phẩm đã kiểm. |
| The overall lot status is pending review. | Tình trạng của cả lô đang chờ xem xét. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Lead | Could you give me a quick update on batch B-204? | Bạn cập nhật nhanh về lô B-204 được không? |
| You | We inspected 20 units and found scratches on three. I’ve attached photos. | Chúng tôi kiểm 20 sản phẩm và thấy vết xước trên ba sản phẩm. Tôi đã đính kèm ảnh. |
| Lead | Thanks. When will the report be ready? | Cảm ơn. Khi nào báo cáo sẵn sàng? |
| You | I’ll send it by 3 p.m. | Tôi sẽ gửi chậm nhất lúc 3 giờ chiều. |

**Bài đọc và lấy dữ liệu**

> Batch B-204. Visual inspection: 20 units checked. Affected sample units: 3 with front-panel scratches. Photos: P01–P03 attached. Lot disposition: pending review. Full report due at 3 p.m. Vietnam time.

1. Đã kiểm bao nhiêu, có mấy sản phẩm có lỗi và ở đâu?
2. Có bằng chứng gì?
3. Tình trạng cả lô và hạn gửi báo cáo?

**Bài nghe và ghi chú**

Nhờ người học cùng đọc kịch bản T08 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Mã lô, phạm vi và số sản phẩm có vết xước?
2. Ảnh có mã nào?
3. Tình trạng và hạn gửi báo cáo?

**Bài luyện câu**

1. Thêm động từ đúng: We ___ (inspect) 20 units yesterday.
2. Dùng by viết ‘Tôi sẽ gửi báo cáo chậm nhất 3 giờ chiều’.
3. Trưởng nhóm hỏi ‘Is the whole lot cleared?’ khi đang chờ đánh giá. Hãy trả lời.

**Kiểm tra nhanh**

1. Câu nào báo cáo chính xác phạm vi đã kiểm?

   A. The entire shipment failed.  
   B. Exactly three units in the entire shipment were scratched.  
   C. We found scratches on three of the 20 units inspected.

2. ‘Pending review’ có nghĩa gì?

   A. Đang chờ xem xét.  
   B. Đã hoàn tất khắc phục.  
   C. Đã duyệt xuất hàng.

**Bài nói.** Tạo báo cáo bốn câu từ dữ liệu 20 mẫu, 3 sản phẩm có vết xước, có ảnh, báo cáo trước 15:00. Không tự suy ra kết luận cho cả lô khi chưa có quyết định được duyệt.

**Bài viết.** Viết báo cáo 4–5 câu về B-204 gửi trưởng nhóm. Nêu phạm vi, phát hiện, ảnh, tình trạng và bước tiếp theo.

**Bài kiểm tra cuối tuần.** Kiểm tra chặng 2 với lô R-375. Kiểm 16 mẫu, 2 thùng có vết móp ở cạnh bên, ảnh đã đính kèm, trạng thái lô đang chờ đánh giá và báo cáo chậm nhất 14:30 giờ Việt Nam. Nói 60–90 giây. Sau đó, so sánh 11.9, 12.0, 12.3, 12.6 và 12.7 mm với khoảng 12.0–12.6 mm, gồm cả hai biên.'),
  ('T09', 9, 'Gửi email cập nhật cho khách', 'Viết email 80–120 từ, nêu mã lô, phát hiện, bằng chứng và một yêu cầu rõ ràng.', '**Mục tiêu:** Viết email 80–120 từ, nêu mã lô, phát hiện, bằng chứng và một yêu cầu rõ ràng.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| inspection report | báo cáo kiểm hàng |
| attachment | tệp đính kèm |
| clarify | làm rõ |
| follow up | trao đổi hoặc cập nhật tiếp |
| subject line | tiêu đề email |
| initial findings | phát hiện ban đầu |
| for your review | để bạn xem xét |
| separate photo log | danh mục ảnh riêng |

**Mẫu câu.** Tiêu đề nên nêu việc và mã lô. Mở đầu bằng I’m writing to share… Viết phát hiện và phạm vi đã kiểm, rồi nêu tệp đính kèm, câu hỏi và mốc tiếp theo. Could you confirm whether…? giúp hỏi một lựa chọn rõ.

**Phát âm.** Đọc lại email thành tiếng. Ngắt sau mã lô, số lượng và thời hạn.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| I’m writing to share the initial inspection findings. | Tôi viết để chia sẻ các phát hiện kiểm hàng ban đầu. |
| I’ve attached the photos for your review. | Tôi đã đính kèm ảnh để bạn xem. |
| Could you confirm whether you need a separate photo log? | Bạn xác nhận giúp có cần một danh mục ảnh riêng không? |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Customer | Could you send an update on batch B-204? | Bạn cập nhật về lô B-204 được không? |
| You | We inspected 20 units and found scratches on three. I’m attaching the photos for your review. | Chúng tôi đã kiểm 20 sản phẩm và thấy vết xước trên ba sản phẩm. Tôi đính kèm ảnh để bạn xem. |
| Customer | Please let me know when the full report is ready. | Vui lòng cho tôi biết khi báo cáo đầy đủ sẵn sàng. |

**Bài đọc và lấy dữ liệu**

> Email brief. Batch D-410. We checked 18 units. Two had incorrect labels. Photos are ready. The approved label file is being checked. Ask whether the customer needs a separate photo log. Next update: Wednesday by 11 a.m. Vietnam time.

1. Bao nhiêu sản phẩm đã kiểm và bao nhiêu có lỗi nhãn?
2. Việc nào còn đang kiểm tra?
3. Cần xin khách xác nhận gì và hạn cập nhật?

**Bài nghe và ghi chú**

Tìm lời mở đầu, thông tin chính và yêu cầu của người viết. Sau đó áp cấu trúc vào ca kiểm hàng. [An email explaining a problem (A2) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/writing/a2/email-explaining-problem).

Nhờ người học cùng đọc kịch bản T09 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Mã lô?
2. Số mẫu và lỗi?
3. Thời hạn cập nhật?

**Bài luyện câu**

1. Viết tiêu đề email về lô D-410.
2. Viết câu nói ảnh đã đính kèm.
3. Hỏi khách có cần danh mục ảnh riêng không.

**Kiểm tra nhanh**

1. Câu nào cam kết thời điểm cập nhật rõ ràng?

   A. I’ll send the next update by 3 p.m. Vietnam time on Tuesday.  
   B. Hopefully, we can finish this.  
   C. I’ll get back to you soon.

2. Tiêu đề nào giúp nhận diện đúng lô?

   A. Hello again.  
   B. Inspection update for batch B-204.  
   C. Important information.

**Bài nói.** Tóm tắt ca B-204 trong 45 giây trước khi viết email. Nói phạm vi, phát hiện, ảnh đã có, việc đang kiểm tra và hạn cập nhật. Lượt sau đổi mã lô và số mẫu sang ca D-410.

**Bài viết.** Dựa vào dữ liệu D-410, viết email cho Alex 80–120 từ. Nêu dữ kiện đã xác nhận, phần đang kiểm tra, ảnh, câu hỏi cho khách và hạn.

**Bài kiểm tra cuối tuần.** Dùng đề email D-410, viết trong 20 phút trước khi xem mẫu. Rà đúng lô, số mẫu, số có nhãn sai, ảnh, phần đang kiểm tra, yêu cầu và mốc cập nhật. Chấm theo rubric.'),
  ('T10', 10, 'Tiếp nhận phàn nàn và làm rõ', 'Thực hiện cuộc gọi ba phút: ghi nhận, hỏi bằng chứng và hẹn cập nhật.', '**Mục tiêu:** Thực hiện cuộc gọi ba phút: ghi nhận, hỏi bằng chứng và hẹn cập nhật.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| complaint | khiếu nại |
| affected batch | lô bị ảnh hưởng |
| investigate | xác minh, điều tra nguyên nhân |
| photo evidence | ảnh làm bằng chứng |
| crushed carton | thùng bị móp bẹp |
| delivery note | phiếu giao hàng |
| look into | xem xét xác minh |
| get back to you | liên hệ lại với bạn |

**Mẫu câu.** Ghi nhận với I’m sorry to hear that. Dùng Could you share…? để hỏi bằng chứng. Customer reported… giúp ghi rõ nguồn thông tin. Dùng We’re looking into it khi đang kiểm tra.

**Phát âm.** Giữ giọng đều. Dừng trước khi đọc lại mã lô và yêu cầu của khách.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| I’m sorry to hear about the damaged cartons. | Tôi rất tiếc khi biết một số thùng đã bị hỏng. |
| Could you confirm how many cartons were affected? | Bạn xác nhận giúp có bao nhiêu thùng bị ảnh hưởng được không? |
| I’ll get back to you by 4 p.m. Vietnam time. | Tôi sẽ liên hệ lại với bạn chậm nhất lúc 4 giờ chiều theo giờ Việt Nam. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Customer | Some of the cartons arrived crushed. | Một số thùng bị móp khi giao đến. |
| You | I’m sorry to hear that. Could you share the batch number, the number of affected cartons and a few photos? | Tôi rất tiếc khi nghe vậy. Bạn gửi giúp mã lô, số thùng bị ảnh hưởng và vài ảnh được không? |
| Customer | I can send those this morning. | Tôi có thể gửi các thông tin đó sáng nay. |
| You | Thank you. I’ll check with our team and update you by 4 p.m. Vietnam time today. | Cảm ơn. Tôi sẽ kiểm tra với đội và cập nhật trước 4 giờ chiều nay theo giờ Việt Nam. |

**Bài đọc và lấy dữ liệu**

> Call note. Customer Alex reported that four cartons from batch G-108 arrived crushed. No photos have been received yet. QC will request photos of the labels and cartons. Next update: today by 4 p.m. Vietnam time.

1. Khách báo gì, về lô nào?
2. Chứng cứ nào còn thiếu?
3. Mốc cập nhật tiếp theo?

**Bài nghe và ghi chú**

Ghi vấn đề khách muốn trao đổi, yêu cầu cụ thể và cách nhân viên tìm phương án. Mượn cách mở và kết thúc cuộc gọi cho tình huống QC. [A phone call from a customer (B1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/b1/phone-call-customer).

Nhờ người học cùng đọc kịch bản T10 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Ai gọi và về lô nào?
2. Khách báo tổng bao nhiêu thùng? Chi tiết nào đã nêu?
3. Khi nào khách có thể gửi ảnh?

**Bài luyện câu**

1. Viết câu lịch sự để xin ảnh nhãn và bao bì.
2. Viết một câu nhật ký nêu khách báo bốn thùng móp.
3. Bạn chưa rõ nguyên nhân. Hãy hẹn giờ cập nhật.

**Kiểm tra nhanh**

1. Câu nào phù hợp khi chưa xác định nguyên nhân?

   A. It was definitely the carrier’s fault.  
   B. We’re reviewing what happened and will update you by 4 p.m.  
   C. We guarantee it won’t happen again.

2. Bạn muốn xin ảnh và mã lô.

   A. Could you close the case?  
   B. Please compare the price and the shipment date.  
   C. Could you share some photos and the batch number?

**Bài nói.** Đóng vai xử lý khách báo thùng móp. Xác nhận ảnh, mã lô, số thùng, sau đó hẹn thời điểm cập nhật. Đổi tình huống thành sai nhãn ở lượt hai.

**Bài viết.** Viết ghi chú cuộc gọi 4 dòng. Ghi lại khách báo gì, thông tin đã có, thông tin cần xin và thời điểm cập nhật.

**Bài kiểm tra cuối tuần.** Đóng vai gọi 3 phút. Lượt 1 dùng G-108. Lượt 2 khách báo lô P-214 có 3 nhãn sai, chưa rõ mã hàng in trên nhãn. Xin ảnh và mã, đọc lại số lượng, chốt giờ cập nhật.'),
  ('T11', 11, 'Bàn cách xử lý và chốt trách nhiệm', 'Tóm tắt một buổi trao đổi với hành động, người thực hiện và thời hạn.', '**Mục tiêu:** Tóm tắt một buổi trao đổi với hành động, người thực hiện và thời hạn.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| proposed action | biện pháp đề xuất |
| re-inspection | kiểm lại |
| root cause | nguyên nhân gốc |
| corrective action | hành động khắc phục nguyên nhân |
| hold the affected units | tạm giữ các sản phẩm bị ảnh hưởng |
| action owner | người chịu trách nhiệm |
| deadline | thời hạn |
| release decision | quyết định xuất hoặc giải phóng lô |

**Mẫu câu.** We propose… nêu đề xuất. As agreed… dẫn vào việc đã được thống nhất. The cause is still under investigation nêu trạng thái chưa xác định. Dùng người thực hiện + will + động từ + by + hạn để chốt trách nhiệm.

**Phát âm.** Nhấn vào người chịu trách nhiệm và thời hạn. Đọc to bản chốt việc trước khi gửi.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| We propose re-inspecting the affected units tomorrow morning. | Chúng tôi đề xuất kiểm lại các sản phẩm bị ảnh hưởng vào sáng mai. |
| As agreed, the warehouse team will keep the units on hold. | Theo thống nhất, bộ phận kho sẽ tiếp tục giữ các sản phẩm đó. |
| The release decision is pending review. | Quyết định xuất hàng đang chờ xem xét. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| You | We propose re-inspecting the units currently on hold. | Chúng tôi đề xuất kiểm lại các sản phẩm đang giữ. |
| Customer | When can you share the results? | Khi nào bạn gửi được kết quả? |
| You | The QC team will send the results by noon tomorrow, Vietnam time. | Đội QC sẽ gửi kết quả chậm nhất trưa mai theo giờ Việt Nam. |

**Bài đọc và lấy dữ liệu**

> Meeting notes, batch H-702. Agreed: warehouse keeps affected units on hold and confirms segregation by 9 a.m. Thursday. QC completes re-inspection by 11 a.m. Thursday. Minh updates customer by noon Thursday. Vietnam time applies. Proposed: add a label verification step. Cause and release decision: pending.

1. Kho, QC và Minh mỗi bên làm gì, hạn nào?
2. Việc nào mới là đề xuất?
3. Phần nào đang chờ?

**Bài nghe và ghi chú**

Nhờ người học cùng đọc kịch bản T11 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Ghi 3 đầu việc, người và hạn.
2. Múi giờ được dùng?
3. Điều gì mới được đề xuất?

**Bài luyện câu**

1. Viết câu ‘QC sẽ hoàn tất kiểm lại chậm nhất 11 giờ sáng’.
2. Viết ‘chúng tôi đề xuất thêm bước kiểm nhãn’.
3. Trả lời câu hỏi ‘When can the lot be released?’ nếu quyết định đang chờ.

**Kiểm tra nhanh**

1. Câu nào nêu rõ ai làm, làm gì và khi nào?

   A. The results may be available at some point.  
   B. Someone will send something soon.  
   C. The QC team will send the results by noon tomorrow.

2. Câu nào nói nguyên nhân vẫn đang được xác minh?

   A. The cause is still under investigation.  
   B. The complaint has been closed.  
   C. The root cause has been confirmed.

**Bài nói.** Đóng vai kết thúc cuộc họp H-702. Trong 45–60 giây, nói lại việc của kho, QC và Minh cùng hạn tương ứng. Sau đó nêu bước kiểm nhãn mới được đề xuất và hỏi người nghe xác nhận các đầu việc đã chốt.

**Bài viết.** Soạn email tóm tắt họp cho lô H-702. Nêu đủ ba đầu việc có người và hạn, xác định riêng việc mới đề xuất và hai nội dung đang chờ.

**Bài kiểm tra cuối tuần.** Viết tóm tắt H-702 trước khi mở mẫu. Đọc lại ba người phụ trách và thời hạn trong một lượt nói 45–60 giây. Đổi hạn của QC và cập nhật lại email.'),
  ('T12', 12, 'Mô phỏng từ kiểm hàng đến trao đổi với khách', 'Thực hiện đầy đủ một ca giả lập gồm đọc yêu cầu, báo lỗi, email và cuộc gọi phản hồi.', '**Mục tiêu:** Thực hiện đầy đủ một ca giả lập gồm đọc yêu cầu, báo lỗi, email và cuộc gọi phản hồi.

| Cụm tiếng Anh | Nghĩa tiếng Việt |
| --- | --- |
| inspection scope | phạm vi kiểm |
| preliminary findings | phát hiện ban đầu |
| agreed next steps | các bước tiếp theo đã thống nhất |
| written summary | bản tóm tắt bằng văn bản |
| overlap | sự trùng giữa hai nhóm |
| next update | lần cập nhật tiếp theo |
| still under review | vẫn đang được xem xét |
| escalate for review | chuyển lên người phụ trách xem xét |

**Mẫu câu.** Dùng Here’s what we’ve confirmed so far để khoanh thông tin đã xác nhận. Dùng We’re checking whether… cho phần còn mở. Dùng Before we end, let me summarize the next steps để chốt việc trong cuộc gọi.

**Phát âm.** Luyện nói 2–3 phút với gạch đầu dòng. Nhắc lại số liệu mà không cần nhìn câu mẫu.

| Câu dùng được ngay | Nghĩa |
| --- | --- |
| We’re checking whether one unit had both issues. | Chúng tôi đang kiểm tra liệu có một sản phẩm gặp cả hai vấn đề không. |
| I can confirm what we found in the inspected sample. | Tôi có thể xác nhận các phát hiện trong phần mẫu đã kiểm. |
| Before we end, let me summarize the next steps. | Trước khi kết thúc, cho tôi tóm tắt các bước tiếp theo. |

**Hội thoại Việt–Anh**

| Vai | Tiếng Anh | Tiếng Việt |
| --- | --- | --- |
| Customer | Can you confirm the status of batch C-310? | Bạn xác nhận được tình trạng lô C-310 không? |
| You | We checked 24 units. Two had damaged packaging, and one had an incorrect label. We’re checking whether the findings overlap. | Chúng tôi kiểm 24 sản phẩm. Hai sản phẩm có bao bì hỏng và một sản phẩm có nhãn sai. Chúng tôi đang xác minh liệu các nhóm đó có trùng nhau không. |
| Customer | Please send photos and confirm the next update. | Hãy gửi ảnh và xác nhận mốc cập nhật tiếp theo. |
| You | I’ll send the photos now and update you by 3 p.m. Vietnam time. | Tôi sẽ gửi ảnh ngay và cập nhật chậm nhất lúc 3 giờ chiều theo giờ Việt Nam. |

**Bài đọc và lấy dữ liệu**

> Trial case C-310. Checked: 24 units. Damaged packaging: 2 units. Incorrect label: 1 unit. The team hasn’t matched the unit IDs across the two findings. Photos are ready. The lot status is under review. Next update: by 3 p.m. Vietnam time today.

1. Đã kiểm bao nhiêu? Hai nhóm lỗi có số lượng bao nhiêu?
2. Điều gì chưa rõ về số sản phẩm duy nhất?
3. Có gì để gửi và hạn nào?

**Bài nghe và ghi chú**

Nhờ người học cùng đọc kịch bản T12 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Có những ảnh nào?
2. Ai xác minh điều gì?
3. Ai cập nhật khách và khi nào?

**Bài luyện câu**

1. Viết câu báo cáo hai nhóm lỗi mà chưa kết luận số sản phẩm lỗi duy nhất.
2. Khách hỏi ‘Can you confirm that three different units were affected?’ Hãy trả lời.
3. Khách hỏi lô được duyệt chưa. Nêu tình trạng hiện tại và mốc cập nhật.

**Kiểm tra nhanh**

1. Khi chưa rõ hai nhóm lỗi có trùng, nên diễn đạt thế nào?

   A. Two units had damaged packaging, and one had an incorrect label. We’re checking for overlap.  
   B. Exactly two units had issues.  
   C. Exactly three different units had issues.

2. Bước kết thúc cuộc gọi nào phù hợp nhất?

   A. Repeat the greeting.  
   B. Confirm who will do what and when.  
   C. Guess when the shipment will be released.

**Bài nói.** Đóng vai từ đầu đến cuối với lô C-310. Dữ liệu: kiểm 24, 2 bao bì hỏng, 1 nhãn sai, chưa rõ sản phẩm lỗi nhãn có nằm trong nhóm hỏng bao bì. Viết 80–120 từ và nói 2–3 phút. Chấm theo rubric.

**Bài viết.** Dùng ca C-310 để viết email 80–120 từ. Có phạm vi, lỗi, phần chưa rõ, ảnh và hạn cập nhật. Sau đó dùng email làm ghi chú để nói 2–3 phút.

**Bài kiểm tra cuối tuần.** Sau khi luyện ca C-310, làm bài cuối khóa E-522 ở Phần D. Dùng dữ liệu mới và bảng tự chấm để so với đầu vào.')
on conflict (code) do update set week_number = excluded.week_number, title = excluded.title, objective = excluded.objective, content_markdown = excluded.content_markdown;

insert into public.study_sessions (code, lesson_code, session_number, title, task) values
  ('T01-B1', 'T01', 1, 'Từ vựng và nội dung nền', 'Học cụm về tên, nơi ở, bộ phận, nhiệm vụ.'),
  ('T01-B2', 'T01', 2, 'Nghe và ghi dữ liệu', 'Nghe *Meeting other students*. Ghi người và một chi tiết mỗi người.'),
  ('T01-B3', 'T01', 3, 'Luyện nói', 'Đọc theo hội thoại. Thu âm 30 giây, sửa âm cuối.'),
  ('T01-B4', 'T01', 4, 'Luyện viết', 'Viết 5 câu giới thiệu và 2 câu hỏi.'),
  ('T01-B5', 'T01', 5, 'Thực hành tình huống', 'Đóng vai gặp đồng nghiệp mới, đổi bộ phận ở lượt 2.'),
  ('T01-B6', 'T01', 6, 'Kiểm tra cuối tuần', 'Thu 45–60 giây và hỏi lại 1 câu.'),
  ('T02-B1', 'T02', 1, 'Từ vựng và nội dung nền', 'Luyện cặp *thirteen/thirty*, *fifteen/fifty*, bảng chữ cái và mã lô.'),
  ('T02-B2', 'T02', 2, 'Nghe và ghi dữ liệu', 'Nghe *A voicemail message*. Ghi tên, số điện thoại và yêu cầu chính.'),
  ('T02-B3', 'T02', 3, 'Luyện nói', 'Đọc lại số lượng, giờ và mã lô theo từng ký tự.'),
  ('T02-B4', 'T02', 4, 'Luyện viết', 'Tạo phiếu 10 dữ liệu và viết tin nhắn xác nhận 2 câu.'),
  ('T02-B5', 'T02', 5, 'Thực hành tình huống', 'Nghe đọc dữ liệu mới, xin nhắc lại 2 mục khó.'),
  ('T02-B6', 'T02', 6, 'Kiểm tra cuối tuần', 'Nghe và xác nhận 10 dữ liệu. Mục tiêu 9/10.'),
  ('T03-B1', 'T03', 1, 'Từ vựng và nội dung nền', 'Học từ chỉ vị trí và câu xin giúp đỡ.'),
  ('T03-B2', 'T03', 2, 'Nghe và ghi dữ liệu', 'Nghe *Ordering in a café*. Ghi món, giá và lựa chọn dùng tại chỗ hay mang đi.'),
  ('T03-B3', 'T03', 3, 'Luyện nói', 'Tả đường từ cửa vào tới một địa điểm cụ thể.'),
  ('T03-B4', 'T03', 4, 'Luyện viết', 'Viết hai đoạn hội thoại ngắn về hỏi đường và gọi món.'),
  ('T03-B5', 'T03', 5, 'Thực hành tình huống', 'Đóng vai hỏi đường, gọi món rồi xin hóa đơn.'),
  ('T03-B6', 'T03', 6, 'Kiểm tra cuối tuần', 'Xử lý ba tình huống với địa điểm, món hoặc giá mới.'),
  ('T04-B1', 'T04', 1, 'Từ vựng và nội dung nền', 'Học cách đọc ngày giờ và ba câu đổi lịch.'),
  ('T04-B2', 'T04', 2, 'Nghe và ghi dữ liệu', 'Nghe *Changing a meeting time*. Ghi giờ cũ, giờ mới và người xác nhận.'),
  ('T04-B3', 'T04', 3, 'Luyện nói', 'Đọc lại giờ theo Việt Nam, luyện nhấn vào ngày và giờ.'),
  ('T04-B4', 'T04', 4, 'Luyện viết', 'Viết tin nhắn đề xuất lịch mới và nhờ xác nhận.'),
  ('T04-B5', 'T04', 5, 'Thực hành tình huống', 'Đổi lịch khi người kia từ chối phương án đầu.'),
  ('T04-B6', 'T04', 6, 'Kiểm tra cuối tuần', 'Kiểm tra chặng 1 gồm nói, nghe dữ liệu và nhắn chốt lịch.'),
  ('T05-B1', 'T05', 1, 'Từ vựng và nội dung nền', 'Đọc phiếu kiểm MP-120, tìm mã lô, tài liệu và số mẫu.'),
  ('T05-B2', 'T05', 2, 'Nghe và ghi dữ liệu', 'Nghe người học cùng đọc kịch bản, điền thông tin còn thiếu.'),
  ('T05-B3', 'T05', 3, 'Luyện nói', 'Đọc lại mã và phiên bản. Luyện thêm hỏi vị trí trong kho.'),
  ('T05-B4', 'T05', 4, 'Luyện viết', 'Soạn 4 câu hỏi về yêu cầu, mẫu chuẩn, cỡ mẫu và mẫu tem.'),
  ('T05-B5', 'T05', 5, 'Thực hành tình huống', 'Đóng vai hai người đang có hai phiên bản tài liệu.'),
  ('T05-B6', 'T05', 6, 'Kiểm tra cuối tuần', 'Xác nhận dữ liệu trên phiếu và viết tin nhắn kiểm tra lại phiên bản.'),
  ('T06-B1', 'T06', 1, 'Từ vựng và nội dung nền', 'Học từ chỉ lỗi ngoại quan và sáu vị trí.'),
  ('T06-B2', 'T06', 2, 'Nghe và ghi dữ liệu', 'Nghe mô tả, ghép lỗi với vị trí và số sản phẩm.'),
  ('T06-B3', 'T06', 3, 'Luyện nói', 'Nói theo khung vật, lỗi, vị trí và số lượng.'),
  ('T06-B4', 'T06', 4, 'Luyện viết', 'Điền bảng quan sát, tách số lỗi khỏi số sản phẩm.'),
  ('T06-B5', 'T06', 5, 'Thực hành tình huống', 'Mô tả đồ vật hoặc ảnh cho người nghe ghi lại.'),
  ('T06-B6', 'T06', 6, 'Kiểm tra cuối tuần', 'Mô tả sáu quan sát và tính số sản phẩm lỗi khác nhau.'),
  ('T07-B1', 'T07', 1, 'Từ vựng và nội dung nền', 'Đọc độ dài, giới hạn trên và giới hạn dưới.'),
  ('T07-B2', 'T07', 2, 'Nghe và ghi dữ liệu', 'Nghe số đo rồi viết lại bằng số có đơn vị.'),
  ('T07-B3', 'T07', 3, 'Luyện nói', 'Nói câu *It measured…* và luyện yêu cầu đọc lại.'),
  ('T07-B4', 'T07', 4, 'Luyện viết', 'Phân loại năm số đo theo khoảng giả lập.'),
  ('T07-B5', 'T07', 5, 'Thực hành tình huống', 'Đổi đơn vị hoặc bộ số của tình huống rồi đọc lại.'),
  ('T07-B6', 'T07', 6, 'Kiểm tra cuối tuần', 'Đọc năm số đo và giải thích từng mục nằm trong hay ngoài khoảng.'),
  ('T08-B1', 'T08', 1, 'Từ vựng và nội dung nền', 'Đọc ca B-204, gạch bốn ý báo cáo.'),
  ('T08-B2', 'T08', 2, 'Nghe và ghi dữ liệu', 'Nghe bản báo cáo, ghi riêng phạm vi, lỗi, ảnh và hạn.'),
  ('T08-B3', 'T08', 3, 'Luyện nói', 'Thu âm 60–90 giây và tự nghe lại dữ liệu.'),
  ('T08-B4', 'T08', 4, 'Luyện viết', 'Viết báo cáo bốn câu, ghi phần đang chờ đánh giá.'),
  ('T08-B5', 'T08', 5, 'Thực hành tình huống', 'Đóng vai khi trưởng nhóm hỏi tình trạng cả lô.'),
  ('T08-B6', 'T08', 6, 'Kiểm tra cuối tuần', 'Kiểm tra chặng 2 với dữ liệu mới và hạn cập nhật rõ.'),
  ('T09-B1', 'T09', 1, 'Từ vựng và nội dung nền', 'Đọc *An email explaining a problem*, rút cấu trúc.'),
  ('T09-B2', 'T09', 2, 'Nghe và ghi dữ liệu', 'Nghe dữ liệu ngắn từ ca D-410 và ghi từ khóa.'),
  ('T09-B3', 'T09', 3, 'Luyện nói', 'Trình bày phát hiện trong 45 giây trước khi viết.'),
  ('T09-B4', 'T09', 4, 'Luyện viết', 'Viết email 80–120 từ cho ca B-204, rà số liệu và yêu cầu.'),
  ('T09-B5', 'T09', 5, 'Thực hành tình huống', 'Sửa tiêu đề email, mốc cập nhật và phần còn bỏ ngỏ.'),
  ('T09-B6', 'T09', 6, 'Kiểm tra cuối tuần', 'Viết email mới từ bộ dữ liệu D-410, dùng bảng tự chấm.'),
  ('T10-B1', 'T10', 1, 'Từ vựng và nội dung nền', 'Học cách mở cuộc gọi và xin mã, số lượng, ảnh.'),
  ('T10-B2', 'T10', 2, 'Nghe và ghi dữ liệu', 'Nghe *A phone call from a customer*, ghi yêu cầu và cách phản hồi.'),
  ('T10-B3', 'T10', 3, 'Luyện nói', 'Luyện hỏi lại khi nghe thiếu mã lô hoặc số lượng.'),
  ('T10-B4', 'T10', 4, 'Luyện viết', 'Viết ghi chú cuộc gọi tách lời khách báo và thông tin đã xác minh.'),
  ('T10-B5', 'T10', 5, 'Thực hành tình huống', 'Đóng vai khiếu nại thùng móp rồi đổi sang sai nhãn.'),
  ('T10-B6', 'T10', 6, 'Kiểm tra cuối tuần', 'Gọi giả lập 3 phút và gửi tin nhắn tóm tắt.'),
  ('T11-B1', 'T11', 1, 'Từ vựng và nội dung nền', 'Học các mẫu *We propose…*, *As agreed…*, *We are still…*.'),
  ('T11-B2', 'T11', 2, 'Nghe và ghi dữ liệu', 'Nghe ba cam kết và ghi việc, người phụ trách, hạn.'),
  ('T11-B3', 'T11', 3, 'Luyện nói', 'Nói lại các đầu việc trước khi kết thúc họp.'),
  ('T11-B4', 'T11', 4, 'Luyện viết', 'Viết tóm tắt sau họp từ dữ liệu đã cho.'),
  ('T11-B5', 'T11', 5, 'Thực hành tình huống', 'Đóng vai khi khách muốn biết giờ xuất hàng trong khi quyết định còn chờ.'),
  ('T11-B6', 'T11', 6, 'Kiểm tra cuối tuần', 'Soạn email tóm tắt với ba việc, người và hạn.'),
  ('T12-B1', 'T12', 1, 'Từ vựng và nội dung nền', 'Đọc hồ sơ C-310, xác định dữ liệu đã biết và cần xác minh.'),
  ('T12-B2', 'T12', 2, 'Nghe và ghi dữ liệu', 'Nghe bổ sung thông tin đã duyệt, cập nhật ghi chú.'),
  ('T12-B3', 'T12', 3, 'Luyện nói', 'Báo cáo nội bộ 60–90 giây.'),
  ('T12-B4', 'T12', 4, 'Luyện viết', 'Viết email 80–120 từ gửi khách.'),
  ('T12-B5', 'T12', 5, 'Thực hành tình huống', 'Gọi 2–3 phút, trả lời hai câu hỏi và xác nhận bước sau.'),
  ('T12-B6', 'T12', 6, 'Kiểm tra cuối tuần', 'Thi lại bằng ca E-522 mới, tự chấm và đối chiếu bài đầu vào.')
on conflict (code) do update set lesson_code = excluded.lesson_code, session_number = excluded.session_number, title = excluded.title, task = excluded.task;

insert into public.vocabulary_cards (id, lesson_code, english, vietnamese) values
  ('T01-V01', 'T01', 'introduce', 'giới thiệu'),
  ('T01-V02', 'T01', 'team', 'nhóm, bộ phận'),
  ('T01-V03', 'T01', 'quality control', 'kiểm soát chất lượng'),
  ('T01-V04', 'T01', 'work in', 'làm việc ở bộ phận'),
  ('T01-V05', 'T01', 'be from', 'đến từ'),
  ('T01-V06', 'T01', 'be responsible for', 'phụ trách'),
  ('T01-V07', 'T01', 'shift', 'ca làm việc'),
  ('T01-V08', 'T01', 'Nice to meet you', 'Rất vui được gặp bạn'),
  ('T02-V01', 'T02', 'quantity', 'số lượng'),
  ('T02-V02', 'T02', 'batch number', 'mã lô'),
  ('T02-V03', 'T02', 'unit', 'đơn vị hoặc sản phẩm'),
  ('T02-V04', 'T02', 'read back', 'đọc lại để xác nhận'),
  ('T02-V05', 'T02', 'carton', 'thùng carton'),
  ('T02-V06', 'T02', 'extension', 'số máy lẻ'),
  ('T02-V07', 'T02', 'zero', 'số không'),
  ('T02-V08', 'T02', 'Could you spell that?', 'Bạn có thể đánh vần giúp không?'),
  ('T03-V01', 'T03', 'next to', 'bên cạnh'),
  ('T03-V02', 'T03', 'across from', 'đối diện'),
  ('T03-V03', 'T03', 'receipt', 'hóa đơn mua hàng'),
  ('T03-V04', 'T03', 'packing area', 'khu đóng gói'),
  ('T03-V05', 'T03', 'entrance', 'lối vào'),
  ('T03-V06', 'T03', 'turn left', 'rẽ trái'),
  ('T03-V07', 'T03', 'to take away', 'mang đi'),
  ('T03-V08', 'T03', 'How much is it?', 'Giá bao nhiêu?'),
  ('T04-V01', 'T04', 'available', 'có thời gian, rảnh'),
  ('T04-V02', 'T04', 'appointment', 'cuộc hẹn'),
  ('T04-V03', 'T04', 'reschedule', 'đổi lịch'),
  ('T04-V04', 'T04', 'confirm', 'xác nhận'),
  ('T04-V05', 'T04', 'meeting invite', 'lời mời họp'),
  ('T04-V06', 'T04', 'time zone', 'múi giờ'),
  ('T04-V07', 'T04', 'bring forward', 'dời sớm lên'),
  ('T04-V08', 'T04', 'postpone', 'dời sang muộn hơn'),
  ('T05-V01', 'T05', 'specification', 'quy cách, yêu cầu kỹ thuật'),
  ('T05-V02', 'T05', 'approved sample', 'mẫu đã được phê duyệt'),
  ('T05-V03', 'T05', 'sample size', 'số đơn vị lấy kiểm'),
  ('T05-V04', 'T05', 'inspection checklist', 'danh sách mục cần kiểm'),
  ('T05-V05', 'T05', 'revision', 'phiên bản sửa đổi'),
  ('T05-V06', 'T05', 'inspection criteria', 'tiêu chí kiểm'),
  ('T05-V07', 'T05', 'label artwork', 'bản thiết kế nhãn'),
  ('T05-V08', 'T05', 'purchase order', 'đơn đặt hàng'),
  ('T06-V01', 'T06', 'scratch', 'vết xước'),
  ('T06-V02', 'T06', 'dent', 'vết móp'),
  ('T06-V03', 'T06', 'crack', 'vết nứt'),
  ('T06-V04', 'T06', 'incorrect label', 'nhãn sai'),
  ('T06-V05', 'T06', 'rear panel', 'mặt sau'),
  ('T06-V06', 'T06', 'loose seam', 'đường may lỏng'),
  ('T06-V07', 'T06', 'top edge', 'mép trên'),
  ('T06-V08', 'T06', 'left side', 'bên trái'),
  ('T06-V09', 'T06', 'damaged seal', 'tem niêm phong hỏng'),
  ('T06-V10', 'T06', 'missing label', 'thiếu nhãn'),
  ('T07-V01', 'T07', 'measurement', 'số đo'),
  ('T07-V02', 'T07', 'tolerance', 'dung sai'),
  ('T07-V03', 'T07', 'within range', 'trong giới hạn'),
  ('T07-V04', 'T07', 'outside the specified range', 'ngoài khoảng quy định'),
  ('T07-V05', 'T07', 'upper limit', 'giới hạn trên'),
  ('T07-V06', 'T07', 'lower limit', 'giới hạn dưới'),
  ('T07-V07', 'T07', 'caliper', 'thước cặp'),
  ('T07-V08', 'T07', 'decimal point', 'dấu thập phân'),
  ('T08-V01', 'T08', 'inspection findings', 'phát hiện khi kiểm'),
  ('T08-V02', 'T08', 'affected units', 'sản phẩm bị ảnh hưởng'),
  ('T08-V03', 'T08', 'on hold', 'đang tạm giữ hoặc tạm dừng'),
  ('T08-V04', 'T08', 'pending review', 'đang chờ xem xét'),
  ('T08-V05', 'T08', 'inspection scope', 'phạm vi kiểm'),
  ('T08-V06', 'T08', 'visual check', 'kiểm ngoại quan'),
  ('T08-V07', 'T08', 'photo log', 'bảng hoặc danh mục ảnh'),
  ('T08-V08', 'T08', 'next step', 'bước tiếp theo'),
  ('T09-V01', 'T09', 'inspection report', 'báo cáo kiểm hàng'),
  ('T09-V02', 'T09', 'attachment', 'tệp đính kèm'),
  ('T09-V03', 'T09', 'clarify', 'làm rõ'),
  ('T09-V04', 'T09', 'follow up', 'trao đổi hoặc cập nhật tiếp'),
  ('T09-V05', 'T09', 'subject line', 'tiêu đề email'),
  ('T09-V06', 'T09', 'initial findings', 'phát hiện ban đầu'),
  ('T09-V07', 'T09', 'for your review', 'để bạn xem xét'),
  ('T09-V08', 'T09', 'separate photo log', 'danh mục ảnh riêng'),
  ('T10-V01', 'T10', 'complaint', 'khiếu nại'),
  ('T10-V02', 'T10', 'affected batch', 'lô bị ảnh hưởng'),
  ('T10-V03', 'T10', 'investigate', 'xác minh, điều tra nguyên nhân'),
  ('T10-V04', 'T10', 'photo evidence', 'ảnh làm bằng chứng'),
  ('T10-V05', 'T10', 'crushed carton', 'thùng bị móp bẹp'),
  ('T10-V06', 'T10', 'delivery note', 'phiếu giao hàng'),
  ('T10-V07', 'T10', 'look into', 'xem xét xác minh'),
  ('T10-V08', 'T10', 'get back to you', 'liên hệ lại với bạn'),
  ('T11-V01', 'T11', 'proposed action', 'biện pháp đề xuất'),
  ('T11-V02', 'T11', 're-inspection', 'kiểm lại'),
  ('T11-V03', 'T11', 'root cause', 'nguyên nhân gốc'),
  ('T11-V04', 'T11', 'corrective action', 'hành động khắc phục nguyên nhân'),
  ('T11-V05', 'T11', 'hold the affected units', 'tạm giữ các sản phẩm bị ảnh hưởng'),
  ('T11-V06', 'T11', 'action owner', 'người chịu trách nhiệm'),
  ('T11-V07', 'T11', 'deadline', 'thời hạn'),
  ('T11-V08', 'T11', 'release decision', 'quyết định xuất hoặc giải phóng lô'),
  ('T12-V01', 'T12', 'inspection scope', 'phạm vi kiểm'),
  ('T12-V02', 'T12', 'preliminary findings', 'phát hiện ban đầu'),
  ('T12-V03', 'T12', 'agreed next steps', 'các bước tiếp theo đã thống nhất'),
  ('T12-V04', 'T12', 'written summary', 'bản tóm tắt bằng văn bản'),
  ('T12-V05', 'T12', 'overlap', 'sự trùng giữa hai nhóm'),
  ('T12-V06', 'T12', 'next update', 'lần cập nhật tiếp theo'),
  ('T12-V07', 'T12', 'still under review', 'vẫn đang được xem xét'),
  ('T12-V08', 'T12', 'escalate for review', 'chuyển lên người phụ trách xem xét')
on conflict (id) do update set lesson_code = excluded.lesson_code, english = excluded.english, vietnamese = excluded.vietnamese;

insert into public.exercises (id, session_code, kind, checkpoint_code, title, prompt_markdown, questions, rubric) values
  ('T01-quiz', 'T01-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"To introduce your department, say…","options":[{"id":"A","text":"I work quality control in."},{"id":"B","text":"I work in quality control."},{"id":"C","text":"I am work in quality control."}]},{"id":"q2","prompt":"What team are you on? hỏi điều gì?","options":[{"id":"A","text":"Hôm nay bạn làm ca nào?"},{"id":"B","text":"Bạn kiểm bao nhiêu mẫu?"},{"id":"C","text":"Bạn làm ở bộ phận nào?"}]}]'::jsonb, '{}'::jsonb),
  ('T01-reading', 'T01-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Hi, I’m Lan. I’m from Da Nang. I work in quality control. On the morning shift, I check labels and write short reports. My colleague Sam checks packaging.

1. Lan đến từ đâu?
2. Lan làm hai việc gì trong ca sáng?
3. Ai kiểm bao bì?', '[]'::jsonb, '{}'::jsonb),
  ('T01-listening', 'T01-B2', 'listening', null, 'Nghe và ghi chú', 'Ghi 3 tên và một thông tin về một người. Dò lời thoại sau hai lượt nghe. [Meeting other students (A1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a1/meeting-other-students).

Nhờ người học cùng đọc kịch bản T01 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Người nói tên gì?
2. Người nói làm ở bộ phận nào?
3. Họ bắt đầu lúc mấy giờ?', '[]'::jsonb, '{}'::jsonb),
  ('T01-speaking', 'T01-B3', 'speaking', null, 'Bài nói', 'Tự giới thiệu tên, bộ phận và một việc bạn làm. Sau đó hỏi lại tên hoặc bộ phận của người đối diện.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T01-writing', 'T01-B4', 'writing', null, 'Bài viết', 'Viết tin nhắn 4–5 câu giới thiệu với đồng nghiệp mới. Nêu tên, nơi ở, việc thường làm và một câu hỏi.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T01-checkpoint', 'T01-B6', 'speaking', null, 'Kiểm tra cuối tuần', 'Thu âm 45–60 giây. Có lời chào, tên, nơi ở hoặc bộ phận, một nhiệm vụ và một câu hỏi. Mở bài mẫu sau lượt đầu.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T02-quiz', 'T02-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Chọn câu để xác nhận số nghe chưa rõ.","options":[{"id":"A","text":"How do I spell your name?"},{"id":"B","text":"Is the batch late?"},{"id":"C","text":"Did you say fifteen or fifty?"}]},{"id":"q2","prompt":"‘50 mm’ nên đọc với đơn vị nào?","options":[{"id":"A","text":"Fifty millimeters."},{"id":"B","text":"Fifty centimeters."},{"id":"C","text":"Fifteen millimeters."}]}]'::jsonb, '{}'::jsonb),
  ('T02-reading', 'T02-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Pick list. Batch R-506. Quantity: 15 cartons. Sample size: 8 units. Inspection: 10:30 a.m. Contact: Alex, extension 308.

1. Mã lô nào?
2. Kiểm bao nhiêu sản phẩm mẫu và lúc mấy giờ?
3. Số máy lẻ của Alex là gì?', '[]'::jsonb, '{}'::jsonb),
  ('T02-listening', 'T02-B2', 'listening', null, 'Nghe và ghi chú', 'Ghi người gọi, số điện thoại và yêu cầu chính. So sánh số đã ghi với lời thoại. [A voicemail message (A1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a1/voicemail-message?page=0).

Nhờ người học cùng đọc kịch bản T02 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Đơn 1: mã lô, số thùng, số mẫu, giờ kiểm.
2. Đơn 2: mã lô, số thùng, số mẫu, giờ kiểm.
3. Số máy lẻ và hạn gửi ghi chú.', '[]'::jsonb, '{}'::jsonb),
  ('T02-speaking', 'T02-B3', 'speaking', null, 'Bài nói', 'Nhờ một người đọc 10 thông tin trộn giữa số lượng, giờ, mã lô và đơn vị. Ghi lại rồi nhắc lại. Mục tiêu 9/10.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T02-writing', 'T02-B4', 'writing', null, 'Bài viết', 'Xác nhận lô R-506, kiểm 8 mẫu lúc 10:30 sáng. Nhờ người nhận xác nhận mã và giờ. Viết 2–3 câu.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T02-checkpoint', 'T02-B6', 'listening', null, 'Kiểm tra cuối tuần', 'Làm bài nghe 10 dữ liệu trong tuần này với người đọc. Nếu đã đọc trước, nhờ đổi hai mã, bốn số lượng, hai giờ, số máy lẻ và hạn gửi. Chấm mỗi dữ liệu 1 điểm, mục tiêu 9/10.', '[]'::jsonb, '{}'::jsonb),
  ('T03-quiz', 'T03-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Bạn muốn hỏi khu đóng gói nằm ở đâu.","options":[{"id":"A","text":"Where is the packing area?"},{"id":"B","text":"How much is the packing material?"},{"id":"C","text":"When is the inspection?"}]},{"id":"q2","prompt":"‘Across from the entrance’ nghĩa là gì?","options":[{"id":"A","text":"Bên trong lối vào."},{"id":"B","text":"Đối diện lối vào."},{"id":"C","text":"Bên cạnh lối vào."}]}]'::jsonb, '{}'::jsonb),
  ('T03-reading', 'T03-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> From the entrance, go straight to the lift. The café is across from the lift. The packing area is next to the loading dock. The loading dock is on the ground floor.

1. Quán cà phê ở đâu so với thang máy?
2. Khu đóng gói cạnh đâu?
3. Khu bốc dỡ ở tầng nào?', '[]'::jsonb, '{}'::jsonb),
  ('T03-listening', 'T03-B2', 'listening', null, 'Nghe và ghi chú', 'Chọn hai lượt gọi món. Ghi món, giá và dùng tại chỗ hay mang đi nếu được nêu. [Ordering in a café (A1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a1/ordering-cafe).

Nhờ người học cùng đọc kịch bản T03 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Quán ở đâu?
2. Gọi những món gì và dùng ở đâu?
3. Giá bao nhiêu, cần xin gì?', '[]'::jsonb, '{}'::jsonb),
  ('T03-speaking', 'T03-B3', 'speaking', null, 'Bài nói', 'Đóng vai hỏi đường đến khu đóng gói, gọi một món và xin hóa đơn. Đổi địa điểm và món ở lượt hai.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T03-writing', 'T03-B4', 'writing', null, 'Bài viết', 'Viết chỉ dẫn 3 câu từ cửa chính đến một địa điểm bạn biết. Dùng ít nhất hai cụm chỉ vị trí.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T03-checkpoint', 'T03-B6', 'speaking', null, 'Kiểm tra cuối tuần', 'Đóng vai hỏi đường, gọi món và xin hóa đơn. Mỗi cảnh cần ít nhất một câu hỏi, một lượt đáp và một lời kết lịch sự. Đổi dữ liệu giữa hai lượt.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T04-quiz', 'T04-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Chọn câu đề nghị lùi lịch lịch sự.","options":[{"id":"A","text":"We met on Wednesday."},{"id":"B","text":"Could we move it to Wednesday?"},{"id":"C","text":"Where were you on Wednesday?"}]},{"id":"q2","prompt":"Giới từ đúng trong ‘Wednesday ___ 10 a.m.’ là gì?","options":[{"id":"A","text":"in"},{"id":"B","text":"on"},{"id":"C","text":"at"}]}]'::jsonb, '{}'::jsonb),
  ('T04-reading', 'T04-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> The original call was on Tuesday at 2 p.m. Alex can’t make it. Wednesday at 10 a.m. Vietnam time works for both teams. Alex will send the updated invite.

1. Lịch cũ là khi nào?
2. Lịch mới là khi nào, theo múi giờ nào?
3. Ai gửi lịch cập nhật?', '[]'::jsonb, '{}'::jsonb),
  ('T04-listening', 'T04-B2', 'listening', null, 'Nghe và ghi chú', 'Ghi giờ cũ, giờ chốt lại và người sẽ gửi lời mời mới. [Changing a meeting time (A2) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/a2/changing-meeting-time).

Nhờ người học cùng đọc kịch bản T04 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Lịch cũ?
2. Ngày, giờ và múi giờ mới?
3. Ai gửi lịch mới và khi nào?', '[]'::jsonb, '{}'::jsonb),
  ('T04-speaking', 'T04-B3', 'speaking', null, 'Bài nói', 'Gọi giả lập để đổi lịch từ thứ Ba sang thứ Tư. Gửi lại tin nhắn hai câu gồm ngày, giờ và múi giờ.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T04-writing', 'T04-B4', 'writing', null, 'Bài viết', 'Viết tin nhắn 3 câu: nêu lịch cũ, chốt lịch thứ Năm lúc 10:15 sáng theo giờ Việt Nam và nhờ xác nhận.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T04-checkpoint', 'T04-B6', 'speaking', 'week4', 'Kiểm tra cuối tuần', 'Làm bài kiểm tra chặng 1 (T04-B6). Thu âm giới thiệu 45–60 giây. Nhờ người học cùng đọc kịch bản kiểm tra T04-B6 trong Phần C để ghi 10 dữ liệu mới. Sau đó đóng vai đổi cuộc gọi từ thứ Ba 14:00 sang thứ Năm 10:15 theo giờ Việt Nam. Người kia từ chối lịch thứ Tư. Gửi tin nhắn chốt lịch mới gồm ngày, giờ và múi giờ. Mốc đạt nằm trong Lộ trình.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T05-quiz', 'T05-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Từ nào chỉ mẫu đã được duyệt?","options":[{"id":"A","text":"Batch number."},{"id":"B","text":"Sample size."},{"id":"C","text":"Approved sample."}]},{"id":"q2","prompt":"Bạn cần hỏi bản sửa đổi nào phải sử dụng.","options":[{"id":"A","text":"Which revision should we use?"},{"id":"B","text":"Is the label scratched?"},{"id":"C","text":"How many defects did we find?"}]}]'::jsonb, '{}'::jsonb),
  ('T05-reading', 'T05-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Practice inspection sheet. Batch MP-120. Specification: revision C. Sample size: 12 units. Approved reference sample: R-02. Label artwork: revision B. Checks: appearance, dimensions and label.

1. Phiên bản nào cho quy cách, phiên bản nào cho nhãn?
2. Kiểm bao nhiêu mẫu và lấy mẫu chuẩn nào?
3. Ba mục cần kiểm là gì?', '[]'::jsonb, '{}'::jsonb),
  ('T05-listening', 'T05-B2', 'listening', null, 'Nghe và ghi chú', 'Nhờ người học cùng đọc kịch bản T05 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Mã lô và giờ bắt đầu?
2. Hai tài liệu dùng phiên bản nào?
3. Số mẫu và mã mẫu chuẩn?', '[]'::jsonb, '{}'::jsonb),
  ('T05-speaking', 'T05-B3', 'speaking', null, 'Bài nói', 'Soạn ba câu hỏi cho trưởng nhóm về phiên bản quy cách, mẫu chuẩn và số lượng cần kiểm. Nhắc lại phần đã được xác nhận.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T05-writing', 'T05-B4', 'writing', null, 'Bài viết', 'Bạn có hai bản quy cách B và C. Viết tin nhắn yêu cầu trưởng nhóm xác nhận phiên bản, số mẫu và mẫu chuẩn cho lô MP-120.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T05-checkpoint', 'T05-B6', 'speaking', null, 'Kiểm tra cuối tuần', 'Đọc phiếu MP-120, nói lại đúng mã, phiên bản quy cách, phiên bản nhãn, 12 mẫu và R-02. Sau đó hỏi lại khi người đối diện đưa một phiên bản khác.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T06-quiz', 'T06-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Chọn câu diễn đạt ‘một sản phẩm có hai vết xước’.","options":[{"id":"A","text":"One unit has two scratches."},{"id":"B","text":"Two units have one scratch each."},{"id":"C","text":"Two units have scratches."}]},{"id":"q2","prompt":"Mô tả nào nêu rõ vị trí lỗi?","options":[{"id":"A","text":"There is a defect."},{"id":"B","text":"There is a dent on the top edge."},{"id":"C","text":"It looks wrong."}]}]'::jsonb, '{}'::jsonb),
  ('T06-reading', 'T06-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Observation log. S01: one scratch on the front panel and one dent on the top edge. S02: one crack near the left corner. S03: missing rear label. S04: damaged seal on the right side and one scratch on the bottom.

1. Có bao nhiêu phát hiện riêng lẻ và bao nhiêu sản phẩm khác nhau bị ảnh hưởng?
2. Sản phẩm nào có cả xước và móp?
3. Sản phẩm nào thiếu nhãn, nhãn ở vị trí nào?', '[]'::jsonb, '{}'::jsonb),
  ('T06-listening', 'T06-B2', 'listening', null, 'Nghe và ghi chú', 'Nhờ người học cùng đọc kịch bản T06 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. S01 có gì và ở đâu?
2. S02 có gì và ở đâu?
3. S03 thiếu gì?', '[]'::jsonb, '{}'::jsonb),
  ('T06-speaking', 'T06-B3', 'speaking', null, 'Bài nói', 'Dùng đồ vật hoặc ảnh tự chuẩn bị để mô tả sáu quan sát. Thêm vị trí, số lượng và ảnh cần gửi. Phân biệt một sản phẩm có nhiều lỗi với số sản phẩm bị lỗi.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T06-writing', 'T06-B4', 'writing', null, 'Bài viết', 'Từ phiếu quan sát, viết 4 dòng bàn giao gồm mã sản phẩm, lỗi và vị trí. Thêm tổng số sản phẩm bị ảnh hưởng.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T06-checkpoint', 'T06-B6', 'speaking', null, 'Kiểm tra cuối tuần', 'Mô tả đủ sáu quan sát và nêu đúng bốn sản phẩm bị ảnh hưởng. Nhờ người nghe ghi lại tên lỗi và vị trí, rồi đổi vai.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T07-quiz', 'T07-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Nếu khoảng cho phép 9.5–10.5 mm, 10.7 mm được mô tả thế nào?","options":[{"id":"A","text":"Within the specified range."},{"id":"B","text":"Outside the specified range."},{"id":"C","text":"Exactly at the lower limit."}]},{"id":"q2","prompt":"Cách đọc 10.7 mm là gì?","options":[{"id":"A","text":"Ten point zero seven millimeters."},{"id":"B","text":"Seventeen millimeters."},{"id":"C","text":"Ten point seven millimeters."}]}]'::jsonb, '{}'::jsonb),
  ('T07-reading', 'T07-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Training sheet. Allowed length: 9.5–10.5 mm, inclusive. S01: 9.4 mm. S02: 9.5 mm. S03: 10.0 mm. S04: 10.5 mm. S05: 10.7 mm.

1. Mẫu nào ngoài khoảng?
2. Mẫu nào nằm đúng hai giới hạn?
3. Số đo cao nhất là bao nhiêu?', '[]'::jsonb, '{}'::jsonb),
  ('T07-listening', 'T07-B2', 'listening', null, 'Nghe và ghi chú', 'Nhờ người học cùng đọc kịch bản T07 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Khoảng cho phép?
2. S02 đo được bao nhiêu và ở trong hay ngoài?
3. S05 đo được bao nhiêu và ở trong hay ngoài?', '[]'::jsonb, '{}'::jsonb),
  ('T07-speaking', 'T07-B3', 'speaking', null, 'Bài nói', 'Đọc năm số đo thành tiếng. Với khoảng 9.5–10.5 mm, lần lượt kiểm 9.4, 9.5, 10.0, 10.5, 10.7 mm và giải thích từng kết quả. Giả định hai biên nằm trong khoảng.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T07-writing', 'T07-B4', 'writing', null, 'Bài viết', 'Viết một ghi chú nêu khoảng cho phép và hai mẫu nằm ngoài khoảng. Ghi đủ mã và đơn vị.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T07-checkpoint', 'T07-B6', 'speaking', null, 'Kiểm tra cuối tuần', 'Đọc to cả năm số đo, rồi so sánh từng mẫu với giới hạn. Mốc gợi ý là ít nhất 4/5 kết quả đúng và đọc chuẩn đơn vị cả năm mẫu.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T08-quiz', 'T08-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Câu nào báo cáo chính xác phạm vi đã kiểm?","options":[{"id":"A","text":"The entire shipment failed."},{"id":"B","text":"Exactly three units in the entire shipment were scratched."},{"id":"C","text":"We found scratches on three of the 20 units inspected."}]},{"id":"q2","prompt":"‘Pending review’ có nghĩa gì?","options":[{"id":"A","text":"Đang chờ xem xét."},{"id":"B","text":"Đã hoàn tất khắc phục."},{"id":"C","text":"Đã duyệt xuất hàng."}]}]'::jsonb, '{}'::jsonb),
  ('T08-reading', 'T08-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Batch B-204. Visual inspection: 20 units checked. Affected sample units: 3 with front-panel scratches. Photos: P01–P03 attached. Lot disposition: pending review. Full report due at 3 p.m. Vietnam time.

1. Đã kiểm bao nhiêu, có mấy sản phẩm có lỗi và ở đâu?
2. Có bằng chứng gì?
3. Tình trạng cả lô và hạn gửi báo cáo?', '[]'::jsonb, '{}'::jsonb),
  ('T08-listening', 'T08-B2', 'listening', null, 'Nghe và ghi chú', 'Nhờ người học cùng đọc kịch bản T08 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Mã lô, phạm vi và số sản phẩm có vết xước?
2. Ảnh có mã nào?
3. Tình trạng và hạn gửi báo cáo?', '[]'::jsonb, '{}'::jsonb),
  ('T08-speaking', 'T08-B3', 'speaking', null, 'Bài nói', 'Tạo báo cáo bốn câu từ dữ liệu 20 mẫu, 3 sản phẩm có vết xước, có ảnh, báo cáo trước 15:00. Không tự suy ra kết luận cho cả lô khi chưa có quyết định được duyệt.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T08-writing', 'T08-B4', 'writing', null, 'Bài viết', 'Viết báo cáo 4–5 câu về B-204 gửi trưởng nhóm. Nêu phạm vi, phát hiện, ảnh, tình trạng và bước tiếp theo.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T08-checkpoint', 'T08-B6', 'speaking', 'week8', 'Kiểm tra cuối tuần', 'Kiểm tra chặng 2 với lô R-375. Kiểm 16 mẫu, 2 thùng có vết móp ở cạnh bên, ảnh đã đính kèm, trạng thái lô đang chờ đánh giá và báo cáo chậm nhất 14:30 giờ Việt Nam. Nói 60–90 giây. Sau đó, so sánh 11.9, 12.0, 12.3, 12.6 và 12.7 mm với khoảng 12.0–12.6 mm, gồm cả hai biên.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T09-quiz', 'T09-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Câu nào cam kết thời điểm cập nhật rõ ràng?","options":[{"id":"A","text":"I’ll send the next update by 3 p.m. Vietnam time on Tuesday."},{"id":"B","text":"Hopefully, we can finish this."},{"id":"C","text":"I’ll get back to you soon."}]},{"id":"q2","prompt":"Tiêu đề nào giúp nhận diện đúng lô?","options":[{"id":"A","text":"Hello again."},{"id":"B","text":"Inspection update for batch B-204."},{"id":"C","text":"Important information."}]}]'::jsonb, '{}'::jsonb),
  ('T09-reading', 'T09-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Email brief. Batch D-410. We checked 18 units. Two had incorrect labels. Photos are ready. The approved label file is being checked. Ask whether the customer needs a separate photo log. Next update: Wednesday by 11 a.m. Vietnam time.

1. Bao nhiêu sản phẩm đã kiểm và bao nhiêu có lỗi nhãn?
2. Việc nào còn đang kiểm tra?
3. Cần xin khách xác nhận gì và hạn cập nhật?', '[]'::jsonb, '{}'::jsonb),
  ('T09-listening', 'T09-B2', 'listening', null, 'Nghe và ghi chú', 'Tìm lời mở đầu, thông tin chính và yêu cầu của người viết. Sau đó áp cấu trúc vào ca kiểm hàng. [An email explaining a problem (A2) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/writing/a2/email-explaining-problem).

Nhờ người học cùng đọc kịch bản T09 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Mã lô?
2. Số mẫu và lỗi?
3. Thời hạn cập nhật?', '[]'::jsonb, '{}'::jsonb),
  ('T09-speaking', 'T09-B3', 'speaking', null, 'Bài nói', 'Tóm tắt ca B-204 trong 45 giây trước khi viết email. Nói phạm vi, phát hiện, ảnh đã có, việc đang kiểm tra và hạn cập nhật. Lượt sau đổi mã lô và số mẫu sang ca D-410.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T09-writing', 'T09-B4', 'writing', null, 'Bài viết', 'Dựa vào dữ liệu D-410, viết email cho Alex 80–120 từ. Nêu dữ kiện đã xác nhận, phần đang kiểm tra, ảnh, câu hỏi cho khách và hạn.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T09-checkpoint', 'T09-B6', 'writing', null, 'Kiểm tra cuối tuần', 'Dùng đề email D-410, viết trong 20 phút trước khi xem mẫu. Rà đúng lô, số mẫu, số có nhãn sai, ảnh, phần đang kiểm tra, yêu cầu và mốc cập nhật. Chấm theo rubric.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T10-quiz', 'T10-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Câu nào phù hợp khi chưa xác định nguyên nhân?","options":[{"id":"A","text":"It was definitely the carrier’s fault."},{"id":"B","text":"We’re reviewing what happened and will update you by 4 p.m."},{"id":"C","text":"We guarantee it won’t happen again."}]},{"id":"q2","prompt":"Bạn muốn xin ảnh và mã lô.","options":[{"id":"A","text":"Could you close the case?"},{"id":"B","text":"Please compare the price and the shipment date."},{"id":"C","text":"Could you share some photos and the batch number?"}]}]'::jsonb, '{}'::jsonb),
  ('T10-reading', 'T10-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Call note. Customer Alex reported that four cartons from batch G-108 arrived crushed. No photos have been received yet. QC will request photos of the labels and cartons. Next update: today by 4 p.m. Vietnam time.

1. Khách báo gì, về lô nào?
2. Chứng cứ nào còn thiếu?
3. Mốc cập nhật tiếp theo?', '[]'::jsonb, '{}'::jsonb),
  ('T10-listening', 'T10-B2', 'listening', null, 'Nghe và ghi chú', 'Ghi vấn đề khách muốn trao đổi, yêu cầu cụ thể và cách nhân viên tìm phương án. Mượn cách mở và kết thúc cuộc gọi cho tình huống QC. [A phone call from a customer (B1) — British Council LearnEnglish](https://learnenglish.britishcouncil.org/free-resources/listening/b1/phone-call-customer).

Nhờ người học cùng đọc kịch bản T10 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Ai gọi và về lô nào?
2. Khách báo tổng bao nhiêu thùng? Chi tiết nào đã nêu?
3. Khi nào khách có thể gửi ảnh?', '[]'::jsonb, '{}'::jsonb),
  ('T10-speaking', 'T10-B3', 'speaking', null, 'Bài nói', 'Đóng vai xử lý khách báo thùng móp. Xác nhận ảnh, mã lô, số thùng, sau đó hẹn thời điểm cập nhật. Đổi tình huống thành sai nhãn ở lượt hai.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T10-writing', 'T10-B4', 'writing', null, 'Bài viết', 'Viết ghi chú cuộc gọi 4 dòng. Ghi lại khách báo gì, thông tin đã có, thông tin cần xin và thời điểm cập nhật.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T10-checkpoint', 'T10-B6', 'speaking', null, 'Kiểm tra cuối tuần', 'Đóng vai gọi 3 phút. Lượt 1 dùng G-108. Lượt 2 khách báo lô P-214 có 3 nhãn sai, chưa rõ mã hàng in trên nhãn. Xin ảnh và mã, đọc lại số lượng, chốt giờ cập nhật.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T11-quiz', 'T11-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Câu nào nêu rõ ai làm, làm gì và khi nào?","options":[{"id":"A","text":"The results may be available at some point."},{"id":"B","text":"Someone will send something soon."},{"id":"C","text":"The QC team will send the results by noon tomorrow."}]},{"id":"q2","prompt":"Câu nào nói nguyên nhân vẫn đang được xác minh?","options":[{"id":"A","text":"The cause is still under investigation."},{"id":"B","text":"The complaint has been closed."},{"id":"C","text":"The root cause has been confirmed."}]}]'::jsonb, '{}'::jsonb),
  ('T11-reading', 'T11-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Meeting notes, batch H-702. Agreed: warehouse keeps affected units on hold and confirms segregation by 9 a.m. Thursday. QC completes re-inspection by 11 a.m. Thursday. Minh updates customer by noon Thursday. Vietnam time applies. Proposed: add a label verification step. Cause and release decision: pending.

1. Kho, QC và Minh mỗi bên làm gì, hạn nào?
2. Việc nào mới là đề xuất?
3. Phần nào đang chờ?', '[]'::jsonb, '{}'::jsonb),
  ('T11-listening', 'T11-B2', 'listening', null, 'Nghe và ghi chú', 'Nhờ người học cùng đọc kịch bản T11 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Ghi 3 đầu việc, người và hạn.
2. Múi giờ được dùng?
3. Điều gì mới được đề xuất?', '[]'::jsonb, '{}'::jsonb),
  ('T11-speaking', 'T11-B3', 'speaking', null, 'Bài nói', 'Đóng vai kết thúc cuộc họp H-702. Trong 45–60 giây, nói lại việc của kho, QC và Minh cùng hạn tương ứng. Sau đó nêu bước kiểm nhãn mới được đề xuất và hỏi người nghe xác nhận các đầu việc đã chốt.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T11-writing', 'T11-B4', 'writing', null, 'Bài viết', 'Soạn email tóm tắt họp cho lô H-702. Nêu đủ ba đầu việc có người và hạn, xác định riêng việc mới đề xuất và hai nội dung đang chờ.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T11-checkpoint', 'T11-B6', 'writing', null, 'Kiểm tra cuối tuần', 'Viết tóm tắt H-702 trước khi mở mẫu. Đọc lại ba người phụ trách và thời hạn trong một lượt nói 45–60 giây. Đổi hạn của QC và cập nhật lại email.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T12-quiz', 'T12-B1', 'quiz', null, 'Kiểm tra nhanh', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"Khi chưa rõ hai nhóm lỗi có trùng, nên diễn đạt thế nào?","options":[{"id":"A","text":"Two units had damaged packaging, and one had an incorrect label. We’re checking for overlap."},{"id":"B","text":"Exactly two units had issues."},{"id":"C","text":"Exactly three different units had issues."}]},{"id":"q2","prompt":"Bước kết thúc cuộc gọi nào phù hợp nhất?","options":[{"id":"A","text":"Repeat the greeting."},{"id":"B","text":"Confirm who will do what and when."},{"id":"C","text":"Guess when the shipment will be released."}]}]'::jsonb, '{}'::jsonb),
  ('T12-reading', 'T12-B1', 'reading', null, 'Đọc và lấy dữ liệu', '> Trial case C-310. Checked: 24 units. Damaged packaging: 2 units. Incorrect label: 1 unit. The team hasn’t matched the unit IDs across the two findings. Photos are ready. The lot status is under review. Next update: by 3 p.m. Vietnam time today.

1. Đã kiểm bao nhiêu? Hai nhóm lỗi có số lượng bao nhiêu?
2. Điều gì chưa rõ về số sản phẩm duy nhất?
3. Có gì để gửi và hạn nào?', '[]'::jsonb, '{}'::jsonb),
  ('T12-listening', 'T12-B2', 'listening', null, 'Nghe và ghi chú', 'Nhờ người học cùng đọc kịch bản T12 ở Phần C hai lượt trong khi bạn giữ phần chữ đóng. Lượt hai, đọc lại dữ liệu cho người đọc xác nhận.

1. Có những ảnh nào?
2. Ai xác minh điều gì?
3. Ai cập nhật khách và khi nào?', '[]'::jsonb, '{}'::jsonb),
  ('T12-speaking', 'T12-B3', 'speaking', null, 'Bài nói', 'Đóng vai từ đầu đến cuối với lô C-310. Dữ liệu: kiểm 24, 2 bao bì hỏng, 1 nhãn sai, chưa rõ sản phẩm lỗi nhãn có nằm trong nhóm hỏng bao bì. Viết 80–120 từ và nói 2–3 phút. Chấm theo rubric.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T12-writing', 'T12-B4', 'writing', null, 'Bài viết', 'Dùng ca C-310 để viết email 80–120 từ. Có phạm vi, lỗi, phần chưa rõ, ảnh và hạn cập nhật. Sau đó dùng email làm ghi chú để nói 2–3 phút.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('placement-quiz', null, 'quiz', 'placement', 'Đầu vào: 10 câu ngôn ngữ', 'Chọn một đáp án đúng cho mỗi câu.', '[{"id":"q1","prompt":"I ___ in quality control.","options":[{"id":"A","text":"work"},{"id":"B","text":"works"},{"id":"C","text":"working"}]},{"id":"q2","prompt":"Bạn muốn hỏi đồng nghiệp làm ở bộ phận nào.","options":[{"id":"A","text":"Where is your office?"},{"id":"B","text":"What team are you on?"},{"id":"C","text":"What time did you start?"}]},{"id":"q3","prompt":"Eighteen cartons là bao nhiêu?","options":[{"id":"A","text":"80 thùng"},{"id":"B","text":"8 thùng"},{"id":"C","text":"18 thùng"}]},{"id":"q4","prompt":"Bạn muốn người kia nói lại với tốc độ chậm hơn.","options":[{"id":"A","text":"Could you write a report?"},{"id":"B","text":"Could you repeat that more slowly?"},{"id":"C","text":"Could you reschedule the call?"}]},{"id":"q5","prompt":"Cụm nào dùng đúng giới từ?","options":[{"id":"A","text":"on Tuesday at 9 a.m."},{"id":"B","text":"at Tuesday on 9 a.m."},{"id":"C","text":"in Tuesday on 9 a.m."}]},{"id":"q6","prompt":"A scratch on the rear panel là gì?","options":[{"id":"A","text":"Vết móp trên mặt sau"},{"id":"B","text":"Vết nứt trên mặt trước"},{"id":"C","text":"Vết xước trên mặt sau"}]},{"id":"q7","prompt":"Khoảng được phép 4.5–5.5 mm, gồm cả hai biên. Mẫu đo 5.7 mm.","options":[{"id":"A","text":"The measurement is within range."},{"id":"B","text":"The measurement is outside the specified range."},{"id":"C","text":"The measurement is at the lower limit."}]},{"id":"q8","prompt":"Câu nào nói 2 trong 10 sản phẩm đã kiểm có lỗi nhãn?","options":[{"id":"A","text":"We found ten incorrect labels on two units."},{"id":"B","text":"Only two units were inspected."},{"id":"C","text":"Two of the ten units inspected had incorrect labels."}]},{"id":"q9","prompt":"Chọn cách cập nhật khi chưa xác định được nguyên nhân.","options":[{"id":"A","text":"We are reviewing the issue and will update you by noon."},{"id":"B","text":"We’ve confirmed the supplier caused the issue."},{"id":"C","text":"We guarantee the issue won’t happen again."}]},{"id":"q10","prompt":"Câu nào chốt việc và người chịu trách nhiệm rõ nhất?","options":[{"id":"A","text":"Someone will send the details later."},{"id":"B","text":"The QC team will send the report by 3 p.m. Vietnam time."},{"id":"C","text":"The report might be finished soon."}]}]'::jsonb, '{}'::jsonb),
  ('placement-listening', null, 'listening', 'placement', 'Đầu vào: nghe dữ liệu', 'Nhờ người học cùng đọc kịch bản A2 ở Phần C hai lượt. Lượt đầu ghi dữ liệu, lượt hai kiểm tra lại. Nếu học một mình, dùng bài A voicemail message của tuần 2 để lấy mốc luyện nghe, rồi bổ sung bài số liệu khi có người đọc. Mỗi mục đúng 1 điểm.

| Thông tin | Mục cần điền |
| --- | --- |
| Đơn thứ nhất | Mã lô, số thùng, số mẫu, giờ kiểm |
| Đơn thứ hai | Mã lô, số thùng, số mẫu, giờ kiểm |
| Liên hệ và hạn | Số máy lẻ, hạn gửi ghi chú |', '[]'::jsonb, '{}'::jsonb),
  ('placement-speaking', null, 'speaking', 'placement', 'Đầu vào: bài nói', 'Thu âm 45–60 giây. Nêu tên, nơi ở hoặc bộ phận, một việc thường làm và hỏi lại người đối diện một câu. Nếu chưa biết từ chuyên ngành, dùng câu đơn bạn đã biết. Tự chấm theo 4 tiêu chí trong Lộ trình.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('placement-writing', null, 'writing', 'placement', 'Đầu vào: bài viết', '**Phiếu mẫu:** Batch N-205. Inspected: 10 units. Finding: 2 units had scratches on the side panel. Photos: ready. Next update: 3 p.m. Vietnam time today.

Gạch chân mã lô, tổng số mẫu, lỗi, vị trí và giờ. Viết 4–5 câu tiếng Anh cho đồng nghiệp gồm phạm vi kiểm, phát hiện, ảnh và mốc cập nhật. Đối chiếu bài mẫu A4 ở Phần C.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T12-final-writing', 'T12-B6', 'writing', 'week12', 'Cuối khóa E-522: email', 'Làm ca này sau khi đã luyện C-310. Nên chia thành khoảng 40–50 phút gồm đọc 5 phút, nghe 5 phút, viết 15–20 phút, nói 5 phút và tự chấm 10 phút.

| Dữ liệu | Nội dung |
| --- | --- |
| Phạm vi | Lô E-522. Kiểm ngoại quan 30 sản phẩm. |
| Bao bì | Hai sản phẩm U14 và U18 có thùng bị móp. |
| Nhãn | Một sản phẩm U18 có nhãn sai. |
| Bằng chứng | Ba ảnh, gồm hai ảnh bao bì và một ảnh nhãn. |
| Trạng thái | Tình trạng cả lô vẫn đang chờ xem xét. |
| Hành động | Kho tiếp tục giữ hai sản phẩm có lỗi. QC rà soát hồ sơ trước 13:30 giờ Việt Nam. Bạn cập nhật cho khách chậm nhất 15:00 cùng ngày theo giờ Việt Nam. |

**Đề thực hành**

1. Đọc phiếu và ghi số mẫu, số vấn đề theo từng nhóm và số sản phẩm có lỗi khác nhau.
2. Nhờ một người đọc phần bổ sung bên dưới sau khi bạn đóng tài liệu. Ghi lại người thực hiện, thời hạn mới và việc cần xác nhận.
3. Viết email 80–120 từ tiếng Anh nêu phạm vi, phát hiện, trùng lặp, ảnh, tình trạng và mốc cập nhật mới.
4. Đóng vai gọi 2–3 phút. Khách hỏi: ‘Were three different units affected?’ và ‘Can we release the lot today?’ Hãy trả lời có căn cứ và chốt bước tiếp theo.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb),
  ('T12-final-speaking', 'T12-B6', 'speaking', 'week12', 'Cuối khóa E-522: cuộc gọi', 'Làm ca này sau khi đã luyện C-310. Nên chia thành khoảng 40–50 phút gồm đọc 5 phút, nghe 5 phút, viết 15–20 phút, nói 5 phút và tự chấm 10 phút.

| Dữ liệu | Nội dung |
| --- | --- |
| Phạm vi | Lô E-522. Kiểm ngoại quan 30 sản phẩm. |
| Bao bì | Hai sản phẩm U14 và U18 có thùng bị móp. |
| Nhãn | Một sản phẩm U18 có nhãn sai. |
| Bằng chứng | Ba ảnh, gồm hai ảnh bao bì và một ảnh nhãn. |
| Trạng thái | Tình trạng cả lô vẫn đang chờ xem xét. |
| Hành động | Kho tiếp tục giữ hai sản phẩm có lỗi. QC rà soát hồ sơ trước 13:30 giờ Việt Nam. Bạn cập nhật cho khách chậm nhất 15:00 cùng ngày theo giờ Việt Nam. |

**Đề thực hành**

1. Đọc phiếu và ghi số mẫu, số vấn đề theo từng nhóm và số sản phẩm có lỗi khác nhau.
2. Nhờ một người đọc phần bổ sung bên dưới sau khi bạn đóng tài liệu. Ghi lại người thực hiện, thời hạn mới và việc cần xác nhận.
3. Viết email 80–120 từ tiếng Anh nêu phạm vi, phát hiện, trùng lặp, ảnh, tình trạng và mốc cập nhật mới.
4. Đóng vai gọi 2–3 phút. Khách hỏi: ‘Were three different units affected?’ và ‘Can we release the lot today?’ Hãy trả lời có căn cứ và chốt bước tiếp theo.', '[]'::jsonb, '{"maxScore":8,"criteria":[{"id":"content","label":"Hoàn thành nội dung","max":2},{"id":"accuracy","label":"Chính xác dữ liệu","max":2},{"id":"clarity","label":"Dễ hiểu","max":2},{"id":"interaction","label":"Tương tác hoặc chốt việc","max":2}]}'::jsonb)
on conflict (id) do update set session_code = excluded.session_code, kind = excluded.kind, checkpoint_code = excluded.checkpoint_code, title = excluded.title, prompt_markdown = excluded.prompt_markdown, questions = excluded.questions, rubric = excluded.rubric;

insert into public.exercise_answer_keys (exercise_id, answers) values
  ('T01-quiz', '[{"questionId":"q1","answer":"B","explanation":"Dùng work in + tên bộ phận."},{"questionId":"q2","answer":"C","explanation":"Team ở đây chỉ nhóm hoặc bộ phận."}]'::jsonb),
  ('T01-reading', '[{"kind":"reference","markdown":"1. Da Nang.\n2. She checks labels and writes short reports.\n3. Sam."}]'::jsonb),
  ('T01-listening', '[{"kind":"reference","markdown":"1. Erin.\n2. The packing team.\n3. Eight o’clock."},{"kind":"script","markdown":"> Hello, I’m Erin. I’m from Hue. I work in the packing team. My colleague Ben works in quality control. We start at eight."}]'::jsonb),
  ('T01-speaking', '[{"kind":"reference","markdown":"> Hi, I’m Minh. I work in quality control. I check products and record inspection results. What team are you on?"}]'::jsonb),
  ('T01-writing', '[{"kind":"reference","markdown":"> Hi, I’m Minh. I’m from Da Nang. I work in quality control. I check labels on the morning shift. What team are you on?"}]'::jsonb),
  ('T02-quiz', '[{"questionId":"q1","answer":"C","explanation":"Nêu hai số dễ nhầm để người nói xác nhận."},{"questionId":"q2","answer":"A","explanation":"mm là millimeters. Fifty là 50."}]'::jsonb),
  ('T02-reading', '[{"kind":"reference","markdown":"1. R-506.\n2. 8 units at 10:30 a.m.\n3. 308."}]'::jsonb),
  ('T02-listening', '[{"kind":"reference","markdown":"1. M-804. 18 cartons. 5 sample units. 10:15 a.m.\n2. N-602. 80 cartons. 9 sample units. 2:50 p.m.\n3. 308. by 4 p.m."},{"kind":"script","markdown":"> First order, batch M-eight-zero-four: eighteen cartons, five sample units, at ten fifteen a.m. Second order, batch N-six-zero-two: eighty cartons, nine sample units, at two fifty p.m. My extension is three-zero-eight. Please send the note by four p.m."}]'::jsonb),
  ('T02-speaking', '[{"kind":"reference","markdown":"> Let me read that back: batch B-204, fifteen units, at ten thirty. Is that correct?"}]'::jsonb),
  ('T02-writing', '[{"kind":"reference","markdown":"> Just to confirm, we’ll inspect eight units from batch R-506 at 10:30 a.m. Could you confirm the batch number and time?"}]'::jsonb),
  ('T03-quiz', '[{"questionId":"q1","answer":"A","explanation":"Where hỏi vị trí."},{"questionId":"q2","answer":"B","explanation":"Across from nghĩa là đối diện."}]'::jsonb),
  ('T03-reading', '[{"kind":"reference","markdown":"1. Across from the lift.\n2. Next to the loading dock.\n3. On the ground floor."}]'::jsonb),
  ('T03-listening', '[{"kind":"reference","markdown":"1. Next to the main entrance.\n2. A regular iced tea and a sandwich, to take away.\n3. Eight dollars. a receipt."},{"kind":"script","markdown":"> The café is next to the main entrance. Order one regular iced tea and one sandwich to take away. The total is eight dollars. Ask for a receipt, please."}]'::jsonb),
  ('T03-speaking', '[{"kind":"reference","markdown":"> Could I have a coffee and a sandwich, please? Could I have the receipt as well?"}]'::jsonb),
  ('T03-writing', '[{"kind":"reference","markdown":"> Go straight from the main entrance. Turn left at the lift. The café is next to the reception desk."}]'::jsonb),
  ('T04-quiz', '[{"questionId":"q1","answer":"B","explanation":"Could we move it to…? dùng để đề xuất giờ hoặc ngày mới."},{"questionId":"q2","answer":"C","explanation":"Dùng at trước giờ cụ thể."}]'::jsonb),
  ('T04-reading', '[{"kind":"reference","markdown":"1. Tuesday at 2 p.m.\n2. Wednesday at 10 a.m. Vietnam time.\n3. Alex."}]'::jsonb),
  ('T04-listening', '[{"kind":"reference","markdown":"1. Tuesday at 2 p.m. Vietnam time.\n2. Thursday at 10:15 a.m. Vietnam time.\n3. Sara, this afternoon."},{"kind":"script","markdown":"> Our original call was on Tuesday at two p.m. Vietnam time. Wednesday is fully booked. Thursday at ten fifteen a.m. Vietnam time works for both teams. Sara will send a new invite this afternoon."}]'::jsonb),
  ('T04-speaking', '[{"kind":"reference","markdown":"> Thanks for the update. Our call is confirmed for Wednesday, June 10, at 10 a.m. Vietnam time."}]'::jsonb),
  ('T04-writing', '[{"kind":"reference","markdown":"> We originally planned to meet on Tuesday at 2 p.m. Could we move the call to Thursday at 10:15 a.m. Vietnam time? Please confirm if that works for you."}]'::jsonb),
  ('T04-checkpoint', '[{"kind":"reference","markdown":"> First order, batch R-six-zero-four: eighteen cartons and five sample units. The check starts at eight forty-five a.m. Second order, batch Q-nine-one-eight: eighty cartons and nine sample units. The check starts at two fifty p.m. My extension is four-zero-six. Please send the note by four fifteen p.m.\n\n| Đơn thứ nhất | Đơn thứ hai | Liên hệ và hạn |\n|---|---|---|\n| R-604, 18 thùng, 5 mẫu, 08:45 | Q-918, 80 thùng, 9 mẫu, 14:50 | Máy lẻ 406, hạn gửi ghi chú 16:15 |\n\nMỗi dữ liệu đúng được 1 điểm, tổng 10. Khi chốt lịch, đối chiếu cả ba phần **thứ Năm**, **10:15 sáng**, **giờ Việt Nam**."}]'::jsonb),
  ('T05-quiz', '[{"questionId":"q1","answer":"C","explanation":"Approved sample là mẫu dùng để đối chiếu khi được chỉ định."},{"questionId":"q2","answer":"A","explanation":"Which revision hỏi phiên bản cần dùng."}]'::jsonb),
  ('T05-reading', '[{"kind":"reference","markdown":"1. Specification revision C. label artwork revision B.\n2. 12 units. reference sample R-02.\n3. Appearance, dimensions and label."}]'::jsonb),
  ('T05-listening', '[{"kind":"reference","markdown":"1. MP-120. 9 a.m.\n2. Specification revision C and label artwork revision B.\n3. 12 units. R-02."},{"kind":"script","markdown":"> For batch MP-one-two-zero, use revision C of the specification and revision B of the label artwork. Check twelve units against the approved reference sample R-zero-two. Start at nine a.m."}]'::jsonb),
  ('T05-speaking', '[{"kind":"reference","markdown":"> We’ll use revision C and the approved sample. Could you confirm the sample size for this lot?"}]'::jsonb),
  ('T05-writing', '[{"kind":"reference","markdown":"> Hi Alex, I have revisions B and C of the specification for batch MP-120. Could you confirm which revision to use, how many units to inspect, and which reference sample has been approved?"}]'::jsonb),
  ('T06-quiz', '[{"questionId":"q1","answer":"A","explanation":"Số sản phẩm là một, số vết xước là hai."},{"questionId":"q2","answer":"B","explanation":"On the top edge chỉ rõ vị trí ở mép trên."}]'::jsonb),
  ('T06-reading', '[{"kind":"reference","markdown":"1. Six observations across four affected units.\n2. S01.\n3. S03. the rear label is missing."}]'::jsonb),
  ('T06-listening', '[{"kind":"reference","markdown":"1. A scratch on the front panel and a dent on the top edge.\n2. A crack near the left corner.\n3. The rear label."},{"kind":"script","markdown":"> Unit S-zero-one has a scratch on the front panel and a dent on the top edge. Unit S-zero-two has a crack near the left corner. The rear label is missing on S-zero-three."}]'::jsonb),
  ('T06-speaking', '[{"kind":"reference","markdown":"> We found two scratches on one unit. Both scratches are near the top edge of the front panel."}]'::jsonb),
  ('T06-writing', '[{"kind":"reference","markdown":"> S01 has a front-panel scratch and a dent on the top edge. S02 has a crack near the left corner. S03 is missing its rear label. S04 has a damaged seal on the right side and a scratch on the bottom. Four units were affected."}]'::jsonb),
  ('T07-quiz', '[{"questionId":"q1","answer":"B","explanation":"10.7 mm vượt giới hạn trên 10.5 mm."},{"questionId":"q2","answer":"C","explanation":"Đọc point rồi từng chữ số sau dấu thập phân."}]'::jsonb),
  ('T07-reading', '[{"kind":"reference","markdown":"1. S01 and S05.\n2. S02 is at the lower limit. S04 is at the upper limit.\n3. 10.7 mm (S05)."}]'::jsonb),
  ('T07-listening', '[{"kind":"reference","markdown":"1. 9.5–10.5 mm, including both limits.\n2. 9.5 mm. within range.\n3. 10.7 mm. outside range."},{"kind":"script","markdown":"> The allowed range is nine point five to ten point five millimeters, including both limits. Sample S-zero-two measured nine point five millimeters. Sample S-zero-five measured ten point seven millimeters."}]'::jsonb),
  ('T07-speaking', '[{"kind":"reference","markdown":"> 9.4 and 10.7 millimeters are outside the range. 9.5, 10.0 and 10.5 millimeters are within the range."}]'::jsonb),
  ('T07-writing', '[{"kind":"reference","markdown":"> The allowed range is 9.5 to 10.5 mm, including both limits. S01 measured 9.4 mm and S05 measured 10.7 mm. Both measurements are outside the specified range."}]'::jsonb),
  ('T08-quiz', '[{"questionId":"q1","answer":"C","explanation":"Dữ liệu chỉ xác nhận kết quả trong 20 sản phẩm đã kiểm."},{"questionId":"q2","answer":"A","explanation":"Pending review diễn tả trạng thái đang đợi người có thẩm quyền rà soát."}]'::jsonb),
  ('T08-reading', '[{"kind":"reference","markdown":"1. 20 checked. 3 had front-panel scratches.\n2. Photos P01–P03.\n3. Pending review. report by 3 p.m. Vietnam time."}]'::jsonb),
  ('T08-listening', '[{"kind":"reference","markdown":"1. B-204. 20 checked. 3 had scratches on the front panel.\n2. P01–P03.\n3. Under review. by 3 p.m. Vietnam time."},{"kind":"script","markdown":"> We checked twenty units from batch B-two-zero-four. Three units had scratches on the front panel. Photos P-zero-one to P-zero-three are attached. The lot status is still under review. I’ll send the full report by three p.m. Vietnam time."}]'::jsonb),
  ('T08-speaking', '[{"kind":"reference","markdown":"> We inspected 20 units from batch B-204. Three units had scratches on the front panel. The photos are attached. I’ll send the full report by 3 p.m."}]'::jsonb),
  ('T08-writing', '[{"kind":"reference","markdown":"> We inspected 20 units from batch B-204. Three units had scratches on the front panel. Photos P01–P03 are attached. The overall lot status is pending review. I’ll send the full report by 3 p.m. Vietnam time."}]'::jsonb),
  ('T08-checkpoint', '[{"kind":"reference","markdown":"> We inspected 16 units from batch R-375. We found dents on the side of two cartons. Photos are attached. The overall lot status is under review. I’ll send the full report by 2:30 p.m. Vietnam time.\n\n11.9 và 12.7 mm nằm ngoài khoảng. 12.0, 12.3 và 12.6 mm nằm trong khoảng đã cho."}]'::jsonb),
  ('T09-quiz', '[{"questionId":"q1","answer":"A","explanation":"Có giờ, ngày và múi giờ cụ thể."},{"questionId":"q2","answer":"B","explanation":"Tiêu đề nêu chủ đề và mã lô."}]'::jsonb),
  ('T09-reading', '[{"kind":"reference","markdown":"1. 18 checked. 2 had incorrect labels.\n2. The approved label file is being checked.\n3. Ask whether a separate photo log is needed. The next update is due by 11 a.m. Vietnam time on Wednesday."}]'::jsonb),
  ('T09-listening', '[{"kind":"reference","markdown":"1. D-410.\n2. 18 inspected. 2 had incorrect labels.\n3. By 11 a.m. Vietnam time on Wednesday."},{"kind":"script","markdown":"> This is the update for batch D-four-one-zero. We checked eighteen units and found two with incorrect labels. The photos are ready. The next update is due by eleven a.m. Vietnam time on Wednesday."}]'::jsonb),
  ('T09-speaking', '[{"kind":"reference","markdown":"> Here’s a quick update on batch B-204. We inspected 20 units and found scratches on the front panels of three units. Photos P01 to P03 are ready for review. We’re checking whether any other units are affected. The overall lot status is still under review. I’ll share the next update by 3 p.m. Vietnam time on Tuesday."}]'::jsonb),
  ('T09-writing', '[{"kind":"reference","markdown":"> Subject: Inspection update for batch D-410\n>\n> Hi Alex,\n>\n> I’m writing to share the initial inspection findings for batch D-410. We checked 18 units and found two with incorrect labels. I’ve attached photos showing the labels on the affected units. We are comparing them with the approved label file to confirm the differences. Could you confirm whether you need a separate photo log for your review? I’ll send the next update by 11 a.m. Vietnam time on Wednesday, even if the review is still in progress. Please let me know if you need any other details.\n>\n> Best regards,\n> Minh"}]'::jsonb),
  ('T10-quiz', '[{"questionId":"q1","answer":"B","explanation":"Nêu hướng xác minh và mốc cập nhật mà chưa khẳng định nguyên nhân."},{"questionId":"q2","answer":"C","explanation":"Câu hỏi yêu cầu đúng ảnh và mã lô."}]'::jsonb),
  ('T10-reading', '[{"kind":"reference","markdown":"1. Four crushed cartons from G-108.\n2. Photos of the labels and cartons.\n3. Today by 4 p.m. Vietnam time."}]'::jsonb),
  ('T10-listening', '[{"kind":"reference","markdown":"1. Alex, batch G-108.\n2. Four cartons. two damaged near the top, the other two not checked in detail.\n3. Before noon."},{"kind":"script","markdown":"> This is Alex. I’m calling about batch G-one-zero-eight. Four cartons arrived crushed. Two cartons were damaged near the top, but I haven’t checked the other two in detail. I can send photos before noon."}]'::jsonb),
  ('T10-speaking', '[{"kind":"reference","markdown":"> I’m sorry to hear that. Could you send a photo of the label and confirm the batch number and affected quantity? I’ll review the details with our team and update you by 4 p.m. Vietnam time."}]'::jsonb),
  ('T10-writing', '[{"kind":"reference","markdown":"> Alex reported four crushed cartons from batch G-108. Photos have not been received yet. I’ll request photos of the carton damage and labels. I’ll send an update by 4 p.m. Vietnam time today."}]'::jsonb),
  ('T11-quiz', '[{"questionId":"q1","answer":"C","explanation":"Câu có người phụ trách, hành động và thời hạn."},{"questionId":"q2","answer":"A","explanation":"Still under investigation nghĩa là còn đang xác minh."}]'::jsonb),
  ('T11-reading', '[{"kind":"reference","markdown":"1. On Thursday, the warehouse confirms segregation by 9 a.m., QC completes re-inspection by 11 a.m., and Minh updates the customer by noon. All times are Vietnam time.\n2. Adding a label verification step.\n3. The cause and the release decision."}]'::jsonb),
  ('T11-listening', '[{"kind":"reference","markdown":"1. On Thursday, the warehouse confirms segregation by 9 a.m., QC finishes re-inspection by 11 a.m., and Minh updates the customer by noon.\n2. Vietnam time.\n3. Adding an extra label check."},{"kind":"script","markdown":"> For batch H-seven-zero-two, the warehouse will confirm segregation by nine a.m. on Thursday. QC will finish the re-inspection by eleven. Minh will update the customer by noon. All times are Vietnam time. The extra label check is a proposal."}]'::jsonb),
  ('T11-speaking', '[{"kind":"reference","markdown":"> Before we finish, let me confirm the next steps for batch H-702. The warehouse team will keep the affected units on hold and confirm segregation by 9 a.m. on Thursday. QC will complete the re-inspection by 11 a.m., and I’ll update you by noon. All times are Vietnam time. We’ve proposed an extra label check. The cause and release decision are still under review. Does that match your notes?"}]'::jsonb),
  ('T11-writing', '[{"kind":"reference","markdown":"> Subject: Next steps for batch H-702\n>\n> Hi Alex,\n>\n> As agreed, the warehouse team will keep the affected units on hold and confirm segregation by 9 a.m. on Thursday. QC will finish the re-inspection by 11 a.m., and I’ll update you by noon. All times are Vietnam time. The extra label verification step is our proposal. We are still investigating the cause, and the release decision is pending review.\n>\n> Best regards,\n> Minh"}]'::jsonb),
  ('T12-quiz', '[{"questionId":"q1","answer":"A","explanation":"Mô tả từng nhóm và phần cần xác minh. Chưa thể kết luận số sản phẩm duy nhất."},{"questionId":"q2","answer":"B","explanation":"Trách nhiệm và thời hạn giúp cả hai bên theo dõi bước kế tiếp."}]'::jsonb),
  ('T12-reading', '[{"kind":"reference","markdown":"1. 24 checked. 2 had damaged packaging and 1 had an incorrect label.\n2. It is unclear whether the unit with the incorrect label is in the packaging-damage group.\n3. Photos. update by 3 p.m. Vietnam time today."}]'::jsonb),
  ('T12-listening', '[{"kind":"reference","markdown":"1. Two packaging-damage photos and one label photo.\n2. Anita reviews and matches the unit IDs.\n3. Minh, by 3 p.m. Vietnam time."},{"kind":"script","markdown":"> Update on C-three-one-zero. Both damaged packaging photos are ready, and the incorrect label has a separate photo. The unit IDs have not yet been matched. Anita will review the IDs. Minh will update the customer by three p.m. Vietnam time."}]'::jsonb),
  ('T12-speaking', '[{"kind":"reference","markdown":"> We inspected 24 units from batch C-310. Two units had damaged packaging, and one had an incorrect label. We are checking whether one unit had both issues. I’ll share the photos now and send the next update by 3 p.m. Vietnam time."}]'::jsonb),
  ('T12-writing', '[{"kind":"reference","markdown":"> Subject: Inspection update for batch C-310\n>\n> Hi Alex,\n>\n> We inspected 24 units from batch C-310. We found damaged packaging on two units and an incorrect label on one unit. Our QC team is matching the unit IDs to confirm whether the label issue and packaging damage occurred on the same unit. I’ve attached photos of the findings for your review. The overall lot status is still under review. I’ll send the next update by 3 p.m. Vietnam time today. Please let me know if you need any additional information about the inspected samples.\n>\n> Best regards,\n> Minh"}]'::jsonb),
  ('placement-quiz', '[{"questionId":"q1","answer":"A","explanation":"Sau I, dùng dạng work trong hiện tại đơn."},{"questionId":"q2","answer":"B","explanation":"What team…? hỏi đội hoặc bộ phận."},{"questionId":"q3","answer":"C","explanation":"Eighteen là 18. Eighty là 80."},{"questionId":"q4","answer":"B","explanation":"Repeat that more slowly nghĩa là nói lại chậm hơn."},{"questionId":"q5","answer":"A","explanation":"On đi với thứ hoặc ngày cụ thể, at đi với giờ."},{"questionId":"q6","answer":"C","explanation":"Scratch là vết xước. Rear panel là mặt sau."},{"questionId":"q7","answer":"B","explanation":"5.7 mm vượt giới hạn trên 5.5 mm."},{"questionId":"q8","answer":"C","explanation":"Câu giữ đúng số mẫu và số sản phẩm có lỗi nhãn."},{"questionId":"q9","answer":"A","explanation":"Câu cho biết đang làm gì và khi nào sẽ phản hồi."},{"questionId":"q10","answer":"B","explanation":"Câu có người phụ trách, việc cần làm và thời hạn cụ thể."}]'::jsonb),
  ('placement-listening', '[{"kind":"reference","markdown":"> First order, batch L-two-one-eight: thirteen cartons and six sample units. The check starts at nine forty-five a.m. Second order, batch K-five-zero-seven: thirty cartons and four sample units. The check starts at one twenty p.m. My extension is three-four-six. Please send the note by four thirty p.m.\n\n| Đơn thứ nhất | Đơn thứ hai | Liên hệ và hạn |\n| --- | --- | --- |\n| L-218. 13 thùng. 6 mẫu. 9:45 sáng | K-507. 30 thùng. 4 mẫu. 13:20 | Máy lẻ 346. trước hoặc đúng 16:30 |"}]'::jsonb),
  ('placement-speaking', '[{"kind":"reference","markdown":"> Hi, I’m Minh. I’m from Da Nang, and I work in quality control. On a normal shift, I check labels and packaging. I take photos if I find a problem and share the details with my team. What team are you on, and what do you usually do during your shift?"}]'::jsonb),
  ('placement-writing', '[{"kind":"reference","markdown":"> We inspected 10 units from batch N-205. Two units had scratches on the side panel. The photos are ready. I’ll share them in the next update by 3 p.m. Vietnam time today."}]'::jsonb),
  ('T12-final-writing', '[{"kind":"script","markdown":"> A quick update: QC will finish the record review by two p.m. Vietnam time. Please move the customer update to three thirty p.m. Vietnam time today and ask whether they need the photos in a separate file."},{"kind":"reference","markdown":"30 mẫu đã kiểm. Có 2 sản phẩm có bao bì móp và 1 sản phẩm có nhãn sai. U18 thuộc cả hai nhóm nên có tổng cộng 2 sản phẩm khác nhau bị ảnh hưởng. Ảnh có 3 tấm. Cả lô vẫn đang chờ xem xét. Theo cập nhật mới, QC rà soát trước hoặc đúng 14:00, bạn cập nhật trước hoặc đúng 15:30 giờ Việt Nam hôm nay và hỏi khách có muốn nhận ảnh trong một tệp riêng."},{"kind":"model","markdown":"> Subject: Inspection update for batch E-522\n>\n> Hi Alex,\n>\n> We visually inspected 30 units from batch E-522. Two units had crushed cartons, and one of those units also had an incorrect label. I’ve attached two photos of the carton damage and one photo of the label. The overall lot status is still under review, and the two affected units remain on hold. Our QC team will review the records by 2 p.m. Vietnam time. I’ll send the next update by 3:30 p.m. Vietnam time today. Would you like the photos in a separate file?\n>\n> Best regards,\n> Minh"}]'::jsonb),
  ('T12-final-speaking', '[{"kind":"script","markdown":"> A quick update: QC will finish the record review by two p.m. Vietnam time. Please move the customer update to three thirty p.m. Vietnam time today and ask whether they need the photos in a separate file."},{"kind":"reference","markdown":"30 mẫu đã kiểm. Có 2 sản phẩm có bao bì móp và 1 sản phẩm có nhãn sai. U18 thuộc cả hai nhóm nên có tổng cộng 2 sản phẩm khác nhau bị ảnh hưởng. Ảnh có 3 tấm. Cả lô vẫn đang chờ xem xét. Theo cập nhật mới, QC rà soát trước hoặc đúng 14:00, bạn cập nhật trước hoặc đúng 15:30 giờ Việt Nam hôm nay và hỏi khách có muốn nhận ảnh trong một tệp riêng."},{"kind":"model","markdown":"| Vai | Lời thoại |\n|---|---|\n| Minh | Hi Alex, this is Minh from QC. I’m calling about our visual inspection of batch E-522. Is now a good time for a quick update? |\n| Alex | Yes. I saw the note about two damaged cartons and one incorrect label. Were three different units affected? |\n| Minh | We checked 30 units. Two units, U14 and U18, had damaged cartons. U18 also had the incorrect label, so two distinct units were affected. We have two photos of the carton damage and one photo of the label. |\n| Alex | Thanks for clarifying. Can we release the lot today? We need to plan the shipment. |\n| Minh | The lot status is still under review. The warehouse is keeping U14 and U18 on hold. Our QC team will finish reviewing the records by 2 p.m. Vietnam time. I’ll send you the next update by 3:30 p.m. Vietnam time today. |\n| Alex | Could you send the photos separately so I can forward them to our team? |\n| Minh | Yes. Just to confirm, I’ll send the three photos in a separate file and update you by 3:30 p.m. Vietnam time. The release decision is still pending review. Is there anything else your team needs from us for now? |\n| Alex | That covers it. Please let me know if the status changes before the next update. |\n| Minh | I will. Thank you for your time, Alex. I’ll follow up as agreed. |\n\nLuyện theo cặp và dành 2–3 phút cho cả cuộc gọi, gồm phần khách hỏi lại. Khi tự luyện, đọc câu của Alex rồi dừng trước khi trả lời theo ý mình.\n\nChấm email và cuộc gọi riêng theo rubric. Mục tiêu của mỗi bài là ít nhất 6/8, dữ liệu 2/2. Lưu bản đầu tiên và bản đã tự sửa để thấy tiến bộ."}]'::jsonb)
on conflict (exercise_id) do update set answers = excluded.answers;

commit;

