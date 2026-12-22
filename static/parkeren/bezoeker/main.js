/**
 * This script will redirect the user to the Amsterdam app.
 * It will also insert the deeplink in the link.
 */
(function () {
    const params = new URLSearchParams(document.location.search)
    const reportCode = params.get('r') ?? ''
    const pin = params.get('p') ?? ''
    const url = `amsterdam://parking/visitor/${reportCode}/${pin}`
    // redirect user to amsterdam app deeplink
    window.location.replace(url)

    //insert deeplink into the link
    const link = document.querySelector('#openAppLink')
    if (link) {
        link.setAttribute("href", url)
    }
})();
