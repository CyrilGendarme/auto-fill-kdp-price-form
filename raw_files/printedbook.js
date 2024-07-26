// printedbook.js

const PRICES = {
    us: "14,90",
    uk: "14,90",
    de: "13,74",
    fr: "14,12",
    es: "14,33",
    it: "14,33",
    nl: "13,67",
    pl: "47,52",
    se: "140,57",
    jp: "2718",
    ca: "24,90",
    au: "22,64",
};

//// For printed books with nb of pages < 50
// const PRICES = {
//     us: "9,90",
//     uk: "9,90",
//     de: "9,25",
//     fr: "9,38",
//     es: "9,52",
//     it: "9,52",
//     nl: "9,08",
//     pl: "38",
//     se: "112,26",
//     jp: "1809",
//     ca: "14,90",
//     au: "13,55",
// };

const HTML_INPUT_FILED_POS = 1;

// Function to simulate typing characters with delays
function simulateTyping(element, value) {
    if (!element || typeof element.dispatchEvent !== "function") {
        console.error("Invalid element provided to simulateTyping");
        return;
    }

    element.value = "";

    const typeCharacter = (str, index) => {
        if (index < str.length) {
            element.value += str[index];
            const inputEvent = new Event("input", {
                bubbles: true,
                cancelable: true,
            });
            element.dispatchEvent(inputEvent);

            // Dispatch key events
            ["keydown", "keypress", "keyup"].forEach((eventType) => {
                const keyEvent = new KeyboardEvent(eventType, {
                    bubbles: true,
                    cancelable: true,
                    key: str[index],
                    char: str[index],
                    shiftKey: false,
                    ctrlKey: false,
                    metaKey: false,
                });
                element.dispatchEvent(keyEvent);
            });

            // Schedule the next character
            setTimeout(() => typeCharacter(str, index + 1), 5);
        } else {
            // After typing is complete, dispatch blur and change events
            element.dispatchEvent(
                new FocusEvent("focusout", { bubbles: true, cancelable: true })
            );
            element.blur();
            element.dispatchEvent(
                new FocusEvent("blur", { bubbles: true, cancelable: true })
            );
            const changeEvent = new Event("change", {
                bubbles: true,
                cancelable: true,
            });
            element.dispatchEvent(changeEvent);
        }
    };

    typeCharacter(value.toString(), 0);
}

// Function to update input values based on language slug
function updateInputValues(prices, html_input_filed_pos) {
    const form = document.getElementById("data-pricing-print");
    const validation_button = document.getElementById(
        "save-and-publish-announce"
    );
    var cntPriceTyped = 0;

    if (form) {
        for (const [lang, price] of Object.entries(prices)) {
            // Find input elements with the specified language slug within the form
            const elements = form.querySelectorAll(`input[name*='[${lang}]']`);

            elements.forEach((element, index) => {
                if (index === html_input_filed_pos) {
                    console.log(
                        `Changing value of element with name containing '[${lang}]' to '${price}'`
                    );

                    if (
                        !element ||
                        typeof element.dispatchEvent !== "function"
                    ) {
                        console.error(
                            `Invalid element found for language ${lang}`
                        );
                        return;
                    }

                    // Simulate user interaction
                    element.dispatchEvent(
                        new MouseEvent("mousedown", {
                            bubbles: true,
                            cancelable: true,
                        })
                    );
                    element.dispatchEvent(
                        new MouseEvent("mouseup", {
                            bubbles: true,
                            cancelable: true,
                        })
                    );
                    element.dispatchEvent(
                        new FocusEvent("focusin", {
                            bubbles: true,
                            cancelable: true,
                        })
                    );
                    element.focus();
                    element.click();
                    element.dispatchEvent(
                        new FocusEvent("focus", {
                            bubbles: true,
                            cancelable: true,
                        })
                    );

                    // Clear the current value
                    element.value = "";

                    // Start typing the price string
                    setTimeout(
                        () => simulateTyping(element, price.toString()),
                        60 * cntPriceTyped
                    );
                    cntPriceTyped++;
                }
            });
        }
        setTimeout(() => validation_button.click(), 60 * cntPriceTyped + 300);
    } else {
        console.error('Form with ID "data-pricing-print" not found.');
    }
}

updateInputValues(PRICES, HTML_INPUT_FILED_POS);
