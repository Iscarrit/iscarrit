/* 

mainPageIdList = [
    "mainPage",
    "universePage",
    "literaturePage",
    "gamePage",
    "musicPage",
    "accountPage",
];

universePageIdList = [];

for (
    let i = 0;
    i < document.getElementById("universeCharactersPage").children.length;
    i++
) {
    universePageIdList[i] = `universeCharactersPage${i + 1}`;
}

musicPageIdList = ["musicSongsPage", "musicArtistsPage"];

musicArtistsPageIdList = [];

for (
    let i = 0;
    i < document.getElementById("musicArtistsPagePage").children.length;
    i++
) {
    musicArtistsPageIdList[i] = `musicArtistsPagePage${i + 1}`;
}

// 显示页面
function show(pageId) {
    if (pageId !== "gameFrame") {
        document.getElementById("gameFrame").style.display = "none";
        document.getElementById("gameFrame").src = "";
    }

    // 主页
    for (let i = 0; i < mainPageIdList.length; i++) {
        if (mainPageIdList[i] !== pageId) {
            document.getElementById(mainPageIdList[i]).style.display = "none";
        }
    }

    // 世界观
    for (let i = 0; i < universePageIdList.length; i++) {
        if (universePageIdList[i] !== pageId) {
            document.getElementById(universePageIdList[i]).style.display =
                "none";
        }
    }

    // 音乐
    for (let i = 0; i < musicPageIdList.length; i++) {
        if (musicPageIdList[i] !== pageId) {
            document.getElementById(musicPageIdList[i]).style.display = "none";
        }
    }

    for (let i = 0; i < musicArtistsPageIdList.length; i++) {
        if (musicArtistsPageIdList[i] !== pageId) {
            document.getElementById(musicArtistsPageIdList[i]).style.display =
                "none";
        }
    }

    // 总
    if (pageId.includes("musicArtistsPagePage")) {
        document.getElementById(pageId).style.display = "flex";
    } else {
        document.getElementById(pageId).style.display = "block";
    }

    window.scrollTo(0, 0);
}

show("mainPage");

*/

function show(path) {
    window.location.href = `/${path}/index.html`;
}

/* 更新日志，版本0.3.3-alpha.4，2026/9/30/21:45/：
    -重新定位了项目为综合型个人网站；
    -《老爷卡carの跑酷》变为了《老爷卡car官网》下的一个分支；
    -加入了过多功能，根本记不住；
    -更改了部分data的文件，现在不是Base64了；
    -后续可能更改data文件格式为JSON。
*/

/* 更新日志，版本0.3.3-alpha.5，2026/10/1/20:50/：
    -加入了《老爷卡carの跑酷》游戏的封面图片；
    -加入了《是界·局是 Online》游戏的封面图片；
    -加入了《老爷卡carの跑酷》游戏的开始按钮功能，现在可以玩了；
    -加入了更多顶栏按钮，无可用页面；
    -更改了部分CSS属性；
    -后续可能更改data文件格式为JSON。
*/

/* 更新日志，版本0.3.3-alpha.7，2026/10/2/17:26/：
    -加入了世界观页面；
    -加入了世界观页面的单元格及内部元素；
    -加入了世界观角色页面；
    -更改了部分CSS属性；
    -更改了部分CSS的作用域；
    -移动了部分CSS代码的位置；
    -加入了上一更新日志中漏写的部分；
    -修复了上一更新日志中的标点错误；
    -修复了部分大型bug；
    -后续可能更改data文件格式为JSON。
*/

/* 更新日志，版本0.3.3-alpha.8，2026/10/4/20:10/：
    -加入了音乐页面；
    -加入了音乐页面的单元格及内部元素；
    -加入了音乐歌单页面；
    -修复了世界观角色页面无法正确隐藏的bug；
    -暂时搁置更改data文件格式为JSON。
*/

/* 更新日志，版本0.3.3-alpha.9，2026/10/5/17:06/：
    -更改了世界观角色页面的布局，暂时性保留，后面会改；
    -更改了音乐歌单页面的结构；
    -后续将加入日期彩蛋。
*/

/* 更新日志，版本0.3.3-alpha.10，2026/10/6/20:47/：
    -修复了世界观页面卡片标号错误的bug；
    -加入了剩下的所有角色页面；
    -后续将加入日期彩蛋；
    -后续将陆续导入需要的图片。
*/

/* 更新日志，版本0.3.3-alpha.11，2026/10/6/21:34/：
    -修复了世界观角色页面无法正确隐藏的bug；
    -加入了世界观页面按钮的功能；
    -后续将加入日期彩蛋；
    -后续将陆续导入需要的图片；
    -后续将加入人物名言名句。
*/

/* 更新日志，版本0.4.0-alpha.1，2026/10/7/21:44/：
    -更改了导航栏已有按钮的顺序；
    -加入了动漫按钮；
    -加入了漫画按钮；
    -加入了动漫页面；
    -加入了漫画页面；
    -更改了世界观角色页面的结构；
    -加入了世界观角色页面的正文；
    -加入了音乐页面的标题；
    -加入了音乐页面的图片；
    -加入了音乐歌单页面的标题；
    -加入了音乐歌单页面的图片；
    -加入了游戏页面的标题；
    -加入了音乐制作人页面；
    -更改了音乐制作人页面的布局；
    -更改了世界观页面的class和id名称；
    -加入了行高主CSS；
    -后续将加入日期彩蛋。
*/

/* 更新日志，版本0.4.0-alpha.2，2026/10/8/21:30/：
    -加入了更多音乐制作人；
    -加入了生日日期彩蛋；
    -加入了初音未来日期彩蛋。
*/

/* 更新日志，版本0.4.1-alpha.1，2026/10/9/21:51/：
    -加入了音乐制作人档案页面；
    -更改了带编号页面显示或隐藏的实现方法；
    -加入了上一更新日志中漏写的标点；
    -更改了0.3.3-alpha.7更新日志中的用词错误。
*/

/* 更新日志，版本0.4.1-alpha.2，2026/10/12/21:19/：
    -更改了音乐制作人档案页面的副标题；
    -更改了mainData下的文件结构；
    -加入了部分音乐制作人档案页面的图片；
    -后续将更新《老爷卡carの跑酷》；
    -后续将加入更多图片。
*/

/* 更新日志，版本0.4.2-alpha.1，2026/10/14/17:43/：
    -修复了页面在滚动后无法回到最顶的bug；
    -加入了Prettier插件，现在的代码格式将会更统一了；
    -更改了部分音乐制作人的图片源；
    -加入了更多老爷卡car的介绍；
    -加入了账号页面；
    -加入了36个社交媒体账号；
    -后续将更新《老爷卡carの跑酷》；
    -后续将更改文件结构。
*/

/* 更新日志，版本0.5.0-beta.1，2026/11/19/19:51/：
    -更改了网站的文件结构，未完成；
    -更改了网站的标题；
    -后续将更改其他结构。
*/

/* 更新日志，版本0.5.1-beta.1，2026/11/20/16:22/：
    -修复了世界观界面卡片超出屏幕宽度的bug；
    -修复了UTF-8乱码的bug；
    -更改了一部分遗产代码，现在保留为注释，后续将会删除；
    -加入了多个文件；
    -修复了导航栏只在主页显示的bug；
    -加入了导航栏无法在主页显示的bug；
    -加入了导航栏部分按钮无法使用的bug；
    -加入了更多暂未发现的bug；
    -加入了网站的子目录，现在可以使用返回键了；
    -后续将继续修复文件结构带来的问题；
    -暂时搁置其他所有更新，目前只进行bug修复。
*/

/* 更新日志，版本0.5.1-beta.2，2026/11/26/19:42/：
    -修复了UTF-8乱码的bug，上个版本并未修复；
    -修复了导航栏的所有bug；
    -移除了网站的按钮点击音效；
    -加入了《老爷卡carの跑酷》，现在又可以玩了；
    -修复了所有其余的bug；
    -加入了404页面；
    -更改了多处小型代码；
    -后续将继续更新其他内容。
*/

/* 更新日志，版本0.5.1-beta.3，2026/11/27/18:03/：
    -更改了游戏页面的结构
    -加入了游戏档案页面；
    -更改了小说页面，现在是文学页面了；
    -更改了导航栏的按钮名称；
    -加入了作品典藏页面；
    -加入了原创小说页面；
    -加入了杂谈随笔页面；
    -加入了只言片语页面；
    -加入了更多页面的副标题。
*/

/* 更新日志，版本0.5.1-beta.4，2026/12/3/16:00/：
    -加入了动漫页面；
    -加入了番剧收藏页面；
    -加入了角色档案页面；
    -加入了漫画页面；
    -加入了漫画书柜页面；
    -加入了角色档案页面；
    -加入了原创漫画页面；
    -更改了导航栏的容器，由<div>改为<nav>；
    -更改了多个页面的标题；
    -加入了导航栏的滚动功能；
*/

/* 更新日志，版本0.5.1-beta.5，2026/12/4/17:31/：
    -加入了世界观页面的跳转标签；
    -加入了音乐制作人页面的跳转标签；
    -加入了主页的viewport属性；
*/
