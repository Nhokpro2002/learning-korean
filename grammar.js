/* Ngữ pháp theo bài – Tiếng Hàn tổng hợp Sơ cấp 1
   Định dạng:
   # bài | cấu trúc | nghĩa ngắn        → bắt đầu một điểm ngữ pháp
   > giải thích                         = công thức                 ! ghi chú
   câu tiếng Hàn | nghĩa tiếng Việt     → ví dụ ([...] = phần ngữ pháp được tô đậm, " / " = xuống dòng hội thoại)
*/
const GRAMMAR_RAW=`
# 1|N입니다 / N입니까?|là N / có phải là N không?
> Đuôi câu trang trọng gắn sau danh từ. 입니다 dùng để trần thuật, 입니까? dùng để hỏi.
= N + 입니다.   N + 입니까?
저는 마이[입니다].|Tôi là Mai.
저는 베트남 사람[입니다].|Tôi là người Việt Nam.
제 이름은 김민수[입니다].|Tên tôi là Kim Min-su.
저는 회사원[입니다].|Tôi là nhân viên công ty.
학생[입니까]?|Bạn là học sinh phải không?
선생님은 한국 사람[입니까]?|Thầy/cô là người Hàn Quốc phải không?
이름이 무엇[입니까]?|Tên bạn là gì?
가: 직업이 무엇[입니까]? / 나: 요리사[입니다].|A: Nghề của bạn là gì? / B: Tôi là đầu bếp.

# 1|N은/는|trợ từ chủ đề
> Đánh dấu chủ đề của câu (cái đang được nói đến), cũng dùng để so sánh, đối chiếu.
= N có patchim + 은   ·   N không có patchim + 는
저[는] 학생입니다.|Tôi là học sinh.
제 친구[는] 의사입니다.|Bạn tôi là bác sĩ.
선생님[은] 한국 사람입니다.|Thầy giáo là người Hàn Quốc.
흐엉 씨[는] 베트남 사람입니다.|Hương là người Việt Nam.
제 이름[은] 투안입니다.|Tên tôi là Tuấn.
마이클 씨[는] 미국 사람입니까?|Michael là người Mỹ phải không?
저[는] 베트남 사람이고 친구[는] 태국 사람입니다.|Tôi là người Việt, còn bạn tôi là người Thái.

# 1|네 / 아니요|vâng / không
> Trả lời câu hỏi có/không. Sau 아니요 thường nói lại thông tin đúng.
가: 학생입니까? / 나: [네], 학생입니다.|A: Bạn là học sinh à? / B: Vâng, tôi là học sinh.
가: 일본 사람입니까? / 나: [아니요], 베트남 사람입니다.|A: Bạn là người Nhật à? / B: Không, tôi là người Việt Nam.
가: 의사입니까? / 나: [네], 의사입니다.|A: Anh là bác sĩ à? / B: Vâng, tôi là bác sĩ.
가: 마이 씨는 선생님입니까? / 나: [아니요], 학생입니다.|A: Mai là giáo viên à? / B: Không, là học sinh.
가: 한국 사람입니까? / 나: [네], 반갑습니다.|A: Bạn là người Hàn à? / B: Vâng, rất vui được gặp bạn.

# 2|이것 / 그것 / 저것|cái này / cái đó / cái kia
> 이 = gần người nói, 그 = gần người nghe, 저 = xa cả hai. Ghép với danh từ: 이 사람, 그 책, 저 건물.
= 이것 (này) · 그것 (đó) · 저것 (kia) · 무엇 (cái gì)
[이것]은 책입니다.|Cái này là quyển sách.
[그것]은 무엇입니까?|Cái đó là cái gì?
[저것]은 시계입니다.|Cái kia là đồng hồ.
[이] 사람은 제 친구입니다.|Người này là bạn tôi.
[저] 건물은 도서관입니다.|Tòa nhà kia là thư viện.
가: [이것]이 무엇입니까? / 나: [그것]은 지우개입니다.|A: Cái này là gì? / B: Cái đó là cục tẩy.
[그] 가방은 누구 것입니까?|Cái cặp đó là của ai?

# 2|N이/가 아닙니다|không phải là N
> Phủ định của 입니다.
= N có patchim + 이 아닙니다   ·   N không có patchim + 가 아닙니다
이것은 볼펜[이 아닙니다]. 연필입니다.|Cái này không phải bút bi. Là bút chì.
저는 선생님[이 아닙니다].|Tôi không phải là giáo viên.
그것은 제 가방[이 아닙니다].|Cái đó không phải cặp của tôi.
저 사람은 의사[가 아닙니다].|Người kia không phải bác sĩ.
여기는 도서관[이 아닙니다]. 식당입니다.|Đây không phải thư viện. Là nhà ăn.
가: 이것은 사전입니까? / 나: 아니요, 사전[이 아닙니다]. 공책입니다.|A: Đây là từ điển à? / B: Không, không phải từ điển. Là quyển vở.

# 2|N이/가 있습니다 / 없습니다|có / không có N
> Diễn tả sự tồn tại hoặc sở hữu.
= N + 이/가 있습니다 (có) · 이/가 없습니다 (không có)
교실에 컴퓨터[가 있습니다].|Trong lớp học có máy tính.
저는 우산[이 없습니다].|Tôi không có ô.
가방 안에 책[이 있습니다].|Trong cặp có sách.
학교에 기숙사[가 있습니까]?|Trường có ký túc xá không?
오늘은 수업[이 없습니다].|Hôm nay không có giờ học.
가: 지우개[가 있습니까]? / 나: 네, [있습니다].|A: Bạn có cục tẩy không? / B: Vâng, có.

# 2|N에 있습니다 + vị trí|ở đâu
> Nói vị trí của người/vật. Dùng với 위, 아래, 앞, 뒤, 옆, 안, 밖.
= N1은/는 N2 + (vị trí) + 에 있습니다
책은 책상 [위에 있습니다].|Sách ở trên bàn.
가방은 의자 [아래에 있습니다].|Cặp ở dưới ghế.
도서관은 식당 [옆에 있습니다].|Thư viện ở bên cạnh nhà ăn.
화장실은 어디[에 있습니까]?|Nhà vệ sinh ở đâu?
선생님은 교실 [안에 있습니다].|Thầy giáo ở trong lớp.
친구가 학교 [앞에 있습니다].|Bạn tôi ở trước cổng trường.
시계는 창문 [옆에 있습니다].|Đồng hồ ở cạnh cửa sổ.
우체국은 은행 [뒤에 있습니다].|Bưu điện ở sau ngân hàng.

# 3|-ㅂ니다/습니다, -ㅂ니까/습니까?|đuôi câu trang trọng (động từ, tính từ)
> Dùng trong tình huống trang trọng: phát biểu, tin tức, gặp lần đầu.
= gốc không patchim + ㅂ니다 · gốc có patchim + 습니다 · (hỏi: ㅂ니까?/습니까?)
! Gốc có ㄹ: bỏ ㄹ rồi + ㅂ니다 (살다 → 삽니다, 만들다 → 만듭니다).
저는 매일 운동[합니다].|Tôi tập thể dục mỗi ngày.
동생은 지금 [잡니다].|Em tôi bây giờ đang ngủ.
학생들이 책을 [읽습니다].|Các học sinh đọc sách.
저는 아침에 커피를 [마십니다].|Buổi sáng tôi uống cà phê.
무엇을 [먹습니까]?|Bạn ăn gì?
요즘 [바쁩니까]?|Dạo này bạn có bận không?
한국어가 [재미있습니다].|Tiếng Hàn thú vị.
저는 하노이에 [삽니다].|Tôi sống ở Hà Nội.

# 3|N을/를|trợ từ tân ngữ
> Gắn sau danh từ là đối tượng của hành động.
= N có patchim + 을 · N không có patchim + 를
저는 빵[을] 먹습니다.|Tôi ăn bánh mì.
친구가 텔레비전[을] 봅니다.|Bạn tôi xem tivi.
마이 씨는 음악[을] 듣습니다.|Mai nghe nhạc.
저는 한국어[를] 공부합니다.|Tôi học tiếng Hàn.
동생이 편지[를] 씁니다.|Em tôi viết thư.
무엇[을] 삽니까?|Bạn mua gì?
주말에 친구[를] 만납니다.|Cuối tuần tôi gặp bạn.

# 3|N에 가다 / 오다|đi / đến (nơi nào)
> 에 chỉ đích đến của sự di chuyển (가다, 오다, 다니다…).
저는 학교[에 갑니다].|Tôi đi đến trường.
주말에 시장[에 갑니까]?|Cuối tuần bạn có đi chợ không?
친구가 우리 집[에 옵니다].|Bạn tôi đến nhà tôi.
가: 어디[에 갑니까]? / 나: 은행[에 갑니다].|A: Bạn đi đâu đấy? / B: Tôi đi ngân hàng.
형은 회사[에 갑니다].|Anh trai tôi đi đến công ty.
내일 병원[에 갑니다].|Ngày mai tôi đi bệnh viện.

# 3|N에서|ở (nơi diễn ra hành động)
> Chỉ nơi hành động xảy ra. Khác với 에 있다 (chỉ vị trí tồn tại).
저는 도서관[에서] 공부합니다.|Tôi học ở thư viện.
식당[에서] 밥을 먹습니다.|Tôi ăn cơm ở nhà ăn.
공원[에서] 운동합니까?|Bạn tập thể dục ở công viên à?
백화점[에서] 가방을 삽니다.|Tôi mua cặp ở trung tâm thương mại.
누나는 우체국[에서] 일합니다.|Chị tôi làm việc ở bưu điện.
어디[에서] 친구를 만납니까?|Bạn gặp bạn bè ở đâu?

# 4|Số Hán Hàn + 년 / 월 / 일|năm / tháng / ngày
> Ngày tháng đọc bằng số Hán Hàn (일, 이, 삼…). Hỏi: 몇 월 며칠이에요? 무슨 요일이에요?
! 6월 = 유월, 10월 = 시월 (không đọc 육월, 십월).
오늘은 [12월 14일]입니다.|Hôm nay là ngày 14 tháng 12.
가: 오늘이 [몇 월 며칠]입니까? / 나: [3월 15일]입니다.|A: Hôm nay là ngày mấy tháng mấy? / B: Ngày 15 tháng 3.
제 생일은 [유월 이십 일]입니다.|Sinh nhật tôi là ngày 20 tháng 6.
시험은 [시월 오 일]입니다.|Kỳ thi vào ngày 5 tháng 10.
가: 오늘이 [무슨 요일]입니까? / 나: 금요일입니다.|A: Hôm nay là thứ mấy? / B: Thứ sáu.
지금은 [2026년]입니다.|Bây giờ là năm 2026.

# 4|N에 (thời gian)|vào (lúc, ngày, thứ…)
> Gắn sau danh từ chỉ thời gian.
! Không dùng 에 với 오늘, 내일, 어제, 지금, 매일.
저는 [토요일에] 친구를 만납니다.|Thứ bảy tôi gặp bạn.
[주말에] 무엇을 합니까?|Cuối tuần bạn làm gì?
[아침에] 커피를 마십니다.|Buổi sáng tôi uống cà phê.
[5월 5일에] 한국에 갑니다.|Ngày 5 tháng 5 tôi đi Hàn Quốc.
[저녁에] 텔레비전을 봅니다.|Buổi tối tôi xem tivi.
[오늘] 도서관에 갑니다.|Hôm nay tôi đi thư viện. (không có 에)

# 4|-아요/어요/해요|đuôi câu thân mật lịch sự
> Đuôi câu dùng nhiều nhất trong hội thoại hằng ngày, vừa lịch sự vừa thân mật.
= nguyên âm cuối ㅏ, ㅗ + 아요 · nguyên âm khác + 어요 · 하다 → 해요
저는 학교에 [가요].|Tôi đi học. (가 + 아요 → 가요)
밥을 [먹어요].|Tôi ăn cơm.
친구를 [만나요].|Tôi gặp bạn.
오늘 날씨가 [좋아요].|Hôm nay thời tiết đẹp.
주말에 뭐 [해요]?|Cuối tuần bạn làm gì?
책을 [읽어요].|Tôi đọc sách.
커피를 [마셔요].|Tôi uống cà phê. (마시 + 어요 → 마셔요)
영화를 [봐요].|Tôi xem phim. (보 + 아요 → 봐요)
월요일에 한국어를 [공부해요].|Thứ hai tôi học tiếng Hàn.

# 4|N이에요 / 예요|là N (thân mật lịch sự)
> Dạng 해요 của 입니다.
= N có patchim + 이에요 · N không có patchim + 예요
오늘은 화요일[이에요].|Hôm nay là thứ ba.
이 사람은 제 친구[예요].|Người này là bạn tôi.
생일이 언제[예요]?|Sinh nhật bạn là khi nào?
이것은 제 책[이에요].|Đây là sách của tôi.
여기가 우체국[이에요]?|Đây là bưu điện à?

# 5|Giờ: 시 (số thuần Hàn) + 분 (số Hán Hàn)|mấy giờ
> Giờ đọc bằng số thuần Hàn, phút đọc bằng số Hán Hàn. 반 = rưỡi.
! 하나 → 한 시, 둘 → 두 시, 셋 → 세 시, 넷 → 네 시, 스물 → 스무.
가: 지금 [몇 시]예요? / 나: [세 시 삼십 분]이에요.|A: Bây giờ là mấy giờ? / B: 3 giờ 30 phút.
저는 아침 [여섯 시]에 일어나요.|Tôi dậy lúc 6 giờ sáng.
수업은 [아홉 시]에 시작해요.|Giờ học bắt đầu lúc 9 giờ.
[열두 시]에 점심을 먹어요.|Tôi ăn trưa lúc 12 giờ.
오후 [두 시 반]에 친구를 만나요.|2 giờ rưỡi chiều tôi gặp bạn.
밤 [열한 시]에 자요.|Tôi ngủ lúc 11 giờ đêm.

# 5|N부터 N까지|từ … đến … (thời gian)
수업은 [9시부터 12시까지]예요.|Giờ học từ 9 giờ đến 12 giờ.
저는 [월요일부터 금요일까지] 일해요.|Tôi làm việc từ thứ hai đến thứ sáu.
도서관은 [아침 8시부터 밤 10시까지] 문을 열어요.|Thư viện mở cửa từ 8 giờ sáng đến 10 giờ tối.
[1시부터 2시까지] 점심시간이에요.|Từ 1 giờ đến 2 giờ là giờ ăn trưa.
방학은 [7월부터 8월까지]예요.|Kỳ nghỉ từ tháng 7 đến tháng 8.

# 5|-고|và, rồi (nối hành động/trạng thái)
> Nối hai hành động theo thứ tự, hoặc liệt kê hai sự việc.
= V/A + 고
아침에 세수하[고] 밥을 먹어요.|Buổi sáng tôi rửa mặt rồi ăn cơm.
저녁을 먹[고] 텔레비전을 봐요.|Tôi ăn tối rồi xem tivi.
샤워하[고] 자요.|Tôi tắm rồi đi ngủ.
수업이 끝나[고] 도서관에 가요.|Học xong tôi đến thư viện.
이 식당은 싸[고] 맛있어요.|Quán này rẻ và ngon.
형은 회사원이[고] 누나는 학생이에요.|Anh tôi là nhân viên công ty, còn chị tôi là sinh viên.

# 5|안 + V/A|không (phủ định)
> Đặt 안 trước động từ/tính từ. Với N하다 thì đặt 안 trước 하다.
= 안 + V/A  ·  N 안 하다 (공부 안 해요)
저는 아침을 [안 먹어요].|Tôi không ăn sáng.
오늘은 [안 바빠요].|Hôm nay tôi không bận.
주말에는 회사에 [안 가요].|Cuối tuần tôi không đến công ty.
커피를 [안 마셔요]?|Bạn không uống cà phê à?
저는 운동을 [안 해요].|Tôi không tập thể dục.
동생은 공부 [안 해요].|Em tôi không học bài.

# 6|-았어요/었어요/했어요|thì quá khứ
= nguyên âm ㅏ, ㅗ + 았어요 · nguyên âm khác + 었어요 · 하다 → 했어요
어제 영화를 [봤어요].|Hôm qua tôi đã xem phim.
지난 주말에 친구를 [만났어요].|Cuối tuần trước tôi đã gặp bạn.
아침에 빵을 [먹었어요].|Sáng nay tôi đã ăn bánh mì.
주말에 집에서 [쉬었어요].|Cuối tuần tôi nghỉ ở nhà.
토요일에 청소하고 빨래를 [했어요].|Thứ bảy tôi dọn dẹp và giặt đồ.
어제 날씨가 [좋았어요].|Hôm qua thời tiết đẹp.
가: 주말에 뭐 [했어요]? / 나: 산에 [갔어요].|A: Cuối tuần bạn làm gì? / B: Tôi đã đi núi.
제 친구는 가수[였어요].|Bạn tôi từng là ca sĩ.

# 6|-고 싶다|muốn
> Diễn tả mong muốn của người nói (hoặc hỏi người nghe).
! Ngôi thứ ba dùng -고 싶어하다: 동생은 게임을 하고 싶어해요.
저는 바다에 가[고 싶어요].|Tôi muốn đi biển.
주말에 영화를 보[고 싶어요].|Cuối tuần tôi muốn xem phim.
뭐 먹[고 싶어요]?|Bạn muốn ăn gì?
한국에서 여행하[고 싶어요].|Tôi muốn du lịch ở Hàn Quốc.
오늘은 집에서 쉬[고 싶어요].|Hôm nay tôi muốn nghỉ ở nhà.
동생은 게임을 하[고 싶어해요].|Em tôi muốn chơi game.

# 6|N하고 / N와/과|và, cùng với
> Nối hai danh từ hoặc chỉ người cùng làm. 하고 dùng trong văn nói, 와/과 trang trọng hơn.
= N không patchim + 와 · N có patchim + 과
주말에 친구[하고] 등산했어요.|Cuối tuần tôi đi leo núi với bạn.
빵[하고] 우유를 샀어요.|Tôi đã mua bánh mì và sữa.
누구[하고] 영화를 봤어요?|Bạn đã xem phim với ai?
친구[와] 같이 쇼핑했어요.|Tôi đi mua sắm cùng bạn.
책[과] 공책이 있어요.|Có sách và vở.

# 6|-(으)러 가다/오다|đi / đến để làm gì
= gốc không patchim (hoặc ㄹ) + 러 · gốc có patchim + 으러
도서관에 책을 읽[으러] 가요.|Tôi đến thư viện để đọc sách.
친구를 만나[러] 카페에 가요.|Tôi đến quán cà phê để gặp bạn.
백화점에 옷을 사[러] 가요.|Tôi đến trung tâm thương mại để mua quần áo.
수영하[러] 바다에 갔어요.|Tôi đã đi biển để bơi.
밥 먹[으러] 식당에 가요.|Tôi đến nhà hàng để ăn cơm.
한국어를 배우[러] 한국에 왔어요.|Tôi đến Hàn Quốc để học tiếng Hàn.

# 7|Số thuần Hàn + đơn vị đếm|cái, chai, cốc, quyển…
> Đếm đồ vật dùng số thuần Hàn + đơn vị: 개 (cái), 병 (chai), 잔 (cốc), 권 (quyển), 장 (tờ), 마리 (con), 명 (người).
사과 [세 개] 주세요.|Cho tôi 3 quả táo.
물 [두 병] 주세요.|Cho tôi 2 chai nước.
커피 [한 잔] 주세요.|Cho tôi một cốc cà phê.
책을 [다섯 권] 샀어요.|Tôi đã mua 5 quyển sách.
종이 [열 장] 있어요?|Có 10 tờ giấy không?
고양이가 [두 마리] 있어요.|Có 2 con mèo.
교실에 학생이 [스무 명] 있어요.|Trong lớp có 20 học sinh.

# 7|-(으)세요 / N 주세요|hãy… / cho tôi…
> Yêu cầu, đề nghị một cách lịch sự.
= gốc không patchim + 세요 · gốc có patchim + 으세요
이거 [주세요].|Cho tôi cái này.
사과 두 개 [주세요].|Cho tôi 2 quả táo.
여기 앉[으세요].|Mời ngồi đây.
천천히 말하[세요].|Hãy nói chậm thôi.
잠깐만 기다리[세요].|Xin chờ một chút.
이 책을 읽[으세요].|Hãy đọc quyển sách này.
안녕히 가[세요].|Tạm biệt (người ra về).

# 7|얼마예요? + 원|bao nhiêu tiền?
> Giá tiền đọc bằng số Hán Hàn: 백 (100), 천 (1.000), 만 (10.000).
가: 이 사과 [얼마예요]? / 나: 한 개에 [천 원]이에요.|A: Táo này bao nhiêu tiền? / B: 1.000 won một quả.
이 가방은 [삼만 원]이에요.|Cái cặp này 30.000 won.
모두 [만 오천 원]입니다.|Tất cả là 15.000 won.
우유 하나에 [이천오백 원]이에요.|Sữa 2.500 won một hộp.
가: 귤 한 개에 [얼마예요]? / 나: [오백 원]이에요.|A: Quýt bao nhiêu một quả? / B: 500 won.
너무 비싸요. 좀 깎아 주세요.|Đắt quá. Bớt cho tôi một chút.

# 7|N도|cũng
> Thay cho 이/가, 은/는, 을/를 khi muốn nói "cũng".
사과[도] 주세요.|Cho tôi cả táo nữa.
저[도] 학생이에요.|Tôi cũng là học sinh.
딸기를 샀어요. 바나나[도] 샀어요.|Tôi mua dâu. Tôi cũng mua chuối.
이 가게는 과자[도] 팔아요.|Cửa hàng này cũng bán bánh kẹo.
가: 커피를 마셔요? / 나: 네, 주스[도] 마셔요.|A: Bạn uống cà phê à? / B: Vâng, tôi cũng uống nước ép.

# 8|-(으)ㄹ까요?|… nhé? (rủ rê, hỏi ý kiến)
= gốc không patchim + ㄹ까요? · gốc có patchim + 을까요?
같이 점심 먹[을까요]?|Cùng ăn trưa nhé?
비빔밥을 먹[을까요]?|Mình ăn bibimbap nhé?
같이 영화를 [볼까요]?|Cùng xem phim nhé?
커피 마시러 [갈까요]?|Đi uống cà phê nhé?
어디에서 [만날까요]?|Mình gặp nhau ở đâu đây?
뭐 [주문할까요]?|Mình gọi món gì đây?

# 8|-(으)ㅂ시다|hãy cùng…
> Trả lời lời rủ, hoặc rủ người khác cùng làm (không dùng với người trên).
= gốc không patchim + ㅂ시다 · gốc có patchim + 읍시다
같이 [갑시다].|Cùng đi nào.
김밥을 먹[읍시다].|Ăn gimbap đi.
여기에서 [만납시다].|Gặp nhau ở đây nhé.
떡볶이를 [만듭시다].|Cùng làm tteokbokki nào. (만들다: bỏ ㄹ)
가: 냉면을 먹을까요? / 나: 네, 냉면을 먹[읍시다].|A: Ăn mì lạnh nhé? / B: Ừ, ăn mì lạnh đi.

# 8|못 + V|không thể
> Không làm được vì thiếu khả năng hoặc do hoàn cảnh. 안 = không làm (do ý muốn).
= 못 + V · N하다 → N 못 하다
저는 매운 음식을 [못 먹어요].|Tôi không ăn được đồ cay.
술을 [못 마셔요].|Tôi không uống được rượu.
어제 숙제를 [못 했어요].|Hôm qua tôi không làm được bài tập.
저는 요리를 [못 해요].|Tôi không biết nấu ăn.
김치를 [못 먹어요]?|Bạn không ăn được kimchi à?

# 8|Bất quy tắc ㅂ|맵다 → 매워요
> Gốc kết thúc bằng ㅂ: ㅂ đổi thành 우 khi gặp nguyên âm.
! Ngoại lệ không biến đổi: 좁다 → 좁아요, 입다 → 입어요.
김치찌개가 [매워요].|Canh kimchi cay.
떡볶이가 많이 [매워요]?|Tteokbokki có cay lắm không?
이 냉면은 [싱거워요].|Món mì lạnh này nhạt.
오늘은 날씨가 [더워요].|Hôm nay trời nóng.
한국 음식은 [어렵지 않아요]. 아주 [쉬워요].|Món Hàn không khó đâu. Rất dễ.
이 과자가 [가벼워요].|Gói bánh này nhẹ.

# 9|-지만|nhưng
= V/A + 지만 · N이지만 / N(이)지만
우리 집은 작[지만] 깨끗해요.|Nhà tôi nhỏ nhưng sạch sẽ.
이 방은 넓[지만] 좀 시끄러워요.|Phòng này rộng nhưng hơi ồn.
아파트는 편하[지만] 비싸요.|Chung cư tiện nhưng đắt.
기숙사는 좁[지만] 학교에서 가까워요.|Ký túc xá chật nhưng gần trường.
한국어는 어렵[지만] 재미있어요.|Tiếng Hàn khó nhưng thú vị.

# 9|-(으)ㄴ + N|định ngữ của tính từ
> Tính từ đứng trước bổ nghĩa cho danh từ.
= gốc không patchim + ㄴ · gốc có patchim + 은
! 있다/없다 dùng 는: 맛있는 음식, 재미있는 책.
[큰] 집에서 살고 싶어요.|Tôi muốn sống trong một ngôi nhà to.
[깨끗한] 방이 좋아요.|Tôi thích phòng sạch sẽ.
[조용한] 아파트를 찾아요.|Tôi tìm một căn hộ yên tĩnh.
[작은] 냉장고가 있어요.|Có một cái tủ lạnh nhỏ.
[넓은] 거실이 있어요.|Có phòng khách rộng.
[편한] 소파를 샀어요.|Tôi đã mua một chiếc sofa êm.
[맛있는] 음식을 먹었어요.|Tôi đã ăn món ngon.

# 9|-네요|… quá! (cảm thán)
> Ngạc nhiên, cảm thán khi vừa thấy, vừa biết điều gì đó.
집이 정말 넓[네요]!|Nhà rộng thật đấy!
방이 깨끗하[네요].|Phòng sạch quá.
거실이 밝[네요].|Phòng khách sáng sủa quá.
소파가 편하[네요].|Sofa êm quá.
창문 밖 경치가 좋[네요].|Cảnh ngoài cửa sổ đẹp quá.

# 10|-(으)시-|kính ngữ (tôn trọng chủ ngữ)
> Dùng khi chủ ngữ là người lớn tuổi, cấp trên. Trợ từ 이/가 → 께서.
= gốc không patchim + 세요 · gốc có patchim + 으세요 · N(이)세요
할아버지께서 신문을 읽[으세요].|Ông đang đọc báo.
어머니는 선생님이[세요].|Mẹ tôi là giáo viên.
아버지는 회사에 가[세요].|Bố tôi đi làm.
할머니께서 텔레비전을 보[세요].|Bà đang xem tivi.
부모님은 베트남에 사[세요].|Bố mẹ tôi sống ở Việt Nam. (살다: bỏ ㄹ)
가: 아버지는 무슨 일을 하[세요]? / 나: 의사[세요].|A: Bố bạn làm nghề gì? / B: Bố tôi là bác sĩ.

# 10|Từ kính ngữ đặc biệt|드시다, 주무시다, 계시다…
> 먹다/마시다 → 드시다 · 자다 → 주무시다 · 있다 → 계시다 · 이름 → 성함 · 나이 → 연세 · 집 → 댁 · 에게 → 께
할아버지께서 진지를 [드세요].|Ông đang dùng bữa.
할머니께서 방에서 [주무세요].|Bà đang ngủ trong phòng.
아버지는 지금 집에 [계세요].|Bây giờ bố tôi đang ở nhà.
[성함]이 어떻게 되세요?|Quý danh của ông/bà là gì ạ?
할머니는 [연세]가 어떻게 되세요?|Bà bao nhiêu tuổi ạ?
어머니[께] 선물을 드렸어요.|Tôi đã tặng quà cho mẹ.

# 10|N의 · 제 / 우리|của
> 의 chỉ sở hữu. 저의 → 제, 나의 → 내. Người Hàn hay nói 우리 (chúng tôi) thay cho "của tôi" với gia đình, đất nước.
이것은 [제] 동생[의] 가방이에요.|Đây là cặp của em tôi.
[우리] 가족은 다섯 명이에요.|Gia đình tôi có 5 người.
선생님[의] 이름은 김민수예요.|Tên của thầy giáo là Kim Min-su.
[제] 형은 대학생이에요.|Anh trai tôi là sinh viên.
친구[의] 어머니는 간호사세요.|Mẹ của bạn tôi là y tá.

# 10|누구 / 누가|ai
> 누가 = 누구 + 가 (làm chủ ngữ).
가: 이 사람은 [누구]예요? / 나: 제 언니예요.|A: Người này là ai? / B: Là chị gái tôi.
집에서 [누가] 요리를 해요?|Ở nhà ai nấu ăn?
[누구]하고 살아요?|Bạn sống với ai?
이것은 [누구]의 책이에요?|Đây là sách của ai?
가: 가족이 [몇 명]이에요? / 나: 네 명이에요.|A: Gia đình bạn có mấy người? / B: Bốn người.

# 11|-아서/어서|vì … nên …
> Nêu lý do. Không dùng với câu mệnh lệnh (-세요) hay rủ rê (-ㅂ시다, -ㄹ까요).
! Không gắn thì quá khứ vào -아서/어서: 비가 와서 (không nói 왔어서).
비가 [와서] 집에 있었어요.|Vì trời mưa nên tôi ở nhà.
날씨가 [추워서] 코트를 입었어요.|Trời lạnh nên tôi mặc áo khoác.
날씨가 [더워서] 에어컨을 켰어요.|Trời nóng nên tôi bật điều hòa.
바람이 많이 [불어서] 추워요.|Gió thổi nhiều nên lạnh.
봄이 [좋아서] 공원에 자주 가요.|Vì thích mùa xuân nên tôi hay ra công viên.
눈이 많이 [와서] 학교에 못 갔어요.|Tuyết rơi nhiều nên tôi không đến trường được.

# 11|-겠-|sẽ, chắc là (dự báo, phỏng đoán, ý định)
내일은 비가 오[겠습니다].|Ngày mai trời sẽ mưa. (dự báo thời tiết)
오후에는 날씨가 맑[겠습니다].|Buổi chiều trời sẽ quang đãng.
밖이 정말 춥[겠어요].|Bên ngoài chắc lạnh lắm.
이 케이크가 맛있[겠어요].|Bánh này trông ngon quá.
제가 하[겠습니다].|Tôi sẽ làm.

# 11|-(으)ㄹ 거예요|sẽ (tương lai, dự đoán)
= gốc không patchim + ㄹ 거예요 · gốc có patchim + 을 거예요
내일은 [추울 거예요].|Ngày mai chắc sẽ lạnh.
주말에 바다에 [갈 거예요].|Cuối tuần tôi sẽ đi biển.
오후에 비가 [올 거예요].|Chiều nay chắc sẽ mưa.
겨울에 한국에 여행[할 거예요].|Mùa đông tôi sẽ đi du lịch Hàn Quốc.
가을에는 날씨가 [시원할 거예요].|Mùa thu trời sẽ mát.

# 11|-지요?|… nhỉ? / … đúng không?
> Hỏi để xác nhận điều người nói đã biết hoặc nghĩ là đúng.
오늘 날씨가 정말 좋[지요]?|Hôm nay trời đẹp thật nhỉ?
한국 여름은 덥[지요]?|Mùa hè Hàn Quốc nóng đúng không?
베트남은 비가 많이 오[지요]?|Ở Việt Nam mưa nhiều đúng không?
내일 수업이 있[지요]?|Ngày mai có giờ học đúng không?

# 12|-(으)ㄹ게요|tôi sẽ … (hứa, quyết định)
> Người nói hứa hoặc cho biết ý định của mình với người nghe. Chỉ dùng cho ngôi thứ nhất.
제가 다시 [전화할게요].|Tôi sẽ gọi lại.
내일 일찍 [올게요].|Ngày mai tôi sẽ đến sớm.
이따가 문자 [보낼게요].|Lát nữa tôi sẽ nhắn tin.
여기에서 [기다릴게요].|Tôi sẽ chờ ở đây.
제가 메시지를 [전할게요].|Tôi sẽ chuyển lời nhắn.

# 12|-아/어 주세요|làm ơn … giúp tôi
여보세요, 마이 씨 좀 [바꿔 주세요].|Alo, cho tôi gặp Mai.
전화번호를 [가르쳐 주세요].|Cho tôi biết số điện thoại.
천천히 [말해 주세요].|Làm ơn nói chậm thôi.
문자 [보내 주세요].|Hãy nhắn tin cho tôi.
나중에 다시 [전화해 주세요].|Làm ơn gọi lại sau.

# 12|-고 있다|đang …
= V + 고 있어요
지금 숙제를 하[고 있어요].|Bây giờ tôi đang làm bài tập.
동생은 자[고 있어요].|Em tôi đang ngủ.
친구하고 통화하[고 있어요].|Tôi đang nói chuyện điện thoại với bạn.
뭐 하[고 있어요]?|Bạn đang làm gì đấy?
밖에 비가 오[고 있어요].|Bên ngoài trời đang mưa.

# 13|-아/어 주다 · 드리다|làm cho (ai)
> Làm việc gì đó cho người khác. Với người trên dùng -아/어 드리다.
친구가 선물을 사 [줬어요].|Bạn tôi đã mua quà cho tôi.
어머니께 꽃을 사 [드렸어요].|Tôi đã mua hoa tặng mẹ.
친구가 생일 케이크를 만들어 [줬어요].|Bạn đã làm bánh sinh nhật cho tôi.
제가 사진을 찍어 [드릴게요].|Để tôi chụp ảnh cho anh/chị.
동생에게 책을 읽어 [줬어요].|Tôi đã đọc sách cho em nghe.

# 13|-는 / -(으)ㄴ + N|định ngữ của động từ
> -는: hiện tại · -(으)ㄴ: quá khứ.
제가 [좋아하는] 음식은 불고기예요.|Món tôi thích là bulgogi.
생일 파티에 [오는] 친구가 많아요.|Có nhiều bạn đến bữa tiệc sinh nhật.
어제 [받은] 선물이 마음에 들어요.|Tôi thích món quà nhận hôm qua.
이것은 제가 [만든] 케이크예요.|Đây là cái bánh tôi đã làm.
생일에 [먹은] 미역국이 맛있었어요.|Canh rong biển ăn hôm sinh nhật rất ngon.

# 13|N에게 / N한테 (서)|cho ai / từ ai
> 에게 (văn viết), 한테 (văn nói): cho ai. 에게서 / 한테서: từ ai.
친구[에게] 카드를 썼어요.|Tôi đã viết thiệp cho bạn.
동생[한테] 선물을 줬어요.|Tôi đã tặng quà cho em.
친구[한테서] 꽃을 받았어요.|Tôi đã nhận hoa từ bạn.
누구[에게] 전화했어요?|Bạn đã gọi điện cho ai?
가: 이 꽃은 누가 줬어요? / 나: 남자 친구[한테서] 받았어요.|A: Hoa này ai tặng thế? / B: Mình nhận từ bạn trai.

# 13|N 때|khi, lúc
생일 [때] 미역국을 먹어요.|Vào sinh nhật tôi ăn canh rong biển.
방학 [때] 여행했어요.|Kỳ nghỉ tôi đã đi du lịch.
설날 [때] 가족을 만나요.|Tết tôi gặp gia đình.
점심[때] 친구하고 밥을 먹어요.|Buổi trưa tôi ăn cơm với bạn.

# 14|-는 것 / -기|việc … (danh từ hóa)
> Biến động từ thành danh từ để nói về sở thích, việc làm.
제 취미는 사진을 찍[는 것]이에요.|Sở thích của tôi là chụp ảnh.
저는 노래하[는 것]을 좋아해요.|Tôi thích hát.
책을 읽[는 것]이 재미있어요.|Đọc sách thì thú vị.
제 취미는 등산하[기]예요.|Sở thích của tôi là leo núi.
한국어는 말하[기]가 어려워요.|Nói tiếng Hàn thì khó.

# 14|-(으)ㄹ 수 있다 / 없다|có thể / không thể
= gốc không patchim + ㄹ 수 있다 · gốc có patchim + 을 수 있다
저는 기타를 [칠 수 있어요].|Tôi biết chơi guitar.
수영[할 수 있어요]?|Bạn biết bơi không?
저는 김치를 [먹을 수 있어요].|Tôi ăn được kimchi.
한국 노래를 [부를 수 있어요].|Tôi hát được bài hát tiếng Hàn.
저는 피아노를 [칠 수 없어요].|Tôi không biết chơi piano.
가: 테니스를 [칠 수 있어요]? / 나: 아니요, [못 쳐요].|A: Bạn chơi tennis được không? / B: Không, tôi không chơi được.

# 14|-거나|hoặc
주말에 영화를 보[거나] 책을 읽어요.|Cuối tuần tôi xem phim hoặc đọc sách.
쉬는 날에 축구를 하[거나] 테니스를 쳐요.|Ngày nghỉ tôi đá bóng hoặc chơi tennis.
저녁에 음악을 듣[거나] 그림을 그려요.|Buổi tối tôi nghe nhạc hoặc vẽ tranh.
스트레스가 있으면 노래하[거나] 춤을 춰요.|Khi căng thẳng tôi hát hoặc nhảy.

# 14|자주 / 가끔 / 전혀|thường / thỉnh thoảng / hoàn toàn không
> Trạng từ chỉ tần suất: 항상 (luôn luôn) > 자주 (thường) > 가끔 (thỉnh thoảng) > 별로 안 (không mấy) > 전혀 안 (hoàn toàn không).
저는 [자주] 등산해요.|Tôi thường đi leo núi.
[가끔] 친구하고 배드민턴을 쳐요.|Thỉnh thoảng tôi chơi cầu lông với bạn.
[항상] 아침에 운동해요.|Tôi luôn tập thể dục vào buổi sáng.
야구는 [별로 안] 좋아해요.|Tôi không thích bóng chày lắm.
저는 텔레비전을 [전혀 안] 봐요.|Tôi hoàn toàn không xem tivi.

# 15|N(으)로|bằng (phương tiện) / về phía
= N không patchim (hoặc ㄹ) + 로 · N có patchim + 으로
학교에 버스[로] 가요.|Tôi đến trường bằng xe buýt.
지하철[로] 20분 걸려요.|Đi tàu điện ngầm mất 20 phút.
회사에 자전거[로] 와요.|Tôi đến công ty bằng xe đạp.
베트남에 비행기[로] 갔어요.|Tôi đã về Việt Nam bằng máy bay.
택시[로] 갈까요?|Mình đi taxi nhé?
오른쪽[으로] 가세요.|Hãy đi về phía bên phải.

# 15|N에서 N까지|từ … đến … (địa điểm)
집[에서] 학교[까지] 멀어요.|Từ nhà đến trường xa.
서울[에서] 부산[까지] 기차로 세 시간 걸려요.|Từ Seoul đến Busan đi tàu mất 3 tiếng.
여기[에서] 공항[까지] 어떻게 가요?|Từ đây đến sân bay đi thế nào?
하노이[에서] 호찌민[까지] 비행기로 두 시간 걸려요.|Từ Hà Nội đến TP.HCM đi máy bay mất 2 tiếng.
집[에서] 역[까지] 걸어서 가요.|Tôi đi bộ từ nhà đến ga.

# 15|(시간이) 걸리다|mất (thời gian)
가: 시간이 얼마나 [걸려요]? / 나: 30분쯤 [걸려요].|A: Mất bao lâu? / B: Khoảng 30 phút.
버스로 한 시간 [걸려요].|Đi xe buýt mất một tiếng.
걸어서 10분 [걸려요].|Đi bộ mất 10 phút.
회사까지 얼마나 [걸려요]?|Đến công ty mất bao lâu?

# 15|-아야/어야 하다|phải …
= nguyên âm ㅏ, ㅗ + 아야 해요 · khác + 어야 해요 · 하다 → 해야 해요
시청역에서 [갈아타야 해요].|Phải chuyển tàu ở ga Tòa thị chính.
다음 역에서 [내려야 해요].|Phải xuống ở ga tiếp theo.
내일은 일찍 [출발해야 해요].|Ngày mai phải xuất phát sớm.
버스를 타기 전에 표를 [사야 해요].|Phải mua vé trước khi lên xe buýt.
여기에서 3번 버스를 [타야 해요].|Phải bắt xe buýt số 3 ở đây.

# 15|-(으)면|nếu …
= gốc không patchim (hoặc ㄹ) + 면 · gốc có patchim + 으면
지하철을 타[면] 빨라요.|Nếu đi tàu điện ngầm thì nhanh.
길이 막히[면] 늦어요.|Nếu tắc đường thì sẽ bị muộn.
시간이 있[으면] 같이 가요.|Nếu có thời gian thì đi cùng nhau đi.
오른쪽으로 가[면] 은행이 있어요.|Nếu đi về bên phải thì có ngân hàng.
`;
const GRAMMAR=(()=>{const out=[];let c=null;
  for(const ln of GRAMMAR_RAW.split('\n')){const l=ln.trim();if(!l)continue;
    if(l[0]==='#'&&l[1]===' '){const [L,t,m]=l.slice(2).split('|');c={lesson:+L,t:t.trim(),m:(m||'').trim(),exp:[],form:[],note:[],ex:[]};out.push(c)}
    else if(!c)continue;
    else if(l[0]==='>')c.exp.push(l.slice(1).trim());
    else if(l[0]==='=')c.form.push(l.slice(1).trim());
    else if(l[0]==='!')c.note.push(l.slice(1).trim());
    else{const i=l.lastIndexOf('|');c.ex.push({ko:l.slice(0,i).trim(),vi:l.slice(i+1).trim()})}}
  return out})();
