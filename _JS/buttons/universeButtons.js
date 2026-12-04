// 世界观按钮
function bindButton(id, callback) {
    const btn = document.getElementById(id);

    if (!btn) return;

    btn.onclick = () => {
        callback();
    };
}

bindButton("universePageCharacterTag", () =>
    tagTo("universePageCharactersTitle"),
);
bindButton("universePageUniverseTag", () =>
    tagTo("universePageUniversesTitle"),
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
    .querySelectorAll('[id^="universePageCharactersCard"][id$="Btn"]')
    .forEach((btn) => {
        const match = btn.id.match(/^universePageCharactersCard(\d+)Btn$/);

        if (!match) return;

        btn.onclick = () => {
            show(`universe/characters/character${match[1]}`);
        };
    });
