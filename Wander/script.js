(function () {
    'use strict';

    // ============ DATA ============
    const DESTINATIONS = [
        { key: 'japan',      country: '日本 · 京都',        title: '千本鸟居',       tagline: '走过千本朱红鸟居，穿越回平安时代。' },
        { key: 'iceland',    country: '冰岛 · 雷克雅未克',   title: '极光之夜',       tagline: '零下 20 度的星空下，绿色潮水从地平线涌来。' },
        { key: 'italy',      country: '意大利 · 佛罗伦萨',   title: '文艺复兴的黄昏', tagline: '从米开朗基罗广场望去，整座城市变成琥珀色。' },
        { key: 'china',      country: '中国 · 北京',        title: '红墙白雪',       tagline: '一场雪之后，北京变回北平。' },
        { key: 'france',     country: '法国 · 巴黎',        title: '塞纳河畔',       tagline: '傍晚的埃菲尔铁塔，每一小时闪一次光。' },
        { key: 'usa',        country: '美国 · 纽约',        title: '自由岛的日落',   tagline: '曼哈顿的天际线，从黄昏到深夜。' },
        { key: 'egypt',      country: '埃及 · 吉萨',        title: '金字塔的午后',   tagline: '五千年的石头，在撒哈拉的夕阳下泛着金光。' },
        { key: 'peru',       country: '秘鲁 · 马丘比丘',    title: '云端失落之城',   tagline: '印加古道尽头，安第斯山脉在云海中浮出。' },
        { key: 'morocco',    country: '摩洛哥 · 舍夫沙万',  title: '蓝色的山城',     tagline: '狭窄的街道里，每一扇门都是不同的蓝。' },
        { key: 'india',      country: '印度 · 阿格拉',      title: '大理石的清晨',   tagline: '泰姬陵在晨雾中亮起，像一颗凝固的泪珠。' },
        { key: 'germany',    country: '德国 · 富森',        title: '新天鹅堡',       tagline: '迪士尼城堡的原型，藏在阿尔卑斯山深处。' },
        { key: 'switzerland',country: '瑞士 · 少女峰',      title: '雪山与蓝湖',     tagline: '从峰顶俯瞰，布里恩茨湖像一块碎裂的蓝宝石。' },
        { key: 'greece',     country: '希腊 · 圣托里尼',    title: '爱琴海的白与蓝', tagline: '悬崖上的蓝顶教堂，是全世界最浪漫的日落之一。' }
    ];

    // posts for each tab (keyed by tab)
    const POSTS = {
        world: [
            { place: '日本 · 京都',       title: '清晨的伏见稻荷，一个人也没有', content: '5:30 从祇园打车过去，15 分钟到达。阳光刚从鸟居缝隙间穿过，完全没有人——这是我见过最接近"异世界"的画面。建议住南禅寺附近，步行可达。', author: '小春', likes: 312, date: '3 天前' },
            { place: '冰岛 · 黄金圈',      title: '自驾 7 天路线 & 防坑指南',   content: '租车选 Dacia Duster（4WD，便宜）。路线：雷克雅未克→黄金圈→南部瀑布群→维克黑沙滩→Jökulsárlón 冰河湖→回程。11月-2月极光概率最高，一定要下载 Vedur 天气 App。', author: 'ArcticFan', likes: 894, date: '1 周前' },
            { place: '摩洛哥 · 舍夫沙万',  title: '蓝色小镇真实体验（非网红版）', content: '拍照真的美，但老城区里有小孩会主动围过来要"拍照费"（5-10迪拉姆）。建议日落前 2 小时到达，西班牙清真寺观景台是最佳机位。本地薄荷茶是免费的。', author: 'Momo', likes: 445, date: '2 周前' },
            { place: '意大利 · 佛罗伦萨',  title: '乌菲兹美术馆正确打开方式',    content: '提前 3 天在官网预约（比当天便宜 10 欧）。建议周二或周四下午 4 点后人最少。从顶层露台看圣母百花穹顶的光影，是我整趟行程最惊艳的画面。', author: '艺术生', likes: 287, date: '4 天前' },
            { place: '秘鲁 · 马丘比丘',    title: '想徒步印加古道？看这一篇',    content: '需要提前 6 个月申请许可。4 天的 Salkantay 路线比经典印加古道更壮美，也更容易约到。海拔适应药 Diamox 一定要备。', author: 'Andes', likes: 356, date: '1 月前' },
            { place: '瑞士 · 少女峰',      title: '3 天玩遍因特拉肯 & 少女峰',   content: 'Day1 图恩湖 + 布里恩茨湖游船。Day2 少女峰齿轮小火车登顶 + 冰宫。Day3 格林德瓦 First 悬崖步道。瑞士通票 3 天约 220 瑞郎，最划算。', author: '雪峰', likes: 512, date: '6 天前' },
            { place: '希腊 · 圣托里尼',    title: '圣托里尼不只有伊亚',          content: '伊亚小镇是游客最多的，但真正好看的是 Fira 到 Oia 的悬崖步道（约 10 公里，3 小时）。建议住 Imerovigli，安静、便宜，海景一样棒。', author: '爱琴海', likes: 623, date: '2 天前' },
            { place: '想去南极',           title: '有去过的朋友可以分享一下吗',    content: '预算多少合适？什么季节最推荐？需要准备什么特殊装备？有没有性价比高的船公司推荐？求真实分享，跪谢各位大佬！', author: '企鹅爱好者', likes: 87, date: '今天', isQuestion: true }
        ],
        domestic: [
            { place: '上海 · 外滩源',      title: '不是外滩！这里才是上海最静', content: '圆明园路、乍浦路桥、南苏州河路一带。傍晚 6 点亮灯时三件套倒影最出片。咖啡推荐 % Arabica 和 Manner，两家都在步行范围内。', author: '沪A', likes: 456, date: '昨天' },
            { place: '北京 · 故宫东角楼',  title: '故宫附近 5 个小众机位',      content: '1) 角楼东北角清晨水面倒影；2) 景山公园万春亭俯瞰；3) 南池子大街红墙；4) 智化寺梨花；5) 杨梅竹斜街。避开旅游团，才看得到真正的北京。', author: '胡同儿', likes: 687, date: '3 天前' },
            { place: '成都 · 人民公园',    title: '100 元体验成都式慢生活',      content: '上午鹤鸣茶社喝盖碗茶（25 元含无限续），旁边钟水饺吃套餐（35 元）。下午逛宽窄巷子周边的小通巷、泡桐树街。晚上玉林路串串香（40 元）。', author: '麻辣辣', likes: 932, date: '1 周前' },
            { place: '杭州 · 九溪十八涧',  title: '西湖人太多？来这里徒步',     content: '九溪烟树→龙井村→十里琅珰。全程约 3 小时，满眼茶山和溪水。春天 4 月茶农采茶时最美，可顺路在龙井村买半斤明前（约 300 元）。', author: '清茶', likes: 523, date: '5 天前' },
            { place: '西安 · 回民街周边',  title: '回民街真的别在主街上吃',      content: '本地人建议：从洒金桥入口进去，北院儿里的店铺味道更地道。推荐老金家泡馍（自己掰才香）和马继光肉夹馍。biangbiang面一定要现扯。', author: '长安', likes: 712, date: '2 周前' },
            { place: '丽江 · 雨崩村',      title: '徒步雨崩完整攻略（7 天）',    content: '西当村入口（建议骑马上去约 200 元，省体力），住上雨崩村客栈（约 200 元/晚）。必走：冰湖（难度中上，12 公里往返）+ 神瀑（轻松，8 公里）+ 尼农大峡谷出（震撼）。', author: '云上', likes: 634, date: '8 天前' },
            { place: '想去长白山',         title: '1 月去会不会太冷？求装备建议', content: '第一次去零下 20 度的地方，需要准备什么保暖神器？万达度假区和北坡哪个更适合 3 天行程？有没有便宜机票渠道？求有经验的朋友分享！', author: '冰雪小白', likes: 124, date: '今天', isQuestion: true }
        ],
        nature: [
            { place: '张家界 · 袁家界',    title: '悬浮山最佳机位 & 时间',       content: '天下第一桥观景台，早上 8 点前可避开旅游团。雾天最有仙境感——但要提前看天气预报。建议住景区内丁香榕村的客栈，方便第二天一早去天子山。', author: '山客', likes: 589, date: '4 天前' },
            { place: '美国 · 羚羊峡谷',    title: '下羚羊峡谷还是上？完全指南',  content: '下羚羊峡谷光线更好（正午 12 点最佳）、价格更便宜（约 40 美元），但需要爬梯子进出。上峡谷更适合带小孩。旺季（5-9 月）需要提前 1-2 个月预约，当天根本没票。', author: 'LightHunter', likes: 812, date: '1 周前' },
            { place: '加拿大 · 班夫',      title: '露易丝湖 3 日超详细路线',     content: 'Day1 明尼万卡湖 → 双杰克湖（日落倒影最佳）。Day2 露易丝湖（日出 + 湖面划船）→ 梦莲湖（中午）。Day3 冰原大道自驾往返 + 冰川徒步。', author: 'Rockies', likes: 923, date: '2 周前' },
            { place: '新西兰 · 米尔福德',  title: '雨天去才是正确打开方式',      content: '下雨天才看得到上百条临时瀑布从山体倾泻。建议早上 8 点第一班游轮，人最少。从皇后镇单程开车 4 小时，也可以选更省时的 TSS 蒸汽船组合。', author: 'Fiord', likes: 434, date: '3 天前' },
            { place: '冰岛 · 瓦特纳冰川',   title: '冰川徒步真实体验（含装备）',   content: '必须跟导游，在 guide to iceland 提前报名。普通徒步（5 小时）约 150 美元，含冰爪、冰镐、头盔、专业外套。冬天去还能顺路进蓝冰洞（11 月-次年 3 月开放）。', author: 'Iceman', likes: 667, date: '1 月前' },
            { place: '日本 · 北海道',      title: '层云峡 + 网走流冰 5 天',       content: '冬天北海道最独特的体验不是雪，而是鄂霍次克海的流冰。从网走港搭乘破冰船 Aurora（约 3500 日元/1 小时）。沿途还能看到海豹和海鸟。', author: '北の旅人', likes: 445, date: '10 天前' },
            { place: '找无人海滩',         title: '求推荐游客最少的绝美海滩',     content: '不想去普吉巴厘那种到处是人的地方。预算不限，想要真正能放松、海水清澈、最好能浮潜的海岛。有人有推荐吗？', author: '孤岛爱好者', likes: 156, date: '今天', isQuestion: true }
        ],
        humanity: [
            { place: '古巴 · 哈瓦那',      title: '和老爷爷在马雷贡海堤看日落',   content: '老城区的房子虽然破败但色彩真的绝了。推荐沿着 Malecón 海堤从日落坐到天黑，当地人会主动来聊天，雪茄推荐直接去工厂店（比旅游区便宜一半）。', author: 'Habanero', likes: 378, date: '5 天前' },
            { place: '中国 · 大理',        title: '大理变了，但也没变',          content: '古城洋人街很商业化，但出了古城往北走，才是真正的大理。推荐：银桥乡周城扎染体验、喜洲古镇清晨、双廊古镇日落、海舌公园。', author: '苍山', likes: 523, date: '3 天前' },
            { place: '葡萄牙 · 里斯本',    title: '28 号电车的慢生活',           content: '圣若热城堡的日落是必看的，时间充裕的话在阿尔法玛老城区迷路 2 小时，然后找一家有 Fado 现场音乐的餐厅吃晚餐。物价比西欧低很多。', author: 'Tiles', likes: 467, date: '1 周前' },
            { place: '西藏 · 拉萨',        title: '八廓街里的真实生活',          content: '大昭寺周边的八廓街转经道，一定要早上 7 点去，当地人会带着甜茶和糌粑。推荐住邦达仓大院这种改造的传统藏式民宿，有回家的感觉。高反药记得提前一周吃。', author: '雪域', likes: 789, date: '6 天前' },
            { place: '泰国 · 清迈',        title: '周日夜市之外的清迈',          content: '避开游客区：宁曼路的咖啡（Roast8ry 必去）、瓦洛洛老市场（买果干最便宜）、清迈大学附近的 JJ 夜市（本地人才去）、古城东门的早市吃米粉。', author: 'Monkey', likes: 612, date: '2 天前' },
            { place: '想去伊朗',           title: '现在去伊朗安全吗？求经验',     content: '对波斯文化和伊斯法罕的古建筑非常感兴趣，但看到新闻偶尔会担心。有没有近两年去过的朋友能分享一下真实情况？女性的着装要求是怎样的？有什么不能带？', author: '好奇', likes: 234, date: '今天', isQuestion: true }
        ],
        tech: [
            { place: '日本 · 东京台场',    title: 'teamLab Planets 一个人逛',    content: '需要提前在官网预约（现场几乎没票），4-6 点人最少。"被追逐的未来"和"无穷无尽的水晶宇宙"两个展区最值得。建议穿短裤（因为有水景展区）。', author: 'Pixel', likes: 456, date: '4 天前' },
            { place: '深圳 · 华强北',      title: '华强北的另一种打开方式',       content: '不是买电子产品，而是感受中国硬件制造文化。推荐：华强北博物馆（免费，值得 1 小时） + 赛格大厦观光层（65 层看整个深圳） + 中电迪富大厦顶层空中花园。', author: 'Maker', likes: 345, date: '1 周前' },
            { place: '阿联酋 · 迪拜',      title: '哈利法塔 124 层还是 148 层？', content: '148 层（At the Top Sky）比 124 层多一段电梯和独立观景台，票价约 2 倍（100 美元左右）。如果预算有限，傍晚 6 点的 124 层同样能同时看到日落和夜景。', author: 'HighUp', likes: 589, date: '2 周前' },
            { place: '美国 · 硅谷',        title: '非商务人士的硅谷一日游',       content: 'Computer History Museum（17.5 美元，逛 3 小时最超值）、Google 总部 Googleplex（拍彩色 Android 标志）、苹果公园访客中心 Apple Park Visitor Center（免费，有 AR 模型展示）。', author: 'Nerd', likes: 412, date: '3 天前' },
            { place: '新加坡 · 滨海湾',    title: '滨海湾花园正确时间',          content: '超级树的灯光秀每晚 8 点和 9 点各一场，15 分钟免费。建议提前 15 分钟在树下找位置躺下看。云雾林 + 花穹套票约 28 新币，值回票价。', author: 'Gardens', likes: 534, date: '5 天前' }
        ],
        culture: [
            { place: '意大利 · 罗马',      title: '3 天用 Roma Pass 精华路线',    content: 'Roma Pass 48 小时 52 欧，含 2 个景点+交通。推荐路线：Day1 斗兽场→古罗马广场→帕拉丁山。Day2 梵蒂冈博物馆→圣彼得大教堂→圣天使堡。Day3 特莱维喷泉→万神殿→博尔盖塞美术馆。', author: 'Roma', likes: 823, date: '1 周前' },
            { place: '中国 · 敦煌',        title: '莫高窟一定要买 A 类票',        content: 'A 类票 238 元，含 8 个实体洞窟 + 数字中心 2 部电影，比 B 类票多 4 个核心洞窟。特窟（3 个共 150 元）要提前单独预约。鸣沙山月牙泉建议日落前 2 小时进入，看完日落再出。', author: '丝绸之路', likes: 734, date: '4 天前' },
            { place: '法国 · 巴黎',        title: '卢浮宫 3 小时精华路线',        content: '从金字塔入口地下一层进，直奔黎塞留翼（阿波罗画廊 + 胜利女神），然后德农翼一层蒙娜丽莎，最后回地下一层看维纳斯。周三和周五开放到 21:45，人最少。', author: 'Louvre', likes: 945, date: '2 周前' },
            { place: '土耳其 · 伊斯坦布尔', title: '博斯普鲁斯海峡的日落游船',    content: '官方轮渡 Şehir Hatları 比旅游船便宜太多（单程约 20 里拉）。选日落班次，从 Eminönü 码头出发往 Anadolu Kavağı 方向，可看到整座老城的剪影。', author: 'Istanbulite', likes: 612, date: '6 天前' },
            { place: '中国 · 西安',        title: '兵马俑的正确打开方式',         content: '一定要请博物馆官方讲解（100 元/1.5 小时），不然就是看泥人。1 号坑最震撼，建议先看。看完去丽山园看铜车马（同一门票含），人少很多，值得花 2 小时。', author: '老秦', likes: 523, date: '3 天前' },
            { place: '埃及 · 卢克索',      title: '想去埃及看金字塔和神庙',       content: '计划 2 个月内去开罗+卢克索+阿斯旺。想请教近两年去过的朋友：安全情况实际如何？必看的地方有哪些？10 天预算多少合适？女生一个人去需要注意什么？', author: '法老迷', likes: 198, date: '今天', isQuestion: true }
        ]
    };

    // ============ STATE ============
    const POST_KEY = 'wander_user_posts_v1';
    const USER_KEY = 'wander_user_v1';

    const state = {
        currentTab: 'world',
        currentRegion: 'all',
        userPosts: [],
        user: null
    };

    try {
        const saved = localStorage.getItem(POST_KEY);
        if (saved) state.userPosts = JSON.parse(saved);
        const userSaved = localStorage.getItem(USER_KEY);
        if (userSaved) state.user = JSON.parse(userSaved);
    } catch (e) {}

    // ============ DOM REFS ============
    const topnav = document.getElementById('topnav');
    const tabEyebrow = document.getElementById('tabEyebrow');
    const tabTitle = document.getElementById('tabTitle');
    const tabDesc = document.getElementById('tabDesc');
    const filterGroup = document.getElementById('filterGroup');
    const cityPicker = document.getElementById('cityPicker');
    const postsGrid = document.getElementById('postsGrid');
    const postModal = document.getElementById('postModal');
    const loginModal = document.getElementById('loginModal');
    const postForm = document.getElementById('postForm');
    const loginForm = document.getElementById('loginForm');
    const toastEl = document.getElementById('toast');
    const userArea = document.getElementById('userArea');
    const destinationSelect = document.getElementById('postDestination');
    const swipeTrack = document.getElementById('swipeTrack');
    const swipeDots = document.getElementById('swipeDots');

    // populate destination select in post modal
    DESTINATIONS.forEach(function (d) {
        const opt = document.createElement('option');
        opt.value = d.key;
        opt.textContent = d.country;
        destinationSelect.appendChild(opt);
    });

    // ============ NAVBAR & TABS ============
    function handleScroll() {
        if (window.scrollY > 20) topnav.classList.add('scrolled');
        else topnav.classList.remove('scrolled');
    }
    window.addEventListener('scroll', handleScroll, { passive: true });

    document.querySelectorAll('.tab-btn').forEach(function (btn) {
        btn.addEventListener('click', function () {
            document.querySelectorAll('.tab-btn').forEach(function (b) { b.classList.remove('active'); });
            btn.classList.add('active');
            state.currentTab = btn.dataset.tab;
            updateTabHeader();
            updateFilterBar();
            renderPosts();
            // scroll to tab section smoothly
            var rect = document.getElementById('tabSection').getBoundingClientRect();
            window.scrollTo({ top: window.scrollY + rect.top - 60, behavior: 'smooth' });
        });
    });

    function updateTabHeader() {
        var titles = {
            world: ['世界', '不同的国家，不同的风景。', '按地区浏览旅行者的真实分享，也可以发表你去过或想去的地方。'],
            domestic: ['国内', '身边的风景，也值得停留。', '按城市选择你感兴趣的目的地，或分享你的本地私藏。'],
            nature: ['自然', '走进山野与旷野。', '发现自然保护区、国家公园与山川湖海。'],
            humanity: ['人文', '有人的地方，才有故事。', '古镇、市集、街区 — 充满当地氛围的地方。'],
            tech: ['科技', '未来之城与现代奇迹。', '科技馆、现代建筑、未来感目的地。'],
            culture: ['文化', '时间沉淀下的美。', '博物馆、历史遗址、艺术之都。']
        };
        var t = titles[state.currentTab] || titles.world;
        tabEyebrow.textContent = t[0];
        tabTitle.textContent = t[1];
        tabDesc.textContent = t[2];
    }

    function updateFilterBar() {
        // show region filter for world, nature; city picker for domestic, humanity, culture, tech
        var showRegion = (state.currentTab === 'world' || state.currentTab === 'nature');
        var showCity = (state.currentTab === 'domestic' || state.currentTab === 'humanity' || state.currentTab === 'culture' || state.currentTab === 'tech');
        filterGroup.style.display = showRegion ? 'flex' : 'none';
        cityPicker.style.display = showCity ? 'flex' : 'none';
    }

    // ============ FILTER / CITY ============
    filterGroup.addEventListener('click', function (e) {
        var chip = e.target.closest('.chip');
        if (!chip) return;
        filterGroup.querySelectorAll('.chip').forEach(function (c) { c.classList.remove('active'); });
        chip.classList.add('active');
        state.currentRegion = chip.dataset.region;
        renderPosts();
    });

    document.getElementById('citySelect').addEventListener('change', function (e) {
        state.currentCity = e.target.value;
        renderPosts();
    });

    // ============ RENDER DESTINATIONS SWIPE ============
    function renderDestinations() {
        swipeTrack.innerHTML = '';
        swipeDots.innerHTML = '';
        DESTINATIONS.forEach(function (d, i) {
            var card = document.createElement('article');
            card.className = 'dest-card';
            card.setAttribute('data-index', i);
            card.innerHTML =
                '<div class="dest-sky dest-sky-' + d.key + '"></div>' +
                '<div class="dest-landmark dest-landmark-' + d.key + '"></div>' +
                '<div class="dest-info">' +
                    '<p class="dest-country">' + d.country + '</p>' +
                    '<h3>' + d.title + '</h3>' +
                    '<p>' + d.tagline + '</p>' +
                '</div>';
            swipeTrack.appendChild(card);

            var dot = document.createElement('span');
            if (i === 0) dot.classList.add('active');
            swipeDots.appendChild(dot);
        });
    }
    renderDestinations();

    // swipe arrows
    document.querySelector('.arrow-left').addEventListener('click', function () {
        swipeTrack.scrollBy({ left: -440, behavior: 'smooth' });
    });
    document.querySelector('.arrow-right').addEventListener('click', function () {
        swipeTrack.scrollBy({ left: 440, behavior: 'smooth' });
    });

    // drag to swipe (desktop)
    var isDown = false, startX = 0, scrollLeft = 0;
    swipeTrack.addEventListener('mousedown', function (e) {
        isDown = true;
        swipeTrack.classList.add('dragging');
        startX = e.pageX - swipeTrack.offsetLeft;
        scrollLeft = swipeTrack.scrollLeft;
    });
    ['mouseleave', 'mouseup'].forEach(function (evt) {
        swipeTrack.addEventListener(evt, function () {
            isDown = false;
            swipeTrack.classList.remove('dragging');
        });
    });
    swipeTrack.addEventListener('mousemove', function (e) {
        if (!isDown) return;
        e.preventDefault();
        var x = e.pageX - swipeTrack.offsetLeft;
        swipeTrack.scrollLeft = scrollLeft - (x - startX) * 1.2;
    });

    // update dots on scroll
    swipeTrack.addEventListener('scroll', function () {
        var i = Math.round(swipeTrack.scrollLeft / 440);
        i = Math.max(0, Math.min(DESTINATIONS.length - 1, i));
        swipeDots.querySelectorAll('span').forEach(function (s, idx) {
            s.classList.toggle('active', idx === i);
        });
    });

    // ============ RENDER POSTS ============
    function postMatchesCategory(post) {
        // tab-level filter: all example posts under their key tab
        // user posts have their category set at creation time
        return true;
    }

    function filterPostByUI(post) {
        if (state.currentTab === 'world' || state.currentTab === 'nature') {
            if (state.currentRegion === 'all') return true;
            return post.region === state.currentRegion || post.isQuestion;
        }
        if (state.currentTab === 'domestic' || state.currentTab === 'humanity' || state.currentTab === 'culture' || state.currentTab === 'tech') {
            var city = state.currentCity || 'current';
            if (city === 'current') return true;
            return post.city === city || post.isQuestion;
        }
        return true;
    }

    function renderPosts() {
        var list = [];
        var samples = POSTS[state.currentTab] || [];
        samples.forEach(function (p) { list.push(p); });
        state.userPosts.filter(function (p) { return p.category === state.currentTab; }).forEach(function (p) {
            list.push(Object.assign({}, p, { isUserPost: true }));
        });

        list = list.filter(filterPostByUI);

        if (!list.length) {
            postsGrid.innerHTML =
                '<div class="empty-state">' +
                    '<h3>这里还没有分享</h3>' +
                    '<p>成为第一个分享这个地方的人吧。</p>' +
                '</div>';
            return;
        }

        postsGrid.innerHTML = list.map(function (post, i) {
            // try to get destination cover
            var dest = post.destination ? DESTINATIONS.find(function (d) { return d.key === post.destination; }) : null;
            var coverHTML;
            if (dest) {
                coverHTML =
                    '<div class="post-image-sky dest-sky-' + dest.key + '" style="inset:-15%"></div>' +
                    '<div class="post-image-landmark dest-landmark-' + dest.key + '" style="height:70%"></div>';
            } else {
                // gradient fallback by hash of place/title
                var palette = pickPalette(post.title || post.place || 'x');
                coverHTML = '<div class="post-image-fallback" style="background: ' + palette + '"></div>';
            }
            var tag = post.isQuestion
                ? '<span class="post-tag question">求建议</span>'
                : '<span class="post-tag">' + escapeHTML(post.place) + '</span>';
            var meta = post.date || '';
            var likes = post.likes || 0;
            return (
                '<article class="post-card" style="animation-delay:' + Math.min(i * 0.06, 0.5) + 's">' +
                    '<div class="post-image">' + coverHTML + tag + '</div>' +
                    '<div class="post-content">' +
                        '<div class="post-meta"><span>' + escapeHTML(meta) + '</span><span>♡ ' + likes + '</span></div>' +
                        '<h3>' + escapeHTML(post.title) + '</h3>' +
                        '<p>' + escapeHTML(post.content) + '</p>' +
                        '<div class="post-author"><span class="author-name">' + escapeHTML(post.author) + '</span><span>' + (post.isUserPost ? '来自你' : '真实旅行者') + '</span></div>' +
                    '</div>' +
                '</article>'
            );
        }).join('');
    }

    function pickPalette(seed) {
        var palettes = [
            'linear-gradient(135deg,#f77062 0%,#fe5196 100%)',
            'linear-gradient(135deg,#4facfe 0%,#00f2fe 100%)',
            'linear-gradient(135deg,#43e97b 0%,#38f9d7 100%)',
            'linear-gradient(135deg,#fa709a 0%,#fee140 100%)',
            'linear-gradient(135deg,#30cfd0 0%,#330867 100%)',
            'linear-gradient(135deg,#ff9a9e 0%,#fecfef 100%)',
            'linear-gradient(135deg,#a18cd1 0%,#fbc2eb 100%)',
            'linear-gradient(135deg,#667eea 0%,#764ba2 100%)',
            'linear-gradient(135deg,#f093fb 0%,#f5576c 100%)',
            'linear-gradient(135deg,#ffecd2 0%,#fcb69f 100%)'
        ];
        var h = 0;
        for (var i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) >>> 0;
        return palettes[h % palettes.length];
    }

    function escapeHTML(s) {
        if (s == null) return '';
        return String(s).replace(/[&<>"']/g, function (c) {
            return ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c];
        });
    }

    // ============ POST MODAL ============
    document.getElementById('openPost').addEventListener('click', function () {
        if (!state.user) {
            openModal(loginModal);
            showToast('登录后即可发布分享');
            return;
        }
        // preselect current tab
        postForm.querySelector('select[name="category"]').value = state.currentTab;
        postForm.querySelector('input[name="place"]').value = '';
        postForm.querySelector('input[name="title"]').value = '';
        postForm.querySelector('textarea[name="content"]').value = '';
        postForm.querySelector('input[name="isQuestion"]').checked = false;
        openModal(postModal);
        setTimeout(function () { postForm.querySelector('input[name="title"]').focus(); }, 100);
    });

    postModal.querySelectorAll('[data-close="post"]').forEach(function (el) {
        el.addEventListener('click', function () { closeModal(postModal); });
    });

    postForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var fd = new FormData(postForm);
        var newPost = {
            id: Date.now(),
            category: fd.get('category'),
            destination: fd.get('destination'),
            place: fd.get('place').trim() || destinationLabel(fd.get('destination')),
            title: fd.get('title').trim(),
            content: fd.get('content').trim(),
            isQuestion: fd.get('isQuestion') === 'on',
            author: state.user ? state.user.username : '匿名',
            date: '刚刚',
            likes: 0
        };
        if (!newPost.place) newPost.place = '你的分享';
        state.userPosts.unshift(newPost);
        try { localStorage.setItem(POST_KEY, JSON.stringify(state.userPosts)); } catch (err) {}
        closeModal(postModal);
        if (state.currentTab !== newPost.category) {
            state.currentTab = newPost.category;
            document.querySelectorAll('.tab-btn').forEach(function (b) {
                b.classList.toggle('active', b.dataset.tab === state.currentTab);
            });
            updateTabHeader();
            updateFilterBar();
        }
        renderPosts();
        var rect = document.getElementById('tabSection').getBoundingClientRect();
        window.scrollTo({ top: window.scrollY + rect.top - 60, behavior: 'smooth' });
        showToast('发布成功 ✓');
    });

    function destinationLabel(key) {
        var d = DESTINATIONS.find(function (d) { return d.key === key; });
        return d ? d.country : '';
    }

    // ============ LOGIN / SIGN UP ============
    var loginMode = 'login'; // 'login' | 'signup'

    function refreshLoginUI() {
        var title = document.getElementById('loginTitle');
        var sub = document.getElementById('loginSub');
        var submit = document.getElementById('loginSubmit');
        var switchBtn = document.getElementById('switchMode');
        if (loginMode === 'login') {
            title.textContent = '登录 Wander';
            sub.textContent = '登录后即可发布分享、点赞、评论。';
            submit.textContent = '登录';
            switchBtn.textContent = '没有账号？去注册';
        } else {
            title.textContent = '注册 Wander';
            sub.textContent = '创建属于你的账号，开始记录你的旅行。';
            submit.textContent = '注册';
            switchBtn.textContent = '已有账号？去登录';
        }
    }

    document.getElementById('openLogin').addEventListener('click', function () {
        if (state.user) {
            if (confirm('确定要退出登录吗？')) {
                state.user = null;
                try { localStorage.removeItem(USER_KEY); } catch (e) {}
                renderUserArea();
                showToast('已退出登录');
            }
            return;
        }
        loginMode = 'login';
        refreshLoginUI();
        loginForm.username.value = '';
        loginForm.password.value = '';
        document.getElementById('formTip').textContent = '';
        openModal(loginModal);
    });

    document.getElementById('switchMode').addEventListener('click', function () {
        loginMode = (loginMode === 'login') ? 'signup' : 'login';
        refreshLoginUI();
        document.getElementById('formTip').textContent = '';
    });

    loginModal.querySelectorAll('[data-close="login"]').forEach(function (el) {
        el.addEventListener('click', function () { closeModal(loginModal); });
    });

    loginForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var username = loginForm.username.value.trim();
        var password = loginForm.password.value;
        var tip = document.getElementById('formTip');
        if (!username || username.length > 20) { tip.textContent = '请输入有效的昵称（≤20 字）'; return; }
        if (!password || password.length < 4) { tip.textContent = '密码至少 4 位'; return; }

        var accounts = {};
        try {
            var raw = localStorage.getItem('wander_accounts_v1');
            if (raw) accounts = JSON.parse(raw);
        } catch (err) {}

        if (loginMode === 'signup') {
            if (accounts[username]) { tip.textContent = '该昵称已被占用'; return; }
            accounts[username] = { password: password, createdAt: Date.now() };
            try { localStorage.setItem('wander_accounts_v1', JSON.stringify(accounts)); } catch (err) {}
            state.user = { username: username };
            try { localStorage.setItem(USER_KEY, JSON.stringify(state.user)); } catch (err) {}
            tip.classList.add('success');
            tip.textContent = '欢迎加入，' + username + '！';
            renderUserArea();
            setTimeout(function () {
                closeModal(loginModal);
                tip.classList.remove('success');
                showToast('注册成功 ✓');
            }, 600);
            return;
        }
        // login
        if (!accounts[username]) { tip.textContent = '用户不存在，请先注册'; return; }
        if (accounts[username].password !== password) { tip.textContent = '密码错误'; return; }
        state.user = { username: username };
        try { localStorage.setItem(USER_KEY, JSON.stringify(state.user)); } catch (err) {}
        tip.classList.add('success');
        tip.textContent = '欢迎回来，' + username + '！';
        renderUserArea();
        setTimeout(function () {
            closeModal(loginModal);
            tip.classList.remove('success');
            showToast('登录成功 ✓');
        }, 500);
    });

    function renderUserArea() {
        var btn = document.getElementById('openLogin');
        if (state.user) {
            btn.classList.add('logged-in');
            var initial = state.user.username.charAt(0).toUpperCase();
            btn.innerHTML = '<span class="avatar">' + initial + '</span><span>' + escapeHTML(state.user.username) + '</span>';
        } else {
            btn.classList.remove('logged-in');
            btn.textContent = '登录';
        }
    }
    renderUserArea();

    // ============ MODAL HELPERS ============
    function openModal(m) {
        m.classList.add('open');
        document.body.style.overflow = 'hidden';
    }
    function closeModal(m) {
        m.classList.remove('open');
        document.body.style.overflow = '';
    }
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape') {
            closeModal(postModal);
            closeModal(loginModal);
        }
    });

    // ============ TOAST ============
    var toastTimer;
    function showToast(msg) {
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        clearTimeout(toastTimer);
        toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
    }

    // ============ PARALLAX / REVEAL ============
    var revealEls = document.querySelectorAll('.section-head, .destinations, .landmark-banner, .post-cta, .quote-section .quote');
    revealEls.forEach(function (el) { el.classList.add('reveal'); });
    if ('IntersectionObserver' in window) {
        var io = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add('in');
                    io.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });
        revealEls.forEach(function (el) { io.observe(el); });
    } else {
        revealEls.forEach(function (el) { el.classList.add('in'); });
    }

    // parallax for landmark banners & hero & destination cards
    var parallaxTargets = [];
    document.querySelectorAll('.landmark-banner').forEach(function (banner) {
        var sky = banner.querySelector('.landmark-sky');
        var building = banner.querySelector('.landmark-building');
        if (sky) parallaxTargets.push({ el: sky, speed: -0.15 });
        if (building) parallaxTargets.push({ el: building, speed: 0.1 });
    });
    var heroBg = document.querySelector('.hero-bg');
    if (heroBg) parallaxTargets.push({ el: heroBg, speed: -0.2 });

    function applyParallax() {
        var scrollY = window.scrollY;
        for (var i = 0; i < parallaxTargets.length; i++) {
            var item = parallaxTargets[i];
            var rect = item.el.getBoundingClientRect();
            if (rect.bottom < -200 || rect.top > window.innerHeight + 200) continue;
            var offset = (rect.top - window.innerHeight / 2) * item.speed;
            item.el.style.transform = 'translateY(' + offset.toFixed(1) + 'px)';
        }
    }
    window.addEventListener('scroll', applyParallax, { passive: true });
    window.addEventListener('resize', applyParallax);
    applyParallax();

    // ============ INIT ============
    updateTabHeader();
    updateFilterBar();
    renderPosts();
    handleScroll();
})();
