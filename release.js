/* For an eventual custom domain, set the full GitHub repository here, e.g. "owner/repository". */
const mimoReleaseRepository = '';
(() => {
  const a = document.getElementById('installer-download');
  const note = document.getElementById('installer-note');
  const owner = location.hostname.match(/^([a-z0-9-]+)\.github\.io$/i)?.[1];
  const project = location.pathname.split('/').filter(Boolean)[0];
  const repo = mimoReleaseRepository || (owner ? `${owner}/${project && !project.endsWith('.html') ? project : `${owner}.github.io`}` : '');
  if (!repo) {
    a.addEventListener('click', e => e.preventDefault());
    note.textContent = 'The public installer link will be available after configuring GitHub Releases. The installer is unsigned; verify its source before running it.';
    return;
  }
  a.href = `https://github.com/${repo}/releases/download/v1.0.0/MIMO_Official_Setup_v1.0.0.exe`;
  a.removeAttribute('aria-disabled');
})();
