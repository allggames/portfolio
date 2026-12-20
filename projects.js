const portfolio ={
  "systems": [
    {
      "id": "host-menu",
      "brand": "HOST Posadas",
      "title": "Menú digital HOST",
      "summary": "El sitio que usan los clientes para consultar productos, personalizar su pedido, aprovechar descuentos y sumar puntos desde el celular.",
      "features": [
        "Catálogo interactivo, categorías, búsqueda e imágenes de productos",
        "Opcionales configurables, carrito y promociones",
        "Pedidos por WhatsApp con datos de entrega y medios de pago",
        "Registro de clientes, puntos, recompensas y canjes"
      ],
      "stack": [
        "HTML",
        "CSS",
        "JavaScript",
        "Supabase",
        "WhatsApp"
      ],
      "link": "https://allggames.github.io/host-menu/",
      "code": "https://github.com/allggames/host-menu",
      "kind": "Desarrollo web",
      "linkLabel": "Abrir menú digital"
    },
    {
      "id": "host-admin",
      "brand": "HOST Posadas",
      "title": "Administrador del menú HOST",
      "summary": "Panel privado para mantener actualizado el menú digital, organizar los pedidos y administrar el programa de fidelización sin editar el código.",
      "features": [
        "Alta, edición, eliminación y orden de productos y categorías",
        "Biblioteca de grupos de opcionales con límites mínimo y máximo",
        "Pedidos iniciados por WhatsApp, clientes, puntos y canjes",
        "Descuentos programados, banners y métricas de visitas"
      ],
      "stack": [
        "Supabase",
        "JavaScript",
        "CRUD",
        "Autenticación"
      ],
      "link": "https://allggames.github.io/host-menu/admin/",
      "code": "https://github.com/allggames/host-menu/tree/main/admin",
      "kind": "Panel privado",
      "description": "Panel de gestión del catálogo, clientes y fidelización.",
      "linkLabel": "Abrir administrador del menú",
      "private": true
    },
    {
      "id": "host-games-admin",
      "brand": "HOST Posadas",
      "title": "Administrador de juegos HOST",
      "summary": "Panel privado que centraliza la operación de Raspá y Ganá, la ruleta y el calendario de Adviento de HOST.",
      "features": [
        "Raspá y Ganá: búsqueda y verificación de códigos, premios pendientes, entregados y vencidos",
        "Ruleta: activación diaria, historial de participaciones y control de premios",
        "Navidad: activación del calendario, edición de premios por día y clientes que los reclamaron",
        "Control de canjes y seguimiento de resultados desde un único lugar"
      ],
      "stack": [
        "JavaScript",
        "Supabase",
        "Gestión de premios",
        "Autenticación"
      ],
      "link": "https://allggames.github.io/host-raspa-y-gana/admin/",
      "linkLabel": "Abrir administrador de juegos",
      "code": "https://github.com/allggames/host-raspa-y-gana/tree/main/admin",
      "kind": "Panel privado",
      "private": true
    },
    {
      "id": "publicas",
      "brand": "Club del Funk + Fraternidad Club",
      "title": "Portal de públicas y anticipadas",
      "summary": "Directorio web para encontrar y contactar a las públicas oficiales, con perfiles administrables conectados a una base de datos.",
      "features": [
        "Buscador responsive y acceso a Instagram y WhatsApp",
        "Administración con autenticación y control de permisos",
        "Alta, edición, eliminación y orden de perfiles",
        "Activación de perfiles y configuración del evento",
        "Registro de clics y totales de interacción por perfil"
      ],
      "stack": [
        "HTML",
        "CSS",
        "JavaScript",
        "Supabase",
        "REST API",
        "Auth"
      ],
      "link": "https://allggames.github.io/publicas-fiesta/",
      "code": "https://github.com/allggames/publicas-fiesta",
      "kind": "Desarrollo web",
      "linkLabel": "Abrir portal de públicas"
    },
    {
      "id": "host-crm",
      "brand": "HOST Posadas",
      "title": "CRM de conversaciones",
      "summary": "Prototipo de una herramienta para organizar la atención al cliente mediante embudos, etiquetas y notas internas.",
      "features": [
        "Vistas de chats y embudos Kanban",
        "Arrastre de conversaciones entre etapas",
        "Etiquetas persistentes y notas internas",
        "Interfaz de chat y gestión de clientes"
      ],
      "stack": [
        "UX/UI",
        "JavaScript",
        "Prototipo"
      ],
      "link": null,
      "code": null,
      "kind": "Prototipo"
    },
    {
      "id": "atenea-web",
      "brand": "Atenea",
      "title": "Atenea Web",
      "summary": "Prototipo de interfaz web conectado a Google Sheets.",
      "features": [
        "Interfaz de consulta y formularios",
        "Comunicación con una API mediante fetch",
        "Integración con Google Sheets"
      ],
      "stack": [
        "HTML",
        "JavaScript",
        "Google Sheets",
        "API"
      ],
      "link": null,
      "code": "https://github.com/allggames/atenea-web",
      "kind": "Prototipo"
    }
  ],
  "host_games": [
    {
      "title": "Raspá y ganá",
      "brand": "HOST",
      "summary": "Raspaditas digitales, códigos QR únicos, premios, vencimientos y canjes.",
      "code": "https://github.com/allggames/host-raspa-y-gana",
      "link": "https://allggames.github.io/host-raspa-y-gana/",
      "private": false,
      "preview": "assets/games/host-raspa-y-gana.jpg"
    },
    {
      "title": "Ruleta de premios",
      "brand": "HOST",
      "summary": "Animaciones, premios ponderados, participación diaria y gestión de resultados.",
      "code": null,
      "link": "https://allggames.github.io/ruletahost/",
      "private": true,
      "preview": "assets/host-wheel-1.jpg",
      "previewKind": "Arte de campaña"
    },
    {
      "title": "Calendario de Adviento",
      "brand": "HOST",
      "summary": "Calendario de 25 días con activación diaria y recuperación del premio.",
      "code": "https://github.com/allggames/navidad-host",
      "link": "https://allggames.github.io/navidad-host/",
      "private": false,
      "preview": "assets/games/navidad-host.jpg"
    },
    {
      "title": "Prode HOST",
      "brand": "HOST",
      "summary": "Formulario de predicción deportiva, validación de datos y envío a Google Sheets.",
      "code": "https://github.com/allggames/prodehost",
      "link": null,
      "private": false,
      "preview": "assets/games/prodehost.jpg"
    }
  ],
  "atenea_games": [
    {
      "title": "Raspá y ganá",
      "brand": "Atenea",
      "summary": "Cupón digital con interacción de raspado y pantalla inicial.",
      "code": null,
      "link": null,
      "private": true,
      "preview": "assets/games/atenea-raspa.jpg",
      "previewKind": "Arte de campaña"
    },
    {
      "title": "Ruleta de premios",
      "brand": "Atenea",
      "summary": "Ruleta interactiva, pantalla de carga y resultados.",
      "code": "https://github.com/allggames/ruletaat",
      "link": "https://allggames.github.io/ruletaat/",
      "private": false,
      "preview": "assets/games/ruletaat.jpg"
    },
    {
      "title": "Elegí una estrella",
      "brand": "Atenea",
      "summary": "Selección interactiva con cielo animado y pantalla de carga.",
      "code": "https://github.com/allggames/elegituestrellaat",
      "link": null,
      "private": false,
      "preview": "assets/games/elegituestrellaat.jpg"
    },
    {
      "title": "Duckat",
      "brand": "Atenea y afines",
      "summary": "Juego arcade de feria con blancos móviles y contador de puntuación.",
      "code": "https://github.com/allggames/duckat",
      "link": null,
      "private": false,
      "preview": "assets/games/duckat.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Spartan Glory",
      "brand": "Atenea y afines",
      "summary": "Juego de movimiento y obstáculos con canvas y estética espartana.",
      "code": "https://github.com/allggames/flappyspartan",
      "link": null,
      "private": false,
      "preview": "assets/games/flappyspartan.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Reserva de Cristal",
      "brand": "Atenea y afines",
      "summary": "Dinámica de selección de diamantes con efectos animados.",
      "code": "https://github.com/allggames/bovedadecristalagos",
      "link": null,
      "private": false,
      "preview": "assets/games/bovedadecristalagos.jpg"
    },
    {
      "title": "Huevos de Pascua",
      "brand": "Atenea",
      "summary": "Experiencia temática de selección interactiva.",
      "code": "https://github.com/allggames/ateneapascuas",
      "link": null,
      "private": false,
      "preview": "assets/games/ateneapascuas.jpg"
    },
    {
      "title": "Dados del Tesoro",
      "brand": "Atenea",
      "summary": "Dados interactivos y escenas 3D desarrolladas con Three.js.",
      "code": "https://github.com/allggames/dadosateneaagos",
      "link": null,
      "private": false,
      "preview": "assets/atenea-5.jpg",
      "previewKind": "Arte de campaña"
    },
    {
      "title": "Reserva de Campeones",
      "brand": "Atenea y afines",
      "summary": "Selección de pelotas con temática futbolística.",
      "code": "https://github.com/allggames/ballonagos",
      "link": null,
      "private": false,
      "preview": "assets/games/ballonagos.jpg"
    },
    {
      "title": "Prode Atenea",
      "brand": "Atenea",
      "summary": "Formulario de pronósticos con integración a Google Sheets.",
      "code": "https://github.com/allggames/prodeatenea",
      "link": null,
      "private": false,
      "preview": "assets/games/prodeatenea.jpg"
    },
    {
      "title": "Golpea al Topo",
      "brand": "Atenea",
      "summary": "Juego de reacción con puntuación y tiempo restante.",
      "code": "https://github.com/allggames/whackamole",
      "link": null,
      "private": false,
      "preview": "assets/games/whackamole.jpg"
    },
    {
      "title": "Laberinto del Tesoro",
      "brand": "Atenea",
      "summary": "Juego de laberinto con una interfaz adaptada a la temática.",
      "code": "https://github.com/allggames/laberintoatenea",
      "link": null,
      "private": false,
      "preview": "assets/games/laberintoatenea.jpg"
    },
    {
      "title": "Cofre de premios",
      "brand": "Atenea",
      "summary": "Flujo de ingreso de usuario y apertura animada de un cofre.",
      "code": "https://github.com/allggames/cofretemplo",
      "link": null,
      "private": false,
      "preview": "assets/games/cofretemplo.jpg",
      "previewKind": "Pantalla inicial"
    }
  ],
  "other_games": [
    {
      "title": "Tateti de la suerte",
      "brand": "Nexus / afines",
      "summary": "Partidas contra un oponente automático y marcador.",
      "code": "https://github.com/allggames/tateti",
      "link": null,
      "private": false,
      "preview": "assets/games/tateti.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Dado Fugitivo",
      "brand": "Spirita",
      "summary": "Desafío con dados y escenas tridimensionales.",
      "code": "https://github.com/allggames/encontraeldadoagos",
      "link": null,
      "private": false,
      "preview": "assets/games/encontraeldadoagos.jpg",
      "previewKind": "Pantalla inicial"
    },
    {
      "title": "Arcoíris de luces",
      "brand": "Experimento interactivo",
      "summary": "Guirnalda digital con elementos SVG interactivos.",
      "code": "https://github.com/allggames/lucesestrelladas",
      "link": null,
      "private": false,
      "preview": "assets/games/lucesestrelladas.jpg"
    },
    {
      "title": "Elegí una estrella",
      "brand": "Versión alternativa",
      "summary": "Selección de estrellas con canvas, efectos y animaciones.",
      "code": "https://github.com/allggames/elegituestrella",
      "link": null,
      "private": false,
      "preview": "assets/games/elegituestrella.jpg"
    },
    {
      "title": "Pascua",
      "brand": "Experiencia temática",
      "summary": "Proyecto HTML de la serie de experiencias de Pascua.",
      "code": "https://github.com/allggames/pascua",
      "link": null,
      "private": false,
      "preview": "assets/games/pascua.jpg"
    }
  ],
  "flyers": [
    {
      "brand": "HOST Posadas",
      "label": "Campañas y promociones",
      "images": [
        {
          "src": "assets/host-advent-1.jpg",
          "caption": "Calendario de Adviento",
          "w": 844,
          "h": 1500,
          "title": "Calendario de Adviento"
        },
        {
          "src": "assets/host-menu-1.jpg",
          "caption": "Lanzamiento · Menú digital",
          "w": 844,
          "h": 1500,
          "title": "Lanzamiento · Menú digital"
        }
      ]
    },
    {
      "brand": "Club del Funk",
      "label": "Eventos",
      "images": [
        {
          "src": "assets/cdf-campaigns-2.jpg",
          "caption": "Ibiza · Entradas",
          "w": 844,
          "h": 1500,
          "title": "Ibiza · Entradas"
        }
      ]
    },
    {
      "brand": "Atenea",
      "label": "Campañas",
      "images": [
        {
          "src": "assets/atenea-5.jpg",
          "caption": "Dados del Tesoro",
          "w": 844,
          "h": 1500,
          "title": "Dados del Tesoro"
        }
      ]
    }
  ],
  "design": [],
  "motion": []
};
