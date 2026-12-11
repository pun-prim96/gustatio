// =====================================================================
// LANGUAGES (i18n = "internationalization")
// Every piece of text that can change language has a key, for example
// "nav.home". In index.html the element is marked data-i18n="nav.home".
// To fix a translation, find its key below and edit the text.
// =====================================================================

const translations = {
  en: {
    'nav.home': 'Home', 'nav.restaurants': 'Restaurants', 'nav.search': 'Area search', 'nav.star': 'Star Trail', 'nav.why': 'Why Gustatio', 'nav.contact': 'Contact',
    'settings.title': 'Settings', 'settings.lang': 'Language', 'settings.close': 'Done',
    'hero.title': 'Taste Bangkok like a local.',
    'hero.sub': "Gustatio hand-picks restaurants that welcome travelers, with English menus and fair prices.",
    'hero.btn': 'Find a restaurant near me',
    'rest.title': 'Featured restaurants', 'rest.sub': 'Six places travelers keep coming back to.',
    'filter.all': 'All', 'filter.star': '⭐ Star Trail only', 'badge.star': '⭐ Star Trail',
    'r1.meta': 'Street food · Phra Nakhon (Old Town)', 'r1.desc': 'Hand-pulled noodles in a rich chili broth, steps from the night market.',
    'r2.meta': 'Seafood · Charoen Krung Riverside', 'r2.desc': 'Grilled prawns and catch of the day, served on a deck with sunset views.',
    'r3.meta': 'Curry house · Pratunam', 'r3.desc': 'Slow-cooked curries with a spice scale from 1 to 5, so first-timers can play safe.',
    'r4.meta': 'Desserts · Tha Tien, near Wat Pho', 'r4.desc': 'Mango sticky rice and iced tea, perfect after a morning of sightseeing.',
    'r5.meta': 'Grill & BBQ · Siam', 'r5.desc': 'Charcoal-grilled chicken and sticky rice, great for sharing with a group.',
    'r6.meta': 'Vegetarian · Ari', 'r6.desc': 'Fresh, colorful plant-based dishes with clear allergy labels on every item.',
    'search.title': 'Area search', 'search.sub': 'Find real restaurants near you, or near any place you plan to visit.',
    'search.placeholder': 'Type a place, e.g. Times Square, New York', 'search.btn': 'Search', 'search.gps': '📍 Use my location',
    'search.credit': 'Restaurant data from OpenStreetMap contributors.',
    'search.locating': 'Finding your location…', 'search.searching': 'Looking for restaurants nearby…',
    'search.found': '{n} restaurants found within 1.5 km.', 'search.none': 'No restaurants found within 1.5 km. Try another place.',
    'search.notfound': "We couldn't find that place. Try a different name.", 'search.noGps': "Your browser can't share its location.",
    'search.gpsError': 'Location access was blocked. Allow it in your browser, or type a place instead.',
    'search.error': 'Something went wrong. Please try again in a moment.',
    'search.directions': 'Directions', 'search.unnamed': 'Unnamed restaurant', 'search.here': 'You are here',
    'star.title': '⭐ Star Trail', 'star.sub': "Follow in the footsteps of food stars: here's where they ate and what they said.",
    'star.visited': 'Visited', 'star.note': 'The stars above are fictional characters created for this student project.',
    's1.role': 'Food vlogger · 2.1M followers', 's1.date': 'March 2026', 's1.quote': '"The chili broth made me cry happy tears. Go before 7pm or the line wraps around the block!"',
    's2.role': 'TV chef · Coastal Kitchens', 's2.date': 'June 2026', 's2.quote': '"The freshest prawns I\'ve had all year, and that sunset is free."',
    'why.title': 'Why Gustatio?',
    'why.f1.title': 'Local picks', 'why.f1.desc': 'Every restaurant is recommended by people who live here, not by ads.',
    'why.f2.title': 'Tourist-friendly', 'why.f2.desc': 'English menus, clear prices and staff who are happy to help.',
    'why.f3.title': 'Near attractions', 'why.f3.desc': 'Each spot is close to a landmark, so good food fits into your plans.',
    'footer.tagline': 'Eat well, travel better.', 'footer.contact': 'Contact us', 'footer.copy': '© 2026 Gustatio. A student project.'
  },

  th: {
    'nav.home': 'หน้าแรก', 'nav.restaurants': 'ร้านอาหาร', 'nav.search': 'ค้นหาตามพื้นที่', 'nav.star': 'เส้นทางคนดัง', 'nav.why': 'ทำไมต้อง Gustatio', 'nav.contact': 'ติดต่อ',
    'settings.title': 'การตั้งค่า', 'settings.lang': 'ภาษา', 'settings.close': 'เสร็จสิ้น',
    'hero.title': 'ลิ้มรสกรุงเทพฯ แบบคนท้องถิ่น',
    'hero.sub': 'Gustatio คัดสรรร้านอาหารที่ต้อนรับนักท่องเที่ยว มีเมนูภาษาอังกฤษและราคายุติธรรม',
    'hero.btn': 'ค้นหาร้านอาหารใกล้ฉัน',
    'rest.title': 'ร้านอาหารแนะนำ', 'rest.sub': 'หกร้านที่นักเดินทางกลับมาซ้ำแล้วซ้ำอีก',
    'filter.all': 'ทั้งหมด', 'filter.star': '⭐ เฉพาะร้านที่คนดังไป', 'badge.star': '⭐ คนดังมาแล้ว',
    'r1.meta': 'สตรีทฟู้ด · พระนคร (เมืองเก่า)', 'r1.desc': 'บะหมี่ดึงมือในน้ำซุปพริกเข้มข้น อยู่ห่างจากตลาดกลางคืนเพียงไม่กี่ก้าว',
    'r2.meta': 'อาหารทะเล · ริมน้ำเจริญกรุง', 'r2.desc': 'กุ้งย่างและปลาสดประจำวัน เสิร์ฟบนระเบียงชมพระอาทิตย์ตก',
    'r3.meta': 'ร้านแกง · ประตูน้ำ', 'r3.desc': 'แกงเคี่ยวช้า เลือกระดับความเผ็ดได้ 1 ถึง 5 มือใหม่ก็กินได้สบายใจ',
    'r4.meta': 'ของหวาน · ท่าเตียน ใกล้วัดโพธิ์', 'r4.desc': 'ข้าวเหนียวมะม่วงและชาเย็น เหมาะหลังเที่ยวชมเมืองช่วงเช้า',
    'r5.meta': 'ปิ้งย่าง · สยาม', 'r5.desc': 'ไก่ย่างเตาถ่านกับข้าวเหนียว เหมาะสำหรับแบ่งกันกินเป็นกลุ่ม',
    'r6.meta': 'มังสวิรัติ · อารีย์', 'r6.desc': 'อาหารจากพืชสดใหม่ สีสันสวยงาม มีป้ายบอกสารก่อภูมิแพ้ทุกจาน',
    'search.title': 'ค้นหาตามพื้นที่', 'search.sub': 'ค้นหาร้านอาหารจริงใกล้คุณ หรือใกล้สถานที่ที่คุณวางแผนจะไป',
    'search.placeholder': 'พิมพ์ชื่อสถานที่ เช่น พระบรมมหาราชวัง', 'search.btn': 'ค้นหา', 'search.gps': '📍 ใช้ตำแหน่งของฉัน',
    'search.credit': 'ข้อมูลร้านอาหารจากผู้ร่วมพัฒนา OpenStreetMap',
    'search.locating': 'กำลังหาตำแหน่งของคุณ…', 'search.searching': 'กำลังค้นหาร้านอาหารใกล้เคียง…',
    'search.found': 'พบร้านอาหาร {n} ร้านในระยะ 1.5 กม.', 'search.none': 'ไม่พบร้านอาหารในระยะ 1.5 กม. ลองสถานที่อื่น',
    'search.notfound': 'ไม่พบสถานที่นี้ ลองใช้ชื่ออื่น', 'search.noGps': 'เบราว์เซอร์ของคุณไม่สามารถแชร์ตำแหน่งได้',
    'search.gpsError': 'การเข้าถึงตำแหน่งถูกปิดกั้น โปรดอนุญาตในเบราว์เซอร์ หรือพิมพ์ชื่อสถานที่แทน',
    'search.error': 'เกิดข้อผิดพลาด โปรดลองใหม่อีกครั้ง',
    'search.directions': 'เส้นทาง', 'search.unnamed': 'ร้านอาหารไม่มีชื่อ', 'search.here': 'คุณอยู่ที่นี่',
    'star.title': '⭐ เส้นทางคนดัง', 'star.sub': 'ตามรอยคนดังสายกิน ดูว่าพวกเขาไปกินที่ไหนและพูดถึงร้านว่าอย่างไร',
    'star.visited': 'เคยไป', 'star.note': 'คนดังข้างต้นเป็นตัวละครสมมติที่สร้างขึ้นสำหรับโปรเจกต์นักเรียนนี้',
    's1.role': 'วล็อกเกอร์สายอาหาร · ผู้ติดตาม 2.1 ล้านคน', 's1.date': 'มีนาคม 2026', 's1.quote': '"น้ำซุปพริกอร่อยจนน้ำตาไหล ไปก่อนหนึ่งทุ่มนะ ไม่งั้นคิวยาวรอบตึก!"',
    's2.role': 'เชฟรายการทีวี · Coastal Kitchens', 's2.date': 'มิถุนายน 2026', 's2.quote': '"กุ้งสดที่สุดที่กินมาทั้งปี แถมวิวพระอาทิตย์ตกฟรีอีกต่างหาก"',
    'why.title': 'ทำไมต้อง Gustatio?',
    'why.f1.title': 'คนท้องถิ่นแนะนำ', 'why.f1.desc': 'ทุกร้านได้รับการแนะนำจากคนที่อยู่ที่นี่ ไม่ใช่จากโฆษณา',
    'why.f2.title': 'เป็นมิตรกับนักท่องเที่ยว', 'why.f2.desc': 'มีเมนูภาษาอังกฤษ ราคาชัดเจน และพนักงานยินดีช่วยเหลือ',
    'why.f3.title': 'ใกล้สถานที่ท่องเที่ยว', 'why.f3.desc': 'ทุกร้านอยู่ใกล้แลนด์มาร์ก ให้อาหารอร่อยเข้ากับแผนเที่ยวของคุณ',
    'footer.tagline': 'กินดี เที่ยวดี', 'footer.contact': 'ติดต่อเรา', 'footer.copy': '© 2026 Gustatio โปรเจกต์ของนักเรียน'
  },

  zh: {
    'nav.home': '首页', 'nav.restaurants': '餐厅', 'nav.search': '区域搜索', 'nav.star': '明星足迹', 'nav.why': '为什么选择 Gustatio', 'nav.contact': '联系我们',
    'settings.title': '设置', 'settings.lang': '语言', 'settings.close': '完成',
    'hero.title': '像当地人一样品味曼谷。',
    'hero.sub': 'Gustatio 精选欢迎游客的餐厅：提供英文菜单，价格公道。',
    'hero.btn': '查找附近的餐厅',
    'rest.title': '精选餐厅', 'rest.sub': '六家让旅行者一再回访的餐厅。',
    'filter.all': '全部', 'filter.star': '⭐ 只看明星足迹', 'badge.star': '⭐ 明星足迹',
    'r1.meta': '街头小吃 · 拍那空（老城区）', 'r1.desc': '浓郁辣椒汤底的手拉面，离夜市只有几步之遥。',
    'r2.meta': '海鲜 · 石龙军路河畔', 'r2.desc': '烤大虾和当日鲜鱼，在可以欣赏日落的露台上享用。',
    'r3.meta': '咖喱馆 · 水门', 'r3.desc': '慢炖咖喱，辣度分 1 到 5 级，初次尝试也能放心选择。',
    'r4.meta': '甜品 · 塔田，近卧佛寺', 'r4.desc': '芒果糯米饭配冰茶，上午观光后的完美选择。',
    'r5.meta': '烧烤 · 暹罗', 'r5.desc': '炭烤鸡配糯米饭，适合多人分享。',
    'r6.meta': '素食 · 阿黎', 'r6.desc': '新鲜多彩的植物料理，每道菜都清楚标注过敏原。',
    'search.title': '区域搜索', 'search.sub': '查找你附近或你计划前往的地方附近的真实餐厅。',
    'search.placeholder': '输入地点，例如：东京塔', 'search.btn': '搜索', 'search.gps': '📍 使用我的位置',
    'search.credit': '餐厅数据来自 OpenStreetMap 贡献者。',
    'search.locating': '正在获取你的位置…', 'search.searching': '正在搜索附近的餐厅…',
    'search.found': '在 1.5 公里内找到 {n} 家餐厅。', 'search.none': '1.5 公里内没有找到餐厅，请尝试其他地点。',
    'search.notfound': '找不到这个地点，请换个名称试试。', 'search.noGps': '你的浏览器无法共享位置。',
    'search.gpsError': '位置权限被阻止。请在浏览器中允许，或直接输入地点。',
    'search.error': '出了点问题，请稍后再试。',
    'search.directions': '路线', 'search.unnamed': '未命名餐厅', 'search.here': '你在这里',
    'star.title': '⭐ 明星足迹', 'star.sub': '追随美食明星的脚步：看看他们在哪里吃饭、说了什么。',
    'star.visited': '到访', 'star.note': '以上明星均为本学生项目虚构的角色。',
    's1.role': '美食视频博主 · 210 万粉丝', 's1.date': '2026 年 3 月', 's1.quote': '"辣椒汤底好吃到让我感动落泪。晚上 7 点前去，不然队伍会排到街角！"',
    's2.role': '电视厨师 · Coastal Kitchens', 's2.date': '2026 年 6 月', 's2.quote': '"今年吃过最新鲜的大虾，而且日落美景免费。"',
    'why.title': '为什么选择 Gustatio？',
    'why.f1.title': '本地精选', 'why.f1.desc': '每家餐厅都由当地人推荐，而不是广告。',
    'why.f2.title': '游客友好', 'why.f2.desc': '有英文菜单、价格清晰，员工乐于帮忙。',
    'why.f3.title': '靠近景点', 'why.f3.desc': '每家店都靠近地标，美食轻松融入你的行程。',
    'footer.tagline': '吃得好，玩得更好。', 'footer.contact': '联系我们', 'footer.copy': '© 2026 Gustatio。学生项目。'
  },

  ja: {
    'nav.home': 'ホーム', 'nav.restaurants': 'レストラン', 'nav.search': 'エリア検索', 'nav.star': 'スタートレイル', 'nav.why': 'Gustatioの魅力', 'nav.contact': 'お問い合わせ',
    'settings.title': '設定', 'settings.lang': '言語', 'settings.close': '完了',
    'hero.title': '地元の人のようにバンコクを味わおう。',
    'hero.sub': 'Gustatioは旅行者を歓迎するレストランを厳選。英語メニューがあり、価格も手頃です。',
    'hero.btn': '近くのレストランを探す',
    'rest.title': 'おすすめレストラン', 'rest.sub': '旅行者が何度も訪れる6つのお店。',
    'filter.all': 'すべて', 'filter.star': '⭐ スタートレイルのみ', 'badge.star': '⭐ スタートレイル',
    'r1.meta': '屋台料理 · プラナコーン（旧市街）', 'r1.desc': '濃厚な唐辛子スープの手延べ麺。ナイトマーケットからすぐ。',
    'r2.meta': 'シーフード · チャルンクルン川沿い', 'r2.desc': '焼きエビと本日の鮮魚を、夕日が見えるデッキで。',
    'r3.meta': 'カレー店 · プラトゥーナム', 'r3.desc': 'じっくり煮込んだカレー。辛さは1〜5段階で初めてでも安心。',
    'r4.meta': 'デザート · ターティアン（ワットポー近く）', 'r4.desc': 'マンゴーもち米とアイスティー。午前の観光の後にぴったり。',
    'r5.meta': 'グリル＆BBQ · サイアム', 'r5.desc': '炭火焼きチキンともち米。グループでシェアするのに最適。',
    'r6.meta': 'ベジタリアン · アーリー', 'r6.desc': '新鮮でカラフルなプラントベース料理。全品にアレルギー表示あり。',
    'search.title': 'エリア検索', 'search.sub': '現在地や訪れる予定の場所の近くにある実際のレストランを探せます。',
    'search.placeholder': '場所を入力（例：東京タワー）', 'search.btn': '検索', 'search.gps': '📍 現在地を使う',
    'search.credit': 'レストランのデータはOpenStreetMapの協力者によるものです。',
    'search.locating': '現在地を取得しています…', 'search.searching': '近くのレストランを探しています…',
    'search.found': '1.5km以内に{n}件のレストランが見つかりました。', 'search.none': '1.5km以内にレストランが見つかりません。別の場所をお試しください。',
    'search.notfound': 'その場所が見つかりませんでした。別の名前でお試しください。', 'search.noGps': 'お使いのブラウザは位置情報を共有できません。',
    'search.gpsError': '位置情報へのアクセスがブロックされました。ブラウザで許可するか、場所を入力してください。',
    'search.error': 'エラーが発生しました。しばらくしてからもう一度お試しください。',
    'search.directions': 'ルート', 'search.unnamed': '名称不明のレストラン', 'search.here': '現在地',
    'star.title': '⭐ スタートレイル', 'star.sub': 'グルメスターの足跡をたどろう：どこで食べて、何と言ったのか。',
    'star.visited': '訪問先', 'star.note': '上記のスターは、この学生プロジェクトのために作られた架空の人物です。',
    's1.role': 'グルメVlogger · フォロワー210万人', 's1.date': '2026年3月', 's1.quote': '「唐辛子スープがおいしすぎて泣けました。19時前に行かないと行列が角まで続きます！」',
    's2.role': 'テレビシェフ · Coastal Kitchens', 's2.date': '2026年6月', 's2.quote': '「今年食べた中で一番新鮮なエビ。しかも夕日は無料です。」',
    'why.title': 'Gustatioの魅力',
    'why.f1.title': '地元のおすすめ', 'why.f1.desc': 'すべてのお店は広告ではなく、地元の人のおすすめです。',
    'why.f2.title': '旅行者にやさしい', 'why.f2.desc': '英語メニュー、わかりやすい価格、親切なスタッフ。',
    'why.f3.title': '観光地の近く', 'why.f3.desc': 'どのお店もランドマークの近くなので、旅の予定に組み込みやすい。',
    'footer.tagline': 'よく食べて、もっと良い旅を。', 'footer.contact': 'お問い合わせ', 'footer.copy': '© 2026 Gustatio。学生プロジェクト。'
  },

  ko: {
    'nav.home': '홈', 'nav.restaurants': '레스토랑', 'nav.search': '지역 검색', 'nav.star': '스타 트레일', 'nav.why': '왜 Gustatio인가', 'nav.contact': '문의',
    'settings.title': '설정', 'settings.lang': '언어', 'settings.close': '완료',
    'hero.title': '현지인처럼 방콕을 맛보세요.',
    'hero.sub': 'Gustatio는 여행자를 환영하는 레스토랑을 엄선합니다. 영어 메뉴가 있고 가격도 합리적입니다.',
    'hero.btn': '내 주변 레스토랑 찾기',
    'rest.title': '추천 레스토랑', 'rest.sub': '여행자들이 계속 다시 찾는 여섯 곳.',
    'filter.all': '전체', 'filter.star': '⭐ 스타 트레일만', 'badge.star': '⭐ 스타 트레일',
    'r1.meta': '길거리 음식 · 프라나콘(구시가지)', 'r1.desc': '진한 고추 육수에 담긴 수타면. 야시장에서 몇 걸음 거리.',
    'r2.meta': '해산물 · 짜런끄룽 강변', 'r2.desc': '구운 새우와 오늘의 생선을 노을이 보이는 데크에서.',
    'r3.meta': '카레 전문점 · 프라뚜남', 'r3.desc': '천천히 끓인 카레. 맵기는 1~5단계라 처음이어도 안심.',
    'r4.meta': '디저트 · 타띠안(왓포 근처)', 'r4.desc': '망고 찹쌀밥과 아이스티. 오전 관광 후에 딱 좋아요.',
    'r5.meta': '그릴 & 바비큐 · 시암', 'r5.desc': '숯불 치킨과 찹쌀밥. 여럿이 나눠 먹기 좋아요.',
    'r6.meta': '채식 · 아리', 'r6.desc': '신선하고 다채로운 식물성 요리. 모든 메뉴에 알레르기 표시.',
    'search.title': '지역 검색', 'search.sub': '내 주변이나 방문할 장소 근처의 실제 레스토랑을 찾아보세요.',
    'search.placeholder': '장소 입력 (예: 경복궁)', 'search.btn': '검색', 'search.gps': '📍 내 위치 사용',
    'search.credit': '레스토랑 데이터 출처: OpenStreetMap 기여자.',
    'search.locating': '위치를 찾는 중…', 'search.searching': '주변 레스토랑을 찾는 중…',
    'search.found': '1.5km 이내에서 레스토랑 {n}곳을 찾았습니다.', 'search.none': '1.5km 이내에 레스토랑이 없습니다. 다른 장소를 입력해 보세요.',
    'search.notfound': '해당 장소를 찾을 수 없습니다. 다른 이름으로 시도해 보세요.', 'search.noGps': '브라우저가 위치를 공유할 수 없습니다.',
    'search.gpsError': '위치 접근이 차단되었습니다. 브라우저에서 허용하거나 장소를 직접 입력하세요.',
    'search.error': '문제가 발생했습니다. 잠시 후 다시 시도해 주세요.',
    'search.directions': '길찾기', 'search.unnamed': '이름 없는 레스토랑', 'search.here': '현재 위치',
    'star.title': '⭐ 스타 트레일', 'star.sub': '음식 스타들의 발자취를 따라가 보세요: 어디서 먹고 뭐라고 했는지.',
    'star.visited': '방문', 'star.note': '위의 스타들은 이 학생 프로젝트를 위해 만든 가상의 인물입니다.',
    's1.role': '푸드 브이로거 · 팔로워 210만 명', 's1.date': '2026년 3월', 's1.quote': '"고추 육수가 너무 맛있어서 감동의 눈물이 났어요. 저녁 7시 전에 가세요, 아니면 줄이 블록을 한 바퀴 돌아요!"',
    's2.role': 'TV 셰프 · Coastal Kitchens', 's2.date': '2026년 6월', 's2.quote': '"올해 먹어 본 새우 중 가장 신선했어요. 게다가 노을은 공짜예요."',
    'why.title': '왜 Gustatio인가?',
    'why.f1.title': '현지인 추천', 'why.f1.desc': '모든 레스토랑은 광고가 아닌 이곳에 사는 사람들이 추천합니다.',
    'why.f2.title': '여행자 친화적', 'why.f2.desc': '영어 메뉴, 명확한 가격, 친절한 직원.',
    'why.f3.title': '명소 근처', 'why.f3.desc': '모든 곳이 랜드마크 가까이에 있어 여행 일정에 쉽게 넣을 수 있어요.',
    'footer.tagline': '잘 먹고, 더 잘 여행하세요.', 'footer.contact': '문의하기', 'footer.copy': '© 2026 Gustatio. 학생 프로젝트.'
  }
};

// The language in use right now. It is saved in the browser, so it is remembered next visit.
let currentLang = localStorage.getItem('gustatio-lang') || 'en';

// t('key') gives the text for a key in the current language (English if missing).
function t(key, values = {}) {
  let text = translations[currentLang][key] || translations.en[key] || key;
  for (const name in values) text = text.replace(`{${name}}`, values[name]);
  return text;
}

// Swap every marked piece of text on the page to the chosen language.
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem('gustatio-lang', lang);
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach(el => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => { el.placeholder = t(el.dataset.i18nPlaceholder); });
  document.querySelectorAll('[data-i18n-aria]').forEach(el => { el.setAttribute('aria-label', t(el.dataset.i18nAria)); });
  // Let other parts of the page (like the search results) know the language changed
  document.dispatchEvent(new Event('languagechange'));
}

// Other files (one per page) can add their own text with addTranslations({ en: {...}, th: {...} }).
function addTranslations(extra) {
  for (const lang in extra) translations[lang] = Object.assign(translations[lang] || {}, extra[lang]);
}

// Translate the page once every script file has loaded.
document.addEventListener('DOMContentLoaded', () => setLanguage(currentLang));

// Text for the restaurant pop-up on the home page
addTranslations({
  en: { 'detail.view': 'Menu, hours & map', 'detail.menu': 'Menu', 'detail.hours': 'Opening hours', 'detail.open': '● Open now', 'detail.closed': '● Closed now',
        'detail.closedDay': 'Closed', 'detail.route': '🧭 Route & directions', 'detail.stars': '⭐ Star visits', 'detail.close': 'Close',
        'detail.sample': 'Sample restaurant (fictional), made for this student project.', 'star.cta': 'Search the Star Trail →' },
  th: { 'detail.view': 'เมนู เวลาเปิด และแผนที่', 'detail.menu': 'เมนู', 'detail.hours': 'เวลาเปิด-ปิด', 'detail.open': '● เปิดอยู่', 'detail.closed': '● ปิดอยู่',
        'detail.closedDay': 'ปิด', 'detail.route': '🧭 เส้นทางและการนำทาง', 'detail.stars': '⭐ คนดังที่มาเยือน', 'detail.close': 'ปิด',
        'detail.sample': 'ร้านตัวอย่าง (สมมติ) สร้างขึ้นสำหรับโปรเจกต์นักเรียนนี้', 'star.cta': 'ค้นหาเส้นทางคนดัง →' },
  zh: { 'detail.view': '菜单、营业时间和地图', 'detail.menu': '菜单', 'detail.hours': '营业时间', 'detail.open': '● 营业中', 'detail.closed': '● 已打烊',
        'detail.closedDay': '休息', 'detail.route': '🧭 路线与导航', 'detail.stars': '⭐ 明星到访', 'detail.close': '关闭',
        'detail.sample': '示例餐厅（虚构），为本学生项目而设。', 'star.cta': '搜索明星足迹 →' },
  ja: { 'detail.view': 'メニュー・営業時間・地図', 'detail.menu': 'メニュー', 'detail.hours': '営業時間', 'detail.open': '● 営業中', 'detail.closed': '● 営業時間外',
        'detail.closedDay': '定休日', 'detail.route': '🧭 ルート案内', 'detail.stars': '⭐ スターの訪問', 'detail.close': '閉じる',
        'detail.sample': 'サンプルのレストラン（架空）。この学生プロジェクト用です。', 'star.cta': 'スタートレイルを検索 →' },
  ko: { 'detail.view': '메뉴, 영업시간, 지도', 'detail.menu': '메뉴', 'detail.hours': '영업시간', 'detail.open': '● 영업 중', 'detail.closed': '● 영업 종료',
        'detail.closedDay': '휴무', 'detail.route': '🧭 경로 및 길찾기', 'detail.stars': '⭐ 스타 방문', 'detail.close': '닫기',
        'detail.sample': '샘플 레스토랑(가상)으로, 이 학생 프로젝트를 위해 만들었습니다.', 'star.cta': '스타 트레일 검색 →' }
});

// Text for the restaurant cards: price, open status and tourist facts
addTranslations({
  en: { 'card.perDish': '{range} per dish', 'card.openUntil': 'Open now · until {time}', 'card.opensAt': 'Closed · opens {time}',
        'card.opensTomorrow': 'Closed · opens tomorrow {time}', 'card.opensDay': 'Closed · opens {day} {time}',
        'fact.english': 'English menu', 'fact.nightMarket': 'Near the night market', 'fact.sunset': 'Sunset river views', 'fact.spice': 'Spice level 1–5',
        'fact.breakfast': 'Breakfast from 7:30', 'fact.groups': 'Good for groups', 'fact.allergy': 'Allergy labels',
        'detail.today': 'Today', 'detail.allHours': 'All opening hours' },
  th: { 'card.perDish': '{range} ต่อจาน', 'card.openUntil': 'เปิดอยู่ · ถึง {time}', 'card.opensAt': 'ปิดอยู่ · เปิด {time}',
        'card.opensTomorrow': 'ปิดอยู่ · เปิดพรุ่งนี้ {time}', 'card.opensDay': 'ปิดอยู่ · เปิด{day} {time}',
        'fact.english': 'เมนูภาษาอังกฤษ', 'fact.nightMarket': 'ใกล้ตลาดกลางคืน', 'fact.sunset': 'วิวพระอาทิตย์ตกริมน้ำ', 'fact.spice': 'เลือกความเผ็ด 1–5',
        'fact.breakfast': 'มื้อเช้าตั้งแต่ 7:30', 'fact.groups': 'เหมาะกับไปเป็นกลุ่ม', 'fact.allergy': 'มีป้ายสารก่อภูมิแพ้',
        'detail.today': 'วันนี้', 'detail.allHours': 'เวลาเปิดทั้งสัปดาห์' },
  zh: { 'card.perDish': '每道 {range}', 'card.openUntil': '营业中 · 至 {time}', 'card.opensAt': '已打烊 · {time} 开门',
        'card.opensTomorrow': '已打烊 · 明天 {time} 开门', 'card.opensDay': '已打烊 · {day} {time} 开门',
        'fact.english': '英文菜单', 'fact.nightMarket': '靠近夜市', 'fact.sunset': '河畔日落景色', 'fact.spice': '辣度 1–5 级',
        'fact.breakfast': '7:30 起供应早餐', 'fact.groups': '适合聚餐', 'fact.allergy': '标注过敏原',
        'detail.today': '今天', 'detail.allHours': '全部营业时间' },
  ja: { 'card.perDish': '1品 {range}', 'card.openUntil': '営業中 · {time}まで', 'card.opensAt': '営業時間外 · {time}開店',
        'card.opensTomorrow': '営業時間外 · 明日{time}開店', 'card.opensDay': '営業時間外 · {day}{time}開店',
        'fact.english': '英語メニュー', 'fact.nightMarket': 'ナイトマーケット近く', 'fact.sunset': '川沿いの夕日', 'fact.spice': '辛さ1〜5段階',
        'fact.breakfast': '7:30から朝食', 'fact.groups': 'グループ向け', 'fact.allergy': 'アレルギー表示',
        'detail.today': '今日', 'detail.allHours': 'すべての営業時間' },
  ko: { 'card.perDish': '메뉴당 {range}', 'card.openUntil': '영업 중 · {time}까지', 'card.opensAt': '영업 종료 · {time} 오픈',
        'card.opensTomorrow': '영업 종료 · 내일 {time} 오픈', 'card.opensDay': '영업 종료 · {day} {time} 오픈',
        'fact.english': '영어 메뉴', 'fact.nightMarket': '야시장 근처', 'fact.sunset': '강변 노을 전망', 'fact.spice': '맵기 1~5단계',
        'fact.breakfast': '7:30부터 아침 식사', 'fact.groups': '단체 방문 추천', 'fact.allergy': '알레르기 표시',
        'detail.today': '오늘', 'detail.allHours': '전체 영업시간' }
});
