export function appendToBody(tag, content, count) {
    for (let i = 0; i < count; i++) {
        const el = document.createElement(tag);
        el.textContent = content;
        document.body.appendChild(el);
    }
}

export function generateTree(childrenCount, level) {
    function build(currentLevel) {
        const div = document.createElement('div');
        div.className = `item_${currentLevel}`;

        if (currentLevel < level) {
            for (let i = 0; i < childrenCount; i++) {
                div.appendChild(build(currentLevel + 1));
            }
        }
        return div;
    }
    return build(1);
}

export function replaceNodes() {
    const tree = generateTree(2, 3);
    const elementsToReplace = Array.from(tree.querySelectorAll('.item_2'));

    for (const oldEl of elementsToReplace) {
        const section = document.createElement('section');
        section.className = oldEl.className;

        while (oldEl.firstChild) {
            section.appendChild(oldEl.firstChild);
        }

        oldEl.parentNode.replaceChild(section, oldEl);
    }

    return tree;
}