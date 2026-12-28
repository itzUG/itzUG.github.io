(() => {
  const aside = document.querySelector('aside')
  if (!aside) return

  const modal = document.createElement('dialog')
  modal.id = 'supportModal'
  modal.setAttribute('aria-labelledby', 'supportTitle')
  modal.innerHTML = `
    <button class="support-close" type="button" aria-label="Close support window">×</button>
    <div class="support-cup" aria-hidden="true">☕</div>
    <h2 id="supportTitle">Support Crownfall</h2>
    <p>If you enjoy the game, you can support its development with a UPI payment.</p>
    <span class="support-qr-wrap">
      <img class="support-qr" src="./assets/upi-support-qr.png?v=qr-crown-5" alt="UPI payment QR code for Crownfall developer support">
      <span class="support-qr-crown" role="img" aria-label="Crownfall crown">♛</span>
    </span>
    <p class="support-scan">Scan with any UPI app</p>
    <p class="support-id"><span>UPI ID</span><strong>lalabirju24@mvhdfc</strong></p>`
  document.body.append(modal)
  modal.querySelector('.support-close').addEventListener('click', () => modal.close())
  modal.addEventListener('click', event => {
    if (event.target === modal) modal.close()
  })

  const observer = new MutationObserver(() => {
    const armory = aside.querySelector('#armory')
    let support = aside.querySelector('#supportDeveloper')
    if (!armory) {
      support?.remove()
      return
    }
    if (support) return

    support = document.createElement('button')
    support.id = 'supportDeveloper'
    support.type = 'button'
    support.innerHTML = '<i aria-hidden="true">☕</i><div>Support the developer<span>Scan the UPI QR code</span></div>'
    support.addEventListener('click', () => modal.showModal())
    aside.append(support)
  })
  observer.observe(aside, { childList: true, subtree: true })
})()
