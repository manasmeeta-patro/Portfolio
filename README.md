# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Tab-nabbing (or reverse tabnabbing) is a type of phishing attack.

👉 Imagine this:

You have a portfolio site.

You add a link like:

<a href="https://suspicious-site.com" target="_blank">Visit</a>


That site opens in a new tab.

But because of target="_blank without rel="noopener", the new tab can control your old portfolio tab using window.opener.

⚠️ What can happen?

The malicious site could replace your portfolio with a fake login page.

The user thinks they’re still on your site and enters credentials.

Boom → phishing.

✅ Fix:<a href="https://safe-site.com" target="_blank" rel="noopener noreferrer">Visit</a>
