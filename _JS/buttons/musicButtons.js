// 音乐按钮
function bindButton(id, callback) {
    const btn = document.getElementById(id);

    if (!btn) return;

    btn.onclick = () => {
        callback();
    };
}

bindButton("songsCardBtn", () => show("music/songs"));
bindButton("artistsCardBtn", () => show("music/artists"));
bindButton("derivativesCardBtn", () => show("music/derivatives"));
bindButton("principlesCardBtn", () => show("music/principles"));

bindButton("musicArtistsPageForeignTag", () =>
    tagTo("musicArtistsPageForeignTitle"),
);
bindButton("musicArtistsPageJapaneseTag", () =>
    tagTo("musicArtistsPageJapaneseTitle"),
);
bindButton("musicArtistsPageChineseTag", () =>
    tagTo("musicArtistsPageChineseTitle"),
);

function tagTo(title) {
    window.scrollTo({
        top:
            document.getElementById(title).getBoundingClientRect().top +
            window.scrollY -
            window.innerHeight * 0.2,
        behavior: "smooth",
    });
}

document
    .querySelectorAll('[id^="musicArtistsPageCard"][id$="Btn"]')
    .forEach((btn) => {
        const match = btn.id.match(/^musicArtistsPageCard(\d+)Btn$/);

        if (!match) return;

        btn.onclick = () => {
            show(`music/artists/artist${match[1]}`);
        };
    });
