// Add "Copy" buttons to all <pre><code> blocks
(function () {
  const blocks = document.querySelectorAll('pre > code');
  blocks.forEach((code) => {
    const pre = code.parentElement;
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.textContent = 'Copy';
    btn.className = 'copy-btn';
    Object.assign(btn.style, {
      position: 'absolute',
      right: '10px',
      top: '8px',
      padding: '4px 8px',
      borderRadius: '6px',
      border: '1px solid #22314e',
      background: '#12213d',
      color: '#e6eefc',
      cursor: 'pointer'
    });

    const wrapper = document.createElement('div');
    wrapper.style.position = 'relative';
    pre.parentNode.insertBefore(wrapper, pre);
    wrapper.appendChild(pre);
    wrapper.appendChild(btn);

    btn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(code.innerText);
        btn.textContent = 'Copied!';
        setTimeout(() => (btn.textContent = 'Copy'), 1200);
      } catch {
        btn.textContent = 'Error';
      }
    });
  });
})();
