const SALAS_INFO = {
    'zona-de-guerra': {
        nombre: 'Zona de Guerra',
        logo: '/logos/Zona_De_Guerra.jpeg',
        rankingKey: 'zguerra',
        badge: '🕐 8:00 p.m.  •  Host: Samantha',
        descripcion: 'Zona de Guerra es el modo Battle Royale de alta intensidad de Call of Duty: Mobile jugado en el mapa Isolated. Hasta 20 escuadras de 4 jugadores son lanzadas sobre una isla donde deben sobrevivir, saquear equipo y eliminar a todos los rivales. La zona tóxica se va cerrando, forzando enfrentamientos cada vez más brutales hasta que un solo escuadrón quede en pie. En esta sala, la hostilidad llega al máximo: solo los más duros dominan la Zona de Guerra.',
        features: [
            {
                titulo: '🎮 SOBRE ZONA DE GUERRA',
                items: [
                    '🗺️ Mapa: Isolated — isla abierta de batalla total',
                    '👥 Hasta 20 escuadras de 4 jugadores (80 participantes)',
                    '🚀 Sin respawn — cuando caes, tu equipo sigue sin ti',
                    '⚡ Zona tóxica activa que obliga el contacto directo',
                    '🎯 Objetivo: ser el último escuadrón en pie',
                    '🚀 Ritmo agresivo con enfrentamientos inevitables',
                ],
            },
            {
                titulo: '📋 REGLAS GENERALES',
                items: [
                    '🏷️ Tag del clan obligatorio',
                    '✅ Participación exclusiva de clanes registrados',
                    '📱 Modo transmisión: Prohibido',
                    '⏰ Tolerancia máxima de ingreso: 3 minutos',
                ],
            },
            {
                titulo: '⚙️ CONFIGURACIÓN DE SALA',
                items: [
                    '👥 20 escuadras',
                    '🗺️ Mapa: Isolated',
                    '❤️ Reanimación automática: Activada',
                    '∞ Balas infinitas: Activadas',
                    '⚡ Zona normal con 200 de energía',
                ],
            },
            {
                titulo: '🚫 TOTALMENTE PROHIBIDO',
                danger: true,
                items: [
                    'Uso de bugs, glitches o exploits',
                    'Uso de emuladores, macros o apps externas',
                    'Abusar de errores del mapa o zonas bug',
                    'Teaming (alianzas entre escuadras)',
                ],
            },
            {
                titulo: '🛡️ CONDUCTA Y DISCIPLINA',
                items: [
                    'Respeto absoluto entre jugadores',
                    'Cero tolerancia a toxicidad → 3 reportes = suspensión 1 semana',
                    'Prohibido reclamar durante la partida',
                    'Reclamos solo después de la sala, por privado al host',
                ],
            },
            {
                titulo: '📹 EVIDENCIAS Y REPORTES',
                items: [
                    '🎬 Video completo: 5 min antes y después del incidente',
                    '🆔 ID del jugador reportado',
                    '⏳ Minuto exacto del suceso',
                    '⏰ Límite: 60 minutos después de finalizar la sala',
                ],
            },
        ],
    },

    'zona-letal': {
        nombre: 'Zona Letal',
        logo: '/logos/Zona_Letal.jpeg',
        rankingKey: 'zletal',
        badge: '🕐 9:00 p.m.  •  Host: Eva',
        descripcion: 'Zona Letal es la sala donde el Battle Royale de Call of Duty: Mobile alcanza su punto más mortal. En el mapa Isolated, 20 escuadras de 4 jugadores se enfrentan en un campo de batalla sin piedad. La zona tóxica se cierra sin descanso, eliminando todo margen de error. Aquí no hay lugar para los débiles: cada decisión puede ser la última. Solo el escuadrón más letal, preciso y frío bajo presión logrará sobrevivir.',
        features: [
            {
                titulo: '🎮 SOBRE ZONA LETAL',
                items: [
                    '🗺️ Mapa: Isolated — campo abierto sin escapatoria',
                    '👥 20 escuadras de 4 jugadores',
                    '⚡ Zona tóxica agresiva — obliga el combate constante',
                    '🚀 Sin respawn — cada vida vale',
                    '🎯 Objetivo: ser el último escuadrón en pie',
                    '💯 La sala más intensa de la noche — solo para los mejores',
                ],
            },
            {
                titulo: '📋 REGLAS GENERALES',
                items: [
                    '🏷️ Tag del clan obligatorio',
                    '✅ Participación exclusiva de clanes registrados',
                    '📱 Modo transmisión: Prohibido',
                    '⏰ Tolerancia máxima de ingreso: 3 minutos',
                ],
            },
            {
                titulo: '⚙️ CONFIGURACIÓN DE SALA',
                items: [
                    '👥 20 escuadras',
                    '🗺️ Mapa: Isolated',
                    '❤️ Reanimación automática: Activada',
                    '∞ Balas infinitas: Activadas',
                    '⚡ Zona normal con 200 de energía',
                ],
            },
            {
                titulo: '🚫 TOTALMENTE PROHIBIDO',
                danger: true,
                items: [
                    'Uso de bugs, glitches o exploits',
                    'Uso de emuladores, macros o apps externas',
                    'Abusar de errores del mapa o zonas bug',
                    'Teaming (alianzas entre escuadras)',
                ],
            },
            {
                titulo: '🛡️ CONDUCTA Y DISCIPLINA',
                items: [
                    'Respeto absoluto entre jugadores',
                    'Cero tolerancia a toxicidad → 3 reportes = suspensión 1 semana',
                    'Prohibido reclamar durante la partida',
                    'Reclamos solo después de la sala, por privado al host',
                ],
            },
            {
                titulo: '📹 EVIDENCIAS Y REPORTES',
                items: [
                    '🎬 Video completo: 5 min antes y después del incidente',
                    '🆔 ID del jugador reportado',
                    '⏳ Minuto exacto del suceso',
                    '⏰ Límite: 60 minutos después de finalizar la sala',
                ],
            },
        ],
    },

    'zona-xtreme': {
        nombre: 'Zona Xtreme',
        logo: '/logos/Zona_Xtreme.jpeg',
        rankingKey: 'zxtreme',
        badge: '🕐 9:00 p.m.  •  Host: Tóxica',
        descripcion: 'Zona Xtreme lleva el Battle Royale de Call of Duty: Mobile al límite absoluto. En el mapa Isolated, 20 escuadras de 4 jugadores se lanzan en una batalla caótica y sin reglas suaves. Los movimientos son rápidos, los enfrentamientos son brutales y la zona no espera a nadie. Esta sala está diseñada para los jugadores más audaces, agresivos y explosivos de la comunidad. Si buscas adrenalina pura, Zona Xtreme es tu lugar.',
        features: [
            {
                titulo: '🎮 SOBRE ZONA XTREME',
                items: [
                    '🗺️ Mapa: Isolated — terreno abierto para el caos total',
                    '👥 20 escuadras de 4 jugadores',
                    '🚀 Ritmo extremo — combates desde el primer segundo',
                    '⚡ Zona tóxica acelerada — sin tiempo para esconderse',
                    '🎯 Solo el más agresivo y coordinado gana',
                    '📹 Sala transmitida en vivo por @LaToxica',
                ],
            },
            {
                titulo: '📋 REGLAS GENERALES',
                items: [
                    '🏷️ Tag del clan obligatorio',
                    '✅ Participación exclusiva de clanes registrados',
                    '📱 Modo transmisión: Prohibido',
                    '⏰ Tolerancia máxima de ingreso: 3 minutos',
                ],
            },
            {
                titulo: '⚙️ CONFIGURACIÓN DE SALA',
                items: [
                    '👥 20 escuadras',
                    '🗺️ Mapa: Isolated',
                    '❤️ Reanimación automática: Activada',
                    '∞ Balas infinitas: Activadas',
                    '⚡ Zona normal con 200 de energía',
                ],
            },
            {
                titulo: '🚫 TOTALMENTE PROHIBIDO',
                danger: true,
                items: [
                    'Uso de bugs, glitches o exploits',
                    'Uso de emuladores, macros o apps externas',
                    'Abusar de errores del mapa o zonas bug',
                    'Teaming (alianzas entre escuadras)',
                ],
            },
            {
                titulo: '🛡️ CONDUCTA Y DISCIPLINA',
                items: [
                    'Respeto absoluto entre jugadores',
                    'Cero tolerancia a toxicidad ➜ 3 reportes = suspensión 1 semana',
                    'Prohibido reclamar durante la partida',
                    'Reclamos solo después de la sala, por privado al host',
                ],
            },
            {
                titulo: '📹 EVIDENCIAS Y REPORTES',
                items: [
                    '🎬 Video completo: 5 min antes y después del incidente',
                    '🆔 ID del jugador reportado',
                    '⏳ Minuto exacto del suceso',
                    '⏰ Límite: 60 minutos después de finalizar la sala',
                ],
            },
        ],
    },

    'isla-exterminio': {
        nombre: 'Isla Exterminio',
        logo: '/logos/Isla_Exterminio.jpeg',
        rankingKey: 'islaexterminio',
        badge: '🕐 7:00 p.m.  •  Host: Sistema',
        descripcion: 'Isla Exterminio es la arena de batalla definitiva en Rebirth Island, donde la destrucción total es el único camino hacia la victoria. Con armas potentes y munición infinita, cada escuadrón tiene el poder para eliminar completamente a sus enemigos. En este mapa legendario, la estrategia y la precisión son cruciales: solo los clanes más implacables y coordinados lograrán el exterminio total de la competencia.',
        features: [
            {
                titulo: '🎮 SOBRE ISLA EXTERMINIO',
                items: [
                    '🗺️ Mapa: Rebirth Island — tierra de combate intenso',
                    '👥 Escuadras de 4 jugadores',
                    '🔥 Zona con cierre agresivo',
                    '⚠️ Sin respawn — cada muerte cuenta',
                    '🎯 Objetivo: eliminar todas las escuadras enemigas',
                    '💥 Sala de exterminio puro — máxima intensidad',
                ],
            },
            {
                titulo: '📋 REGLAS GENERALES',
                items: [
                    '🏷️ Tag del clan obligatorio',
                    '✅ Participación exclusiva de clanes registrados',
                    '📱 Modo transmisión: Prohibido',
                    '⏰ Tolerancia máxima de ingreso: 3 minutos',
                ],
            },
            {
                titulo: '⚙️ CONFIGURACIÓN DE SALA',
                items: [
                    '👥 20 escuadras',
                    '🗺️ Mapa: Rebirth Island',
                    '❤️ Reanimación automática: Activada',
                    '∞ Balas infinitas: Activadas',
                    '⚡ Zona agresiva con 150 de energía',
                ],
            },
            {
                titulo: '🚫 TOTALMENTE PROHIBIDO',
                danger: true,
                items: [
                    'Uso de bugs, glitches o exploits',
                    'Uso de emuladores, macros o apps externas',
                    'Abusar de errores del mapa o zonas bug',
                    'Teaming (alianzas entre escuadras)',
                ],
            },
            {
                titulo: '🛡️ CONDUCTA Y DISCIPLINA',
                items: [
                    'Respeto absoluto entre jugadores',
                    'Cero tolerancia a toxicidad → 3 reportes = suspensión 1 semana',
                    'Prohibido reclamar durante la partida',
                    'Reclamos solo después de la sala, por privado al host',
                ],
            },
            {
                titulo: '📹 EVIDENCIAS Y REPORTES',
                items: [
                    '🎬 Video completo: 5 min antes y después del incidente',
                    '🆔 ID del jugador reportado',
                    '⏳ Minuto exacto del suceso',
                    '⏰ Límite: 60 minutos después de finalizar la sala',
                ],
            },
        ],
    },
};

export default SALAS_INFO;