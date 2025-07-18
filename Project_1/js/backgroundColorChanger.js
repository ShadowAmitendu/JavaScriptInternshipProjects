document.addEventListener('DOMContentLoaded', () => {
    const buttonSubmit = document.getElementById('submitBtn');
    const colorName = document.getElementById('colorName');
    const simpleModeBtn = document.getElementById('simpleMode');
    const complexModeBtn = document.getElementById('complexMode');

    let mode = "simple"; // default mode
    simpleModeBtn.style.textDecoration = "underline";

    const webSafeColorNames = [
        "AliceBlue", "AntiqueWhite", "Aqua", "Aquamarine", "Azure", "Beige",
        "Bisque", "Black", "BlanchedAlmond", "Blue", "BlueViolet", "Brown",
        "BurlyWood", "CadetBlue", "Chartreuse", "Chocolate", "Coral",
        "CornflowerBlue", "Cornsilk", "Crimson", "Cyan", "DarkBlue", "DarkCyan",
        "DarkGoldenRod", "DarkGray", "DarkGreen", "DarkKhaki", "DarkMagenta",
        "DarkOliveGreen", "DarkOrange", "DarkOrchid", "DarkRed", "DarkSalmon",
        "DarkSeaGreen", "DarkSlateBlue", "DarkSlateGray", "DarkTurquoise",
        "DarkViolet", "DeepPink", "DeepSkyBlue", "DimGray", "DodgerBlue",
        "FireBrick", "FloralWhite", "ForestGreen", "Fuchsia", "Gainsboro",
        "GhostWhite", "Gold", "GoldenRod", "Gray", "Green", "GreenYellow",
        "HoneyDew", "HotPink", "IndianRed", "Indigo", "Ivory", "Khaki",
        "Lavender", "LavenderBlush", "LawnGreen", "LemonChiffon", "LightBlue",
        "LightCoral", "LightCyan", "LightGoldenRodYellow", "LightGray",
        "LightGreen", "LightPink", "LightSalmon", "LightSeaGreen", "LightSkyBlue",
        "LightSlateGray", "LightSteelBlue", "LightYellow", "Lime", "LimeGreen",
        "Linen", "Magenta", "Maroon", "MediumAquaMarine", "MediumBlue",
        "MediumOrchid", "MediumPurple", "MediumSeaGreen", "MediumSlateBlue",
        "MediumSpringGreen", "MediumTurquoise", "MediumVioletRed", "MidnightBlue",
        "MintCream", "MistyRose", "Moccasin", "NavajoWhite", "Navy", "OldLace",
        "Olive", "OliveDrab", "Orange", "OrangeRed", "Orchid", "PaleGoldenRod",
        "PaleGreen", "PaleTurquoise", "PaleVioletRed", "PapayaWhip", "PeachPuff",
        "Peru", "Pink", "Plum", "PowderBlue", "Purple", "RebeccaPurple", "Red",
        "RosyBrown", "RoyalBlue", "SaddleBrown", "Salmon", "SandyBrown",
        "SeaGreen", "SeaShell", "Sienna", "Silver", "SkyBlue", "SlateBlue",
        "SlateGray", "Snow", "SpringGreen", "SteelBlue", "Tan", "Teal",
        "Thistle", "Tomato", "Turquoise", "Violet", "Wheat", "White",
        "WhiteSmoke", "Yellow", "YellowGreen"
    ];

    const getRandomHexColor = () => {
        const hex = Math.floor(Math.random() * 0xFFFFFF).toString(16).padStart(6, '0');
        return `#${hex.toUpperCase()}`;
    };

    const getRandomRgbColor = () => {
        const r = Math.floor(Math.random() * 256);
        const g = Math.floor(Math.random() * 256);
        const b = Math.floor(Math.random() * 256);
        return `rgb(${r}, ${g}, ${b})`;
    };

    const getRandomColor = () => {
        if (mode === "simple") {
            return webSafeColorNames[Math.floor(Math.random() * webSafeColorNames.length)];
        } else if (mode === "complex") {
            return Math.random() < 0.5 ? getRandomHexColor() : getRandomRgbColor();
        }
    };

    // Button Click to Change Background
    buttonSubmit.addEventListener('click', (e) => {
        e.preventDefault();
        const newColor = getRandomColor();
        document.body.style.backgroundColor = newColor;
        colorName.textContent = `${newColor}`;
    });

    // Mode Switchers
    simpleModeBtn.addEventListener('click', () => {
        mode = "simple";
        simpleModeBtn.style.textDecoration = "underline";
        complexModeBtn.style.textDecoration = "none";
    });

    complexModeBtn.addEventListener('click', () => {
        mode = "complex";
        complexModeBtn.style.textDecoration = "underline";
        simpleModeBtn.style.textDecoration = "none";
    });
});
