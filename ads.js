(() => {
  const config = window.CROWN_ADS_CONFIG || {}
  const publisherId = String(config.publisherId || '').trim()
  const validId = /^ca-pub-\d{16}$/.test(publisherId)
  let tagReady = false

  if (config.enabled && validId) {
    window.adsbygoogle = window.adsbygoogle || []
    window.adBreak = window.adConfig = function (options) {
      window.adsbygoogle.push(options)
    }
    window.adConfig({ preloadAdBreaks: 'on' })

    const tag = document.createElement('script')
    tag.async = true
    tag.crossOrigin = 'anonymous'
    tag.src = `https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`
    tag.dataset.adClient = publisherId
    tag.dataset.adFrequencyHint = config.frequencyHint || '120s'
    if (config.testMode) tag.dataset.adbreakTest = 'on'
    tag.onload = () => { tagReady = true }
    document.head.append(tag)
  }

  window.crownStartWithAd = (continueGame, placement = 'start') => {
    let continued = false
    const resume = () => {
      if (continued) return
      continued = true
      continueGame()
    }

    if (!config.enabled || !validId || !tagReady || typeof window.adBreak !== 'function') {
      resume()
      return
    }

    // Resume if the API stalls before showing an ad. Once an ad begins, only
    // adBreakDone may start the match, so gameplay cannot run behind the ad.
    const fallback = setTimeout(resume, 3500)
    try {
      window.adBreak({
        type: placement,
        name: placement === 'next' ? 'rematch' : 'new-match',
        beforeAd: () => { clearTimeout(fallback); window.crownPlay?.(false) },
        adBreakDone: () => { clearTimeout(fallback); resume() }
      })
    } catch (error) {
      clearTimeout(fallback)
      resume()
    }
  }
})()
