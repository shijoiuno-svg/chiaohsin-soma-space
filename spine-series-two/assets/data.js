export const config = {
    slug: "spine-series-two",
    title: "脊椎空間之舞",
    returnTarget: "/#/soma-development?section=course-list",
    source: "脊椎活化與正位系列",
    entry: "/spine-series-two/",
    theme: {
        paper: "#fffdfc",
        ink: "#30262b",
        accent: "#98506a",
        accentMid: "#87506a",
        accentSoft: "#ba8499",
        accentSurface: "#f2d5df",
        line: "#ead8de",
        muted: "#75666d",
    },
};
export const introduction = [
    "想像身體周圍有一張立體的畫布。我們可以用手指、手掌、手肘、頭頂，甚至身體的不同部位，在空間中畫出線條、圓弧、螺旋等幾何圖形。",
    "隨著這些軌跡的變化，身體各部位相互連動，脊椎也跟著滾動、捲曲、延伸、側彎與旋轉，逐漸發展出全身連貫而流動的動作，打開身體內部的空間，拓展身體活動的可能性。",
    "在課程中，我們也會借助大自然的意象，感受稻穗的低垂、老鷹的展翅、海豚的游動，以及落葉的輕盈，探索不同的動作質地。",
    "透過四組動作組合，融入呼吸、意象與音樂，在舞動中舒展身體、活化脊椎，探索身體各部位之間的連結，以及身體與空間的關係。也讓感知與想像力隨著身體的舞動，逐漸打開心靈與意識的空間。",
];
export const sequences = [
    {
        plane: "wheel", title: "輪舞", direction: "輪面（矢狀面）", motion: "前後屈伸",
        observations: [
            "想像一個可以向前、向後滾動的輪子。日常生活中的低頭、彎腰、後仰，以及脊椎向前捲曲與向後伸展，主要發生在這個面向。",
        ],
        text: "透過脊椎的滾動、捲曲與延伸，配合手指與手臂的開展、收攏及推挖，感受身體在前後方向的流動，以及全身開合的變化。",
    },
    {
        plane: "table", title: "桌面螺旋舞", direction: "桌面（水平面）", motion: "水平旋轉",
        observations: [
            "想像一張與地面平行的桌面，身體沿著這個水平面向左右旋轉。日常生活中的轉頭、轉身回望，以及軀幹的水平旋轉，都可以從這個面向來觀察。",
        ],
        text: "透過對角線的呼吸與伸展，結合手臂及脊椎的旋轉，探索身體的螺旋動作，以及視線與身體延伸之間的關係。",
    },
    {
        plane: "door", title: "門舞", direction: "門面（額狀面）", motion: "左右側彎",
        observations: [
            "想像身體站在一道門框之中，沿著門框所在的平面向左右活動。脊椎向左右側彎、手臂向身體兩側抬起，以及雙腿向側邊開展，都可以從這個面向來觀察。",
        ],
        text: "透過脊椎的左右側彎、肩膀的活動，以及手指與腳趾的雙向延伸，逐漸打開身體側面的空間，覺察左右兩側的身體差異。",
    },
    {
        plane: "all", title: "跳水推薦椎", direction: "三個面向的整合", motion: "立體運動",
        observations: [
            "實際的身體活動經常跨越不同的空間面向。當脊椎的屈伸、側彎與旋轉相互結合，便能發展出更豐富的立體運動，例如結合旋轉與延伸的螺旋動作。",
            "透過多個面向的組合，我們可以探索脊椎與全身在立體空間中的連動關係。",
        ],
        text: "結合吐氣、腰薦椎的震動與脊椎的多面向螺旋，在收縮與延伸之間，探索腰薦椎與全身的連動，舒展下背與脊椎。",
    },
];
export const reflections = [1, 2, 3].map(number => ({
    intro: true,
    label: "非真實學員心得",
    title: `版型示意 ${String(number).padStart(2, "0")}`,
    paragraphs: ["學員心得待補。"],
}));
export const scenery = [1, 2, 3].map(number => ({
    alt: `第 ${number} 張課堂照片預留位置`,
    label: "課堂照片待補",
    aspectRatio: "3 / 2",
    placeholder: true,
}));
export const furtherReading = [
    { type: "延伸文章｜待補", title: "文章整理中", url: "#", order: 1 },
    { type: "相關課程", title: "脊椎活化與正位系列導讀", url: "../spinal-series-guide/#courses", order: 2 },
    { type: "系列一", title: "全身舒展與脊椎流動", url: "../spine-series-one/", order: 3 },
];
