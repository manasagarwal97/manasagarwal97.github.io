const launchButton = document.getElementById('artemis-launch-trigger');
const launchDialog = document.getElementById('artemis-launch');
const rocket = launchDialog.querySelector('.launch-rocket');

launchButton.addEventListener('click', () => {
  if (!launchDialog.open) launchDialog.showModal();
});

rocket.addEventListener('animationend', event => {
  if (event.target === rocket && event.animationName === 'artemis-ascent' && launchDialog.open) {
    launchDialog.close();
  }
});

launchDialog.addEventListener('close', () => launchButton.focus({ preventScroll: true }));
