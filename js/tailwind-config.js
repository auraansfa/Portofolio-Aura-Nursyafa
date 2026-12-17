tailwind.config = {
    theme: {
        extend: {
            fontFamily: {
                display: ['Space Grotesk', 'sans-serif'],
                sans: ['Plus Jakarta Sans', 'sans-serif'],
                mono: ['Space Mono', 'monospace'],
            },
            colors: {
                neo: {
                    pink: '#FF85B3',
                    lime: '#B8FF3B',
                    yellow: '#FFE600',
                    cyan: '#5CE1E6',
                    black: '#0A0A0A',
                    white: '#FFFFFF',
                    bg: '#FFFDF7'
                }
            },
            boxShadow: {
                'neo-sm': '3px 3px 0px 0px #0A0A0A',
                'neo': '6px 6px 0px 0px #0A0A0A',
                'neo-lg': '10px 10px 0px 0px #0A0A0A',
                'neo-pink': '6px 6px 0px 0px #FF85B3',
                'neo-lime': '6px 6px 0px 0px #B8FF3B',
                'neo-yellow': '6px 6px 0px 0px #FFE600',
            }
        }
    }
}
