/**
 * jsdoc-to-markdown emits empty <a name="…"></a> targets. Use ordinary
 * Markdown anchors so Docusaurus registers the IDs and applies its own
 * sticky-navbar spacing. Keep every name for existing links.
 */
module.exports = function apiAnchors() {
  return tree => {
    const ids = new Set();
    const targets = [];

    function collect(node, parent, index) {
      if (node.properties?.id) ids.add(node.properties.id);
      if (node.type === 'mdxJsxTextElement' || node.type === 'mdxJsxFlowElement') {
        const id = node.attributes.find(attr => attr.name === 'id');
        if (id) ids.add(id.value);
        const [attr] = node.attributes;
        if (node.name === 'a' && node.children.length === 0 && node.attributes.length === 1 &&
            attr.name === 'name' && typeof attr.value === 'string' && attr.value) {
          targets.push({parent, index, name: attr.value, position: node.position});
        }
      }
      node.children?.forEach((child, i) => collect(child, node, i));
    }

    collect(tree);
    for (const {parent, index, name, position} of targets) {
      // A heading or an earlier inherited method may already own the ID.
      if (ids.has(name)) continue;
      ids.add(name);
      parent.children[index] = {type: 'element', tagName: 'a', properties: {name, id: name}, children: [], position};
    }
  };
};
