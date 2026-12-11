// =====================================================================
// TRANSLATIONS FOR THE AREA SEARCH PAGE
// Each line is:  'key': [English, Thai, Chinese, Japanese, Korean]
// At the bottom, a small loop turns these lines into addTranslations().
// =====================================================================
const searchText = {
  // Search box + status
  's.placeholder': ['Search a place, e.g. Eiffel Tower', 'ค้นหาสถานที่ เช่น หอไอเฟล', '搜索地点，例如埃菲尔铁塔', '場所を検索（例：エッフェル塔）', '장소 검색 (예: 에펠탑)'],
  's.btn': ['Search', 'ค้นหา', '搜索', '検索', '검색'],
  's.gps': ['📍 Use my location', '📍 ใช้ตำแหน่งของฉัน', '📍 使用我的位置', '📍 現在地を使う', '📍 내 위치 사용'],
  's.area': ['Search this area', 'ค้นหาในพื้นที่นี้', '搜索此区域', 'このエリアを検索', '이 지역 검색'],
  's.searching': ['Searching…', 'กำลังค้นหา…', '正在搜索…', '検索中…', '검색 중…'],
  's.locating': ['Finding your location…', 'กำลังหาตำแหน่งของคุณ…', '正在获取您的位置…', '現在地を取得中…', '내 위치를 찾는 중…'],
  's.found': ['{n} restaurants found near {place}', 'พบ {n} ร้านใกล้ {place}', '在 {place} 附近找到 {n} 家餐厅', '{place} の近くで {n} 件見つかりました', '{place} 근처에서 {n}개 찾음'],
  's.none': ['No restaurants found here. Try another place.', 'ไม่พบร้านอาหารที่นี่ ลองที่อื่น', '这里没有找到餐厅，试试别的地方。', 'ここでは見つかりませんでした。別の場所をお試しください。', '여기서는 찾지 못했어요. 다른 곳을 시도해 보세요.'],
  's.error': ['Sorry, the search service is busy. Please try again.', 'ขออภัย บริการค้นหาไม่ว่าง กรุณาลองใหม่', '抱歉，搜索服务繁忙，请重试。', '検索サービスが混雑しています。もう一度お試しください。', '검색 서비스가 바쁩니다. 다시 시도해 주세요.'],
  's.notfound': ['Place not found. Try a different name.', 'ไม่พบสถานที่ ลองชื่ออื่น', '未找到该地点，请换个名称。', '場所が見つかりません。別の名前をお試しください。', '장소를 찾을 수 없어요. 다른 이름을 입력해 보세요.'],
  's.noGps': ['Your browser cannot share its location.', 'เบราว์เซอร์ของคุณแชร์ตำแหน่งไม่ได้', '您的浏览器无法共享位置。', 'このブラウザでは位置情報を使えません。', '이 브라우저는 위치 공유를 지원하지 않아요.'],
  's.gpsError': ['Could not get your location. Allow location access, or type a place.', 'ไม่สามารถหาตำแหน่งได้ โปรดอนุญาตการเข้าถึงตำแหน่ง หรือพิมพ์ชื่อสถานที่', '无法获取位置。请允许定位，或输入地点。', '位置情報を取得できません。許可するか、場所を入力してください。', '위치를 가져올 수 없어요. 위치 접근을 허용하거나 장소를 입력하세요.'],
  's.hint': ['Search for a place, or tap "Use my location". The ⭐ Gustatio picks are already on the map.', 'ค้นหาสถานที่ หรือกด "ใช้ตำแหน่งของฉัน" ร้านแนะนำ ⭐ Gustatio อยู่บนแผนที่แล้ว', '搜索地点，或点击“使用我的位置”。⭐ Gustatio 精选已显示在地图上。', '場所を検索するか「現在地を使う」を押してください。⭐ Gustatio のおすすめは地図に表示済みです。', '장소를 검색하거나 "내 위치 사용"을 누르세요. ⭐ Gustatio 추천이 이미 지도에 있어요.'],
  's.here': ['Search point', 'จุดที่ค้นหา', '搜索位置', '検索地点', '검색 지점'],
  's.you': ['You are here', 'คุณอยู่ที่นี่', '您在这里', '現在地', '현재 위치'],
  's.yourLocation': ['your location', 'ตำแหน่งของคุณ', '你的位置', '現在地', '내 위치'],
  's.mapCenter': ['the map area', 'พื้นที่บนแผนที่', '地图区域', '地図のエリア', '지도 영역'],
  's.unnamed': ['Unnamed restaurant', 'ร้านไม่มีชื่อ', '未命名餐厅', '名称なしのレストラン', '이름 없는 식당'],
  's.selected': ['Selected place', 'สถานที่ที่เลือก', '所选地点', '選んだ場所', '선택한 장소'],
  's.didyou': ['Did you mean…?', 'คุณหมายถึง…?', '您是指…？', 'もしかして…？', '혹시 이것인가요?'],
  's.pick': ['⭐ Gustatio pick', '⭐ ร้านแนะนำ Gustatio', '⭐ Gustatio 精选', '⭐ Gustatio おすすめ', '⭐ Gustatio 추천'],
  's.sample': ['Sample restaurant (fictional)', 'ร้านตัวอย่าง (สมมติ)', '示例餐厅（虚构）', 'サンプルのレストラン（架空）', '샘플 식당 (가상)'],
  's.googleFail': ['Google Maps could not load, so we are showing OpenStreetMap instead.', 'โหลด Google Maps ไม่ได้ จึงแสดง OpenStreetMap แทน', '无法加载 Google 地图，已改用 OpenStreetMap。', 'Google マップを読み込めないため、OpenStreetMap を表示します。', 'Google 지도를 불러오지 못해 OpenStreetMap을 표시합니다.'],
  // Details panel
  'd.back': ['← Back to results', '← กลับไปที่ผลลัพธ์', '← 返回结果', '← 結果に戻る', '← 결과로 돌아가기'],
  'd.close': ['Close details', 'ปิดรายละเอียด', '关闭详情', '詳細を閉じる', '상세 닫기'],
  'd.openNow': ['Open now', 'เปิดอยู่', '营业中', '営業中', '영업 중'],
  'd.closed': ['Closed', 'ปิดอยู่', '已打烊', '営業時間外', '영업 종료'],
  'd.closedDay': ['Closed', 'ปิด', '休息', '定休日', '휴무'],
  'd.menu': ['Menu', 'เมนู', '菜单', 'メニュー', '메뉴'],
  'd.hours': ['Opening hours', 'เวลาเปิด-ปิด', '营业时间', '営業時間', '영업시간'],
  'd.address': ['Address', 'ที่อยู่', '地址', '住所', '주소'],
  'd.cuisine': ['Cuisine', 'ประเภทอาหาร', '菜系', '料理', '요리'],
  'd.phone': ['Phone', 'โทรศัพท์', '电话', '電話', '전화'],
  'd.website': ['Website', 'เว็บไซต์', '网站', 'ウェブサイト', '웹사이트'],
  'd.wheelchair': ['Wheelchair access', 'ทางเข้ารถเข็น', '无障碍通道', '車いす対応', '휠체어 접근'],
  'd.vegetarian': ['Vegetarian', 'มังสวิรัติ', '素食', 'ベジタリアン', '채식'],
  'd.takeaway': ['Takeaway', 'สั่งกลับบ้าน', '外带', 'テイクアウト', '포장'],
  'd.delivery': ['Delivery', 'เดลิเวอรี', '外卖配送', 'デリバリー', '배달'],
  'd.dineIn': ['Dine-in', 'ทานที่ร้าน', '堂食', '店内飲食', '매장 식사'],
  'd.reservable': ['Reservations', 'จองโต๊ะ', '可预订', '予約', '예약'],
  'd.rating': ['Rating', 'คะแนน', '评分', '評価', '평점'],
  'd.price': ['Price level', 'ระดับราคา', '价格水平', '価格帯', '가격대'],
  'd.reviews': ['Reviews', 'รีวิว', '评价', 'クチコミ', '리뷰'],
  'd.photoBy': ['Photo: {name}', 'ภาพ: {name}', '照片：{name}', '写真：{name}', '사진: {name}'],
  'd.loading': ['Loading details…', 'กำลังโหลดรายละเอียด…', '正在加载详情…', '詳細を読み込み中…', '상세 정보 불러오는 중…'],
  'd.noInfo': ['No extra details available for this place.', 'ไม่มีรายละเอียดเพิ่มเติมของที่นี่', '暂无更多详情。', '詳細情報はありません。', '추가 정보가 없습니다.'],
  'd.gmaps': ['View menu & photos on Google Maps', 'ดูเมนูและรูปภาพบน Google Maps', '在 Google 地图查看菜单和照片', 'Google マップでメニューと写真を見る', 'Google 지도에서 메뉴와 사진 보기'],
  'v.yes': ['Yes', 'มี', '是', 'あり', '있음'],
  'v.no': ['No', 'ไม่มี', '否', 'なし', '없음'],
  'v.limited': ['Limited', 'จำกัด', '部分', '一部', '일부'],
  'v.only': ['Only', 'เท่านั้น', '仅限', '専用', '전용'],
  // Route
  'r.title': ['Route', 'เส้นทาง', '路线', 'ルート', '경로'],
  'r.walk': ['🚶 Walk', '🚶 เดิน', '🚶 步行', '🚶 徒歩', '🚶 도보'],
  'r.drive': ['🚗 Drive', '🚗 ขับรถ', '🚗 驾车', '🚗 車', '🚗 자동차'],
  'r.bike': ['🚲 Bike', '🚲 จักรยาน', '🚲 骑行', '🚲 自転車', '🚲 자전거'],
  'r.pick': ['Choose how you travel to see the route.', 'เลือกวิธีเดินทางเพื่อดูเส้นทาง', '选择出行方式查看路线。', '移動手段を選ぶとルートが表示されます。', '이동 수단을 선택하면 경로가 표시됩니다.'],
  'r.calc': ['Calculating route…', 'กำลังคำนวณเส้นทาง…', '正在计算路线…', 'ルートを計算中…', '경로 계산 중…'],
  'r.err': ['Could not calculate a route. Try another travel mode.', 'คำนวณเส้นทางไม่ได้ ลองวิธีเดินทางอื่น', '无法计算路线，请换种出行方式。', 'ルートを計算できません。別の移動手段をお試しください。', '경로를 계산할 수 없어요. 다른 이동 수단을 시도해 보세요.'],
  'r.fromGps': ['From your location', 'จากตำแหน่งของคุณ', '从您的位置出发', '現在地から', '내 위치에서'],
  'r.fromSearch': ['From the searched point (your location is not available)', 'จากจุดที่ค้นหา (ไม่สามารถใช้ตำแหน่งของคุณ)', '从搜索位置出发（无法获取您的位置）', '検索地点から（現在地を取得できません）', '검색 지점에서 (내 위치를 사용할 수 없음)'],
  'r.start': ['Start navigation in Google Maps', 'เริ่มนำทางใน Google Maps', '在 Google 地图中开始导航', 'Google マップでナビを開始', 'Google 지도에서 길 안내 시작'],
  'u.min': ['{n} min', '{n} นาที', '{n} 分钟', '{n} 分', '{n}분'],
  'u.hour': ['{h} h {m} min', '{h} ชม. {m} นาที', '{h} 小时 {m} 分钟', '{h} 時間 {m} 分', '{h}시간 {m}분'],
  // Turn-by-turn steps
  'st.depart': ['Head out', 'เริ่มออกเดินทาง', '出发', '出発', '출발'],
  'st.arrive': ['Arrive at your destination', 'ถึงจุดหมายปลายทาง', '到达目的地', '目的地に到着', '목적지 도착'],
  'st.turn': ['Turn {dir}', 'เลี้ยว{dir}', '{dir}转弯', '{dir}に曲がる', '{dir} 방향으로 회전'],
  'st.continue': ['Continue straight', 'ตรงไปต่อ', '继续直行', '直進', '직진'],
  'st.roundabout': ['Take the roundabout', 'เข้าวงเวียน', '进入环岛', 'ロータリーに入る', '회전교차로 진입'],
  'st.fork': ['Keep {dir} at the fork', 'ชิด{dir}ที่ทางแยก', '在岔路口靠{dir}', '分岐で{dir}を進む', '갈림길에서 {dir} 유지'],
  'st.merge': ['Merge {dir}', 'เข้าช่อง{dir}', '向{dir}并入', '{dir}に合流', '{dir}으로 합류'],
  'st.ramp': ['Take the ramp', 'ขึ้นทางลาด', '驶入匝道', 'ランプに入る', '램프 진입'],
  'st.end': ['At the end of the road, turn {dir}', 'สุดถนน เลี้ยว{dir}', '道路尽头{dir}转弯', '道の終わりで{dir}に曲がる', '길 끝에서 {dir} 회전'],
  'dir.left': ['left', 'ซ้าย', '左', '左', '왼쪽'],
  'dir.right': ['right', 'ขวา', '右', '右', '오른쪽'],
  'dir.slight left': ['slightly left', 'เฉียงซ้าย', '稍向左', '少し左', '약간 왼쪽'],
  'dir.slight right': ['slightly right', 'เฉียงขวา', '稍向右', '少し右', '약간 오른쪽'],
  'dir.sharp left': ['sharp left', 'หักซ้าย', '向左急转', '大きく左', '급격히 왼쪽'],
  'dir.sharp right': ['sharp right', 'หักขวา', '向右急转', '大きく右', '급격히 오른쪽'],
  'dir.straight': ['straight', 'ตรง', '直行', 'まっすぐ', '직진'],
  'dir.uturn': ['around (U-turn)', 'กลับรถ', '掉头', 'Uターン', '유턴']
};

// Turn the lines above into the format addTranslations() wants
const searchLangs = ['en', 'th', 'zh', 'ja', 'ko'];
const searchPack = { en: {}, th: {}, zh: {}, ja: {}, ko: {} };
for (const key in searchText) {
  searchLangs.forEach((lang, i) => { searchPack[lang][key] = searchText[key][i]; });
}
addTranslations(searchPack);
