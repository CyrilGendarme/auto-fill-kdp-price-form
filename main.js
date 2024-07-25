// main.js

import { updateInputValues } from "./setPrices.js";

const IS_EBOOK = true;

if (IS_EBOOK) {
    loadScript("./ebook.js");
} else {
    loadScript("./printedbook.js");
}

updateInputValues(PRICES, HTML_INPUT_FILED_POS, MAIN_FORM_ID);
