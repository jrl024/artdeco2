import './globals.css'

export const metadata = {
title: 'SAN Art & Déco - Clone',
description: 'Artdeco clone'
}

export default function RootLayout({ children }) {
return (
<html lang="fr">
<body>{children}</body>
</html>
)
}
