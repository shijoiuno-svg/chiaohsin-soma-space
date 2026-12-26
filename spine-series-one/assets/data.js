export const config = {
    slug: "spine-series-one",
    title: "全身舒展與脊椎流動",
    returnTarget: "/#/soma-development?section=course-list",
    source: "src/courses/spine-series-one/main.tsx",
    entry: "spine-series-one/index.html",
    theme: {
        paper: "#fff",
        ink: "#282522",
        accent: "#83622b",
        accentMid: "#61471f",
        accentSoft: "#F5E7B9",
        accentSurface: "#fbf6e7",
        line: "#e7ddc9",
        muted: "#665e53",
    },
};
export const principles = [
    { title: "讓身體慢慢鬆開", text: "透過輕柔的活動、停留與伸展，感受緊張與放鬆的差異，逐漸釋放多餘的張力。" },
    { title: "讓全身一起參與", text: "透過不同部位與多面向的動作練習，喚醒身體的感知與活動能力，增進全身的連結。" },
    { title: "感受呼吸與動作", text: "探索呼吸、意念與動作之間的關係，逐漸建立三者整合的身體使用方式。" },
    { title: "讓動作更省力", text: "感受身體的重量與支撐，透過動作角度、路徑及重心的調整，減少不必要的用力。" },
    { title: "感受腳下的重量", text: "覺察身體重量如何落在雙腳上，探索重心分布、地面支撐與全身平衡的關係。" },
];
export const directions = [
    { key: "neck", title: "肩頸放鬆", text: "釋放肩頸與上背的緊繃，讓頭、頸、胸更自由。", alt: "站姿，頭部自然側傾。", width: 1024, height: 1536 },
    { key: "spine", title: "脊椎活動", text: "探索脊椎的多面向動作，增進柔軟與彈性。", alt: "站姿，雙手向上延展並向側邊伸展。", width: 1086, height: 1448 },
    { key: "hips", title: "髖膝與下肢", text: "探索髖膝的活動與雙腿的連結，建立穩定、支持與流動。", alt: "坐在地上，兩腳腳底相碰，雙腿形成菱形。", width: 1122, height: 1402 },
    { key: "kneeling", title: "跪姿伸展", text: "在四足跪姿中，探索脊椎、胸廓與髖部的開展與延伸。", alt: "四足跪姿，手肘微彎，背部較平，下巴自然內收。", width: 1536, height: 1024 },
    { key: "lying", title: "躺姿放鬆", text: "在仰躺或側躺中，感受身體的放鬆、張力釋放與整合。", alt: "仰躺，雙手將屈膝的雙腿抱向胸前。", width: 1536, height: 1024 },
    { key: "sensing", title: "身心覺察", text: "透過呼吸、意念與感知練習，探索身體內在的流動與整體狀態。", alt: "自然盤坐，一手掌心向上懸空，另一手放在腿上。", width: 1086, height: 1448 },
];
export const reflections = [
    {
        intro: true,
        label: "版型示範 01｜非真實學員心得",
        title: "練習前的身體感受",
        paragraphs: [
            "這裡預留學員分享課前狀態的篇幅，例如平常工作、走路或休息時，最容易注意到身體的哪些部位。",
            "接下來可放入學員對初次練習的觀察，保留原本的描述方式，以及當時所處的姿勢與練習情境。",
            "正式刊登時將使用經本人同意的心得。此頁文字用於檢查長文的行距、段落與翻頁效果。",
        ],
    },
    {
        intro: true,
        label: "版型示範 02｜非真實學員心得",
        title: "練習中的發現",
        paragraphs: [
            "這一頁預留學員記錄練習過程的空間，可以從一段活動、伸展或停留的經驗開始。",
            "若有具體的身體觀察，可以依實際發生的順序保留細節，例如呼吸、重量或支撐的感受。",
            "正式文字待補。這裡先呈現有標題和多段正文的版型，供桌面及手機閱讀驗收。",
        ],
    },
    {
        intro: true,
        label: "版型示範 03｜非真實學員心得",
        title: "把觀察帶回日常",
        paragraphs: [
            "此頁預留給課後的日常觀察，例如在坐下、起身或改變站姿時，注意到哪些感受。",
            "後續可保留學員對練習的疑問和想繼續探索的方向，依原文的內容安排適當的段落。",
            "正式心得、署名與公開方式待確認。此頁僅供閱讀版型驗收。",
        ],
    },
];
export const scenery = [1, 2, 3].map(number => ({
    alt: `第 ${number} 張課堂照片預留位置`,
    label: `課堂照片預留位置 ${number}`,
    note: "本地版型示範｜課堂照片待補",
    aspectRatio: "3 / 2",
    placeholder: true,
}));
export const furtherReading = [
    { type: "延伸文章｜待補", title: "全身舒展與身體感知・文章整理中", url: "#", order: 1 },
    { type: "動作探索｜待補", title: "脊椎流動與全身放鬆・閱讀整理中", url: "#", order: 2 },
    { type: "相關課程", title: "脊椎活化與正位系列導讀", url: "/spinal-series-guide/", order: 3 },
];
