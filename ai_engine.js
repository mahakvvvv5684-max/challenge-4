// Advanced Generative AI Engine for StadiumIQ 2026
import AppState from './state.js';

class AdvancedAIEngine {
  constructor() {
    // Extensive stadium FAQ corpus for keyword-based retrieval
    this.knowledgeBase = [
      {
        keywords: ['food', 'eat', 'concession', 'halal', 'vegan', 'gluten', 'drink', 'beer', 'soda'],
        answer: {
          en: "🍕 **Concessions & Dietary Options**:\n• **Halal Options**: 'Green Pitch Eats' near Section 112 & Section 234.\n• **Vegan/Vegetarian**: 'Eco-Bite' at Gate A Plaza and Section 140.\n• **Gluten-Free**: Snacks available at all main 'Stadia Fuel' hubs.\n• **Alcohol Policy**: Beer sales end at the 75th minute. Hydration stations are free at all gate corridors.",
          es: "🍕 **Concesiones y Opciones Dietéticas**:\n• **Opciones Halal**: 'Green Pitch Eats' cerca de la Sección 112 y 234.\n• **Vegano/Vegetariano**: 'Eco-Bite' en la Plaza de la Puerta A y la Sección 140.\n• **Sin Gluten**: Snacks disponibles en los centros 'Stadia Fuel'.\n• **Venta de Alcohol**: Finaliza en el minuto 75. Estaciones de agua gratuitas en todas las puertas.",
          fr: "🍕 **Restauration et régimes spéciaux**:\n• **Options Halal** : 'Green Pitch Eats' près des Sections 112 & 234.\n• **Végétalien/Végétarien** : 'Eco-Bite' sur l'esplanade de la Porte A et Section 140.\n• **Sans Gluten** : Snacks disponibles dans tous les points 'Stadia Fuel'.\n• **Alcool** : Fin des ventes de bière à la 75e minute. Fontaines d'eau gratuites aux couloirs des portes."
        }
      },
      {
        keywords: ['restroom', 'bathroom', 'toilet', 'wc', 'ada', 'baby', 'changing'],
        answer: {
          en: "🚽 **Restroom Facilities**:\n• **Family & ADA Accessible**: Located near Sections 104, 118, 208, and 230. Equipped with automated door controls.\n• **Baby Changing Stations**: Available in all gender-neutral and family restrooms.\n• **General Restrooms**: Average queue times are currently under 3 minutes.",
          es: "🚽 **Servicios y Baños**:\n• **Familiares y Accesibles (ADA)**: Ubicados cerca de las Secciones 104, 118, 208 y 230. Con puertas automáticas.\n• **Cambiadores de Bebés**: Disponibles en todos los baños familiares.\n• **Tiempo de Espera**: Promedio menor a 3 minutos.",
          fr: "🚽 **Toilettes et sanitaires**:\n• **Famille & Accessibilité PMR** : Situés près des Sections 104, 118, 208 et 230. Portes automatiques.\n• **Tables à langer** : Disponibles dans toutes les toilettes familiales.\n• **File d'attente** : Temps d'attente moyen de moins de 3 minutes."
        }
      },
      {
        keywords: ['parking', 'rideshare', 'uber', 'lyft', 'taxi', 'lot', 'park', 'ev charger'],
        answer: {
          en: "🚗 **Parking & Rideshare Logistics**:\n• **Rideshare Zone (Uber/Lyft)**: Located exclusively at **Lot E (East Plaza)**. Follow green directional signs.\n• **EV Chargers**: 24 charging ports available in **Lot B (North Transit)**.\n• **Transit Alternative**: Taking the City Express Rail from Gate A is 15 minutes faster than rideshare pick-ups post-match.",
          es: "🚗 **Estacionamiento y Rideshare**:\n• **Zona de Rideshare (Uber/Lyft)**: Ubicada exclusivamente en el **Lote E (Plaza Este)**. Siga las señales verdes.\n• **Cargadores EV**: 24 puertos disponibles en el **Lote B (Tránsito Norte)**.\n• **Recomendación**: El Tren Expreso en la Puerta A es 15 minutos más rápido al finalizar el partido.",
          fr: "🚗 **Parking et Covoiturage**:\n• **Zone Uber/Lyft/Taxi** : Située exclusivement au **Parking E (Esplanade Est)**. Suivez les panneaux verts.\n• **Bornes de recharge VE** : 24 bornes actives au **Parking B (Terminal Nord)**.\n• **Alternative** : Le Train Express Urbain à la Porte A fait gagner 15 minutes par rapport aux taxis après le match."
        }
      },
      {
        keywords: ['bag', 'backpack', 'security', 'clear bag', 'camera', 'policy', 'prohibited', 'lockers'],
        answer: {
          en: "🎒 **Stadium Security & Bag Policy**:\n• **Clear Bag Policy**: Bags must be clear plastic, vinyl, or PVC, not exceeding 12\" x 6\" x 12\". Small clutch purses (4.5\" x 6.5\") are allowed.\n• **Prohibited Items**: Umbrellas, flags larger than 3'x5', professional cameras (lenses > 6 inches), laser pointers.\n• **Bag Lockers**: Mobile storage lockers are stationed outside Gates A and C ($10 fee).",
          es: "🎒 **Seguridad y Bolsos**:\n• **Bolsos Transparentes**: Se permiten bolsos de plástico transparente, vinilo o PVC de hasta 30x15x30 cm. Carteras pequeñas (11x16 cm) permitidas.\n• **Prohibido**: Paraguas, banderas de más de 90x150 cm, cámaras profesionales, punteros láser.\n• **Casilleros**: Disponibles fuera de las Puertas A y C por $10 USD.",
          fr: "🎒 **Sécurité et Politique des sacs**:\n• **Sacs transparents** : Autorisés en plastique transparent, vinyle ou PVC (max 30x15x30 cm). Petites pochettes de moins de 11x16 cm autorisées.\n• **Objets interdits** : Parapluies, drapeaux > 90x150 cm, appareils photo pro (objectif > 15 cm), pointeurs laser.\n• **Consignes** : Casiers mobiles disponibles à l'extérieur des Portes A et C (tarif 10$)."
        }
      },
      {
        keywords: ['ticket', 'scanner', 'lost', 'rfid', 'mobile', 'purchase', 'booth'],
        answer: {
          en: "🎫 **Ticketing Services**:\n• **Mobile Entry**: Please load tickets in your FIFA App before arriving. Stadium Wi-Fi ('FIFA_FREE_WIFI') is active at gates.\n• **Resolution Booths**: Ticket resolution windows are open at Gates A, B, and C for ID verification and replacement passes.",
          es: "🎫 **Servicios de Entradas**:\n• **Ingreso Móvil**: Cargue sus entradas en la App de la FIFA antes de llegar. Wi-Fi libre ('FIFA_FREE_WIFI') activo en accesos.\n• **Taquillas de Resolución**: Ventanillas activas en las Puertas A, B y C para verificación de identidad.",
          fr: "🎫 **Service Billetterie**:\n• **Accès Mobile** : Chargez vos billets dans l'app FIFA avant d'arriver. Wi-Fi public ('FIFA_FREE_WIFI') disponible aux entrées.\n• **Guichets Litiges** : Des guichets d'assistance sont ouverts aux Portes A, B et C pour vérification d'identité."
        }
      }
    ];

    // Language code mapping
    this.dictionary = {
      es: {
        welcome: "¡Bienvenido a StadiumIQ 2026! ¿Cómo puedo ayudarte hoy?",
        thinking: "Analizando datos de la Copa del Mundo en tiempo real...",
        error: "Lo siento, encontré un problema técnico al acceder a los datos."
      },
      fr: {
        welcome: "Bienvenue à StadiumIQ 2026 ! Comment puis-je vous aider aujourd'hui ?",
        thinking: "Analyse des données de la Coupe du Monde en temps réel...",
        error: "Désolé, j'ai rencontré un problème technique lors de l'accès aux données."
      },
      en: {
        welcome: "Welcome to StadiumIQ 2026! How can I assist you today?",
        thinking: "Analyzing live World Cup stadium feeds...",
        error: "Sorry, I encountered an error communicating with the stadium sensors."
      }
    };
  }

  /**
   * Advanced translation coordinator using grammatical dictionaries and templating
   */
  async translateBroadcast(text) {
    const textLower = text.toLowerCase();
    let es = text;
    let fr = text;

    // Advanced Regex Mapping for custom translations
    if (textLower.includes('delay') || textLower.includes('postponed')) {
      const match = textLower.match(/(\d+)\s*(?:minutes|mins|minute)/);
      const minutes = match ? match[1] : '15';
      es = `⏱️ Retraso del partido: el inicio se ha pospuesto ${minutes} minutos debido a condiciones climáticas severas. Por favor, manténgase en las zonas cubiertas.`;
      fr = `⏱️ Match retardé : le coup d'envoi est reporté de ${minutes} minutes en raison de conditions météorologiques graves. Veuillez vous abriter.`;
    } else if (textLower.includes('gate') && textLower.includes('closed')) {
      const gateMatch = textLower.match(/gate\s*([a-d])/i);
      const gateChar = gateMatch ? gateMatch[1].toUpperCase() : 'C';
      
      const targetGateMatch = textLower.match(/redirect\s*to\s*gate\s*([a-d])/i) || textLower.match(/use\s*gate\s*([a-d])/i);
      const targetGate = targetGateMatch ? targetGateMatch[1].toUpperCase() : (gateChar === 'C' ? 'D' : 'A');

      es = `🚪 Alerta de Puertas: La Puerta ${gateChar} se encuentra CERRADA temporalmente debido al flujo de la multitud. Por favor, rediríjase a la Puerta ${targetGate}.`;
      fr = `🚪 Alerte Entrées : La Porte ${gateChar} est temporairement FERMÉE en raison de l'affluence. Veuillez vous rediriger vers la Porte ${targetGate}.`;
    } else if (textLower.includes('shuttle') || textLower.includes('bus')) {
      es = "🚌 Tránsito: Autobuses lanzadera eléctricos hacia la terminal central saliendo cada 3 minutos desde el centro Este (Puerta B).";
      fr = "🚌 Transports : Les navettes électriques vers la gare centrale partent toutes les 3 minutes du pôle Est (Porte B).";
    } else if (textLower.includes('sustainability') || textLower.includes('recycle') || textLower.includes('point')) {
      es = "🌱 Desafío Verde: ¡Gane el doble de puntos de sostenibilidad hoy al reciclar sus vasos en los contenedores inteligentes!";
      fr = "🌱 Défi Vert : Doublez vos points de durabilité aujourd'hui en triant vos gobelets dans les bacs connectés !";
    } else {
      // Grammatical substitutions mapping for generic announcements
      es = text
        .replace(/attention:/gi, 'Atención:')
        .replace(/warning:/gi, 'Advertencia:')
        .replace(/please/gi, 'por favor')
        .replace(/is closed/gi, 'está cerrada')
        .replace(/is open/gi, 'está abierta')
        .replace(/due to/gi, 'debido a')
        .replace(/stadium/gi, 'estadio')
        .replace(/gate/gi, 'puerta')
        .replace(/section/gi, 'sección')
        .replace(/spill/gi, 'derrame')
        .replace(/clean/gi, 'limpiar')
        .replace(/in progress/gi, 'en progreso');
      
      fr = text
        .replace(/attention:/gi, 'Attention :')
        .replace(/warning:/gi, 'Alerte :')
        .replace(/please/gi, 'veuillez')
        .replace(/is closed/gi, 'est fermée')
        .replace(/is open/gi, 'est ouverte')
        .replace(/due to/gi, 'en raison de')
        .replace(/stadium/gi, 'stade')
        .replace(/gate/gi, 'porte')
        .replace(/section/gi, 'section')
        .replace(/spill/gi, 'déversement')
        .replace(/clean/gi, 'nettoyer')
        .replace(/in progress/gi, 'en cours');
    }

    return { en: text, es, fr };
  }

  /**
   * Character-by-character text stream generator
   */
  streamText(text, onChunk, onComplete, speed = 20) {
    let index = 0;
    const interval = setInterval(() => {
      if (index < text.length) {
        onChunk(text.slice(0, index + 1));
        index++;
      } else {
        clearInterval(interval);
        if (onComplete) onComplete();
      }
    }, speed);
    return interval;
  }

  /**
   * Multi-Agent Query Processing Pipeline
   */
  async processFanQuery(message) {
    const msg = message.toLowerCase();
    const thoughts = [];
    const toolsCalled = [];
    let responseText = '';

    // Detect language
    let lang = 'en';
    if (msg.includes('hola') || msg.includes('puerta') || msg.includes('gracias') || msg.includes('dónde') || msg.includes('donde') || msg.includes('comida')) {
      lang = 'es';
    } else if (msg.includes('bonjour') || msg.includes('porte') || msg.includes('merci') || msg.includes('où') || msg.includes('ou') || msg.includes('toilette')) {
      lang = 'fr';
    }

    // Agent Phase 1: Router Agent
    thoughts.push(`[Router Agent]: Active. Query: "${message}". Language: ${lang.toUpperCase()}.`);
    thoughts.push("[Router Agent]: Analyzing intent vectors... Mapping to Stadium Operations Ontology.");

    // Check FAQ Knowledge Base
    let faqMatch = null;
    for (const entry of this.knowledgeBase) {
      if (entry.keywords.some(kw => msg.includes(kw))) {
        faqMatch = entry;
        break;
      }
    }

    if (faqMatch) {
      // FAQ Match Flow
      thoughts.push("[Router Agent]: Intent matches Spectator Knowledge Base.");
      thoughts.push("[Enrichment Agent]: Retrieving knowledge schema vectors...");
      toolsCalled.push({ name: 'queryKnowledgeBase()', result: `Found match with keywords [${faqMatch.keywords.slice(0, 3).join(', ')}]` });
      responseText = faqMatch.answer[lang];
    } 
    else if (msg.includes('gate') || msg.includes('puerta') || msg.includes('porte') || msg.includes('crowd') || msg.includes('line') || msg.includes('cola') || msg.includes('attente') || msg.includes('queue')) {
      // Live Gate Query Flow
      thoughts.push("[Router Agent]: Intent detected: Live Crowd Flow query.");
      thoughts.push("[Enrichment Agent]: Querying MetLife Stadium IoT gate sensors...");
      
      const gates = AppState.state.gates;
      toolsCalled.push({ name: 'getLiveGateSensors()', result: JSON.stringify(gates) });

      thoughts.push("[Enrichment Agent]: Parsing gate capacity metrics & ingress bottlenecks.");

      if (lang === 'es') {
        responseText = "🤖 **Asistente de Puertas StadiumIQ**:\nHe verificado los sensores del estadio en tiempo real:\n";
        Object.keys(gates).forEach(k => {
          const g = gates[k];
          const status = g.status === 'open' ? 'Abierta' : '🚫 CERRADA';
          let congestion = 'Baja (espera <5m) 🟢';
          if (g.congestion === 'medium') congestion = 'Media (espera 10-15m) 🟡';
          if (g.congestion === 'high') congestion = 'ALTA (espera >25m) 🔴';
          responseText += `• **${g.name}**: ${status} — Cola: ${congestion}\n`;
        });
        responseText += "\n**Recomendación de Tránsito**: Evite la Puerta B por congestión de salida. Utilice la **Puerta A** o **Puerta D** para un egreso óptimo.";
      } else if (lang === 'fr') {
        responseText = "🤖 **Assistant Portes StadiumIQ**:\nVoici l'état des entrées d'après nos capteurs connectés :\n";
        Object.keys(gates).forEach(k => {
          const g = gates[k];
          const status = g.status === 'open' ? 'Ouverte' : '🚫 FERMÉE';
          let congestion = 'Faible (attente <5m) 🟢';
          if (g.congestion === 'medium') congestion = 'Moyenne (attente 10-15m) 🟡';
          if (g.congestion === 'high') congestion = 'ÉLEVÉE (attente >25m) 🔴';
          responseText += `• **${g.name}** : ${status} — Attente : ${congestion}\n`;
        });
        responseText += "\n**Conseil d'itinéraire** : Évitez la Porte B actuellement saturée. Privilégiez la **Porte A** ou la **Porte D**.";
      } else {
        responseText = "🤖 **StadiumIQ Gate Assistant**:\nI have polled the stadium IoT ingress gates. Current readings:\n";
        Object.keys(gates).forEach(k => {
          const g = gates[k];
          const status = g.status === 'open' ? 'Open' : '🚫 CLOSED';
          let congestion = 'Low (<5m queue) 🟢';
          if (g.congestion === 'medium') congestion = 'Medium (10-15m queue) 🟡';
          if (g.congestion === 'high') congestion = 'HIGH (25m+ bottleneck) 🔴';
          responseText += `• **${g.name}**: ${status} — Queue is ${congestion}\n`;
        });
        responseText += "\n**Routing Suggestion**: Gate B is congested. We recommend rerouting to **Gate A (North Transit Hub)** or **Gate D (West Parking Loop)** which are operating smoothly.";
      }
    } 
    else if (msg.includes('wheelchair') || msg.includes('disabled') || msg.includes('accessibility') || msg.includes('silla de ruedas') || msg.includes('fauteuil') || msg.includes('mobility')) {
      // Accessibility Services Flow
      thoughts.push("[Router Agent]: Intent detected: Accessibility Accommodation.");
      thoughts.push("[Enrichment Agent]: Dispatching accessibility logistics module...");
      toolsCalled.push({ name: 'checkGuestServicesActive()', result: 'All Assist Stations operational' });

      if (lang === 'es') {
        responseText = "♿ **Asistencia de Accesibilidad**:\nOfrecemos asistencia completa en MetLife Stadium:\n• **Escoltas en Silla de Ruedas**: Disponibles sin costo en cualquier puerta principal de ingreso.\n• **Asientos Accesibles**: Si necesita reubicación de su boleto, acuda a Atención al Cliente en la Sección 118.\n\n¿Desea que envíe un voluntario con silla de ruedas a su ubicación actual? Indíquelo en el formulario de incidentes de arriba.";
      } else if (lang === 'fr') {
        responseText = "♿ **Services d'Accessibilité PMR**:\nLe stade propose les aménagements suivants :\n• **Accompagnement en fauteuil roulant** : Service gratuit disponible à chaque porte d'entrée.\n• **Placement adapté** : Si votre billet nécessite un replacement, rendez-vous au guichet d'accueil Section 118.\n\nSouhaitez-vous que je demande à un bénévole de venir vous assister avec un fauteuil roulant ?";
      } else {
        responseText = "♿ **Accessibility Assistance**:\nMetLife Stadium provides comprehensive services:\n• **Wheelchair Escorts**: Free wheelchair escort service is available at all perimeter entry gates. Ask any staff member.\n• **ADA Relocation**: If you need to relocate your seats due to mobility constraints, visit Guest Services at Section 118.\n\n**Action**: You can directly request a wheelchair dispatch to your location by selecting the 'Accessibility Assistance' category in the form above.";
      }
    } 
    else if (msg.includes('sustainability') || msg.includes('recycle') || msg.includes('point') || msg.includes('green') || msg.includes('reciclar') || msg.includes('puntos') || msg.includes('déchet') || msg.includes('tri')) {
      // Sustainability Flow
      thoughts.push("[Router Agent]: Intent detected: Green Tournament & Gamification.");
      thoughts.push("[Enrichment Agent]: Pulling user loyalty profile from state database...");
      
      const pts = AppState.state.sustainabilityPoints;
      toolsCalled.push({ name: 'fetchUserSustainabilityProfile()', result: `User points: ${pts}` });

      if (lang === 'es') {
        responseText = `🌱 **Campeonato Sostenible FIFA**:\n¡Gracias por ser un aficionado verde! Tu saldo actual es de **${pts} Puntos Ecológicos**.\n\n**¿Cómo ganar más?**:\n• Recicle botellas de aluminio (+20 pts)\n• Compostar bandejas de comida (+20 pts)\n• Utilizar transporte público ecológico (+30 pts)\n\nCanjee sus puntos en tiendas oficiales de la FIFA en el estadio para obtener un 15% de descuento en mercadería.`;
      } else if (lang === 'fr') {
        responseText = `🌱 **Défi Durabilité FIFA 2026**:\nMerci pour votre engagement écologique ! Vous avez accumulé **${pts} Points Verts**.\n\n**Actions disponibles** :\n• Trier les canettes en aluminium (+20 pts)\n• Composter les emballages biodégradables (+20 pts)\n• Utiliser les navettes électriques (+30 pts)\n\nÉchangez vos points contre des coupons de réduction dans les boutiques officielles FIFA !`;
      } else {
        responseText = `🌱 **FIFA Green Stadium Challenge**:\nThank you for supporting our zero-waste initiative! You have **${pts} Sustainability Points**.\n\n**Open Actions**:\n• Recycle an aluminum bottle (+20 pts)\n• Compost your organic food carton (+20 pts)\n• Log electric transit ride (+30 pts)\n\nScan the QR code at smart recycling bins to log actions. Points can be redeemed for official food discount vouchers.`;
      }
    } 
    else if (msg.includes('weather') || msg.includes('rain') || msg.includes('temp') || msg.includes('clima') || msg.includes('lluvia') || msg.includes('pluie') || msg.includes('météo')) {
      // Live Weather Sensor simulation
      thoughts.push("[Router Agent]: Intent detected: Environmental/Weather Check.");
      thoughts.push("[Enrichment Agent]: Calling Stadium Meteorological Station API...");
      toolsCalled.push({ name: 'getStadiumMicroclimate()', result: 'Temp: 24°C, Humidity: 62%, Precipitation: 10% chance' });

      if (lang === 'es') {
        responseText = "🌤️ **Informe del Clima en el Estadio**:\n• **Temperatura**: 24°C con brisa ligera.\n• **Precipitación**: 10% de probabilidad de lluvia ligera en las próximas 2 horas. El techo retráctil permanecerá abierto.\n• **Recomendación**: Se recomienda protector solar para las secciones superiores expuestas.";
      } else if (lang === 'fr') {
        responseText = "🌤️ **Microclimat du Stade**:\n• **Température** : 24°C, vent léger.\n• **Précipitations** : 10% de chances d'averse. Le toit rétractable reste ouvert.\n• **Conseil** : Lunettes de soleil et crème solaire recommandées pour les gradins supérieurs.";
      } else {
        responseText = "🌤️ **Live Stadium Weather Report**:\n• **Temperature**: 24°C (75°F) with light crosswinds.\n• **Precipitation**: 10% chance of showers. Retractable roof is open.\n• **Spectator Advice**: Upper deck seating sections will have direct sun exposure. Sunscreen stations are located near all medical pods.";
      }
    } 
    else {
      // General Conversational Agent
      thoughts.push("[Router Agent]: Intent unrecognized. Invoking General Assistant Agent.");
      thoughts.push("[Enrichment Agent]: Accessing general World Cup prompt vectors...");
      toolsCalled.push({ name: 'getConversationalFallback()', result: 'Prompt ok' });

      if (lang === 'es') {
        responseText = "👋 ¡Hola! Soy tu asistente inteligente StadiumIQ para la Copa del Mundo 2026.\n\nPuedo ayudarte con:\n• 🚪 Estado de colas y puertas de acceso.\n• 🚌 Horarios de transporte público y rideshare.\n• ♿ Servicios de accesibilidad.\n• 🌱 Cómo acumular puntos de reciclaje.\n• 🧹 Reportar problemas al personal del estadio.\n\n¿Qué información necesitas?";
      } else if (lang === 'fr') {
        responseText = "👋 Bonjour ! Je suis votre assistant connecté StadiumIQ pour la Coupe du Monde 2026.\n\nJe suis à votre service pour :\n• 🚪 Connaître l'attente aux entrées.\n• 🚌 Vous guider dans les transports (navettes, trains).\n• ♿ Vous assister pour l'accessibilité PMR.\n• 🌱 Suivre votre score de tri écologique.\n• 🧹 Signaler un incident technique ou de propreté.\n\nComment puis-je vous aider ?";
      } else {
        responseText = "👋 Welcome! I am your StadiumIQ Smart Assistant for the FIFA World Cup 2026.\n\nI am configured to provide real-time updates regarding:\n• 🚪 Ingress gate congestion and queues.\n• 🚌 Transit shuttles, trains, and Lot E rideshares.\n• ♿ Accessibility wheelchair escorts and services.\n• 🌱 Earning points in our Green Stadium Challenge.\n• ⚠️ Reporting maintenance, safety, or cleaning issues directly to stadium staff.\n\nWhat would you like to check?";
      }
    }

    // Agent Phase 3: Synthesis Agent
    thoughts.push(`[Synthesis Agent]: Response drafted. Total words: ${responseText.split(' ').length}. Formatting markdown structures.`);

    return { thoughts, response: responseText, tools: toolsCalled };
  }

  /**
   * Generates a rigorous, structured SOP Response Plan for stadium Operators
   */
  generateOperatorCopilotPlan(incident) {
    const { title, description, category, severity, section, timestamp } = incident;
    const text = (title + ' ' + description).toLowerCase();

    // Set SOP details based on classification
    let threatLevel = 'Green';
    let sopCode = 'FIFA-SOP-GEN-01';
    let radioChannel = 'Channel 1 (Steward Ops)';
    let etr = '15 minutes';
    let immediateActions = [];
    let severityAssessment = '';
    let dispatchTeam = '';
    let suggestedBroadcast = '';

    if (category === 'Safety' || severity === 'critical' || text.includes('backpack') || text.includes('suspicious') || text.includes('fight') || text.includes('fire') || text.includes('hurt')) {
      threatLevel = severity === 'critical' ? 'Red' : 'Orange';
      sopCode = 'FIFA-SOP-SEC-09 (Critical Security Threat)';
      radioChannel = 'Channel 9 (Security & Police Liaison)';
      etr = '4 minutes';
      dispatchTeam = "Tactical Security Unit & Field Stewards";
      severityAssessment = "Potential safety hazard reported. Triggering security cordon, camera tracking review, and police dispatcher coordination.";
      immediateActions = [
        "Instruct local section steward to establish a 10-meter perimeter cordon around the reported location.",
        "Request stadium control room to pivot high-definition pan-tilt-zoom CCTV cameras onto the section coordinates.",
        "Dispatch Security Unit Alpha (equipped with radio and mobile scanner) to investigate directly.",
        "Inform local law enforcement liaison of alert status and dispatch timestamp.",
        "Check off all steps to confirm area is safe and secure before resolution."
      ];
      suggestedBroadcast = `Security Notice: Security stewards are investigating a report in ${section}. Please cooperate with event staff.`;
    } 
    else if (category === 'Janitorial' || text.includes('spill') || text.includes('water') || text.includes('slippery') || text.includes('trash') || text.includes('clean')) {
      threatLevel = 'Yellow';
      sopCode = 'FIFA-SOP-SAN-04 (Slip & Fall Hazard Control)';
      radioChannel = 'Channel 3 (Facilities & Janitorial)';
      etr = '8 minutes';
      dispatchTeam = "Facilities Cleaning Crew - Zone B";
      severityAssessment = "Liquid spill in a high-traffic pedestrian walkway. Moderate risk of spectator slip-and-fall injury and liability.";
      immediateActions = [
        "Dispatch nearest janitor equipped with 'Caution: Wet Floor' warning boards.",
        "Instruct the sector coordinator to temporarily divert spectator foot traffic around the corridor section.",
        "Apply rapid absorption powder to dry the liquid spill.",
        "Mop and clean any sticky residue to prevent further hazard.",
        "Verify area is dry and clear the pedestrian warning boards."
      ];
      suggestedBroadcast = `Attention: Maintenance staff are cleaning a spill near ${section}. Please watch your step.`;
    } 
    else if (category === 'Accessibility' || text.includes('wheelchair') || text.includes('assist') || text.includes('mobility')) {
      threatLevel = 'Green';
      sopCode = 'FIFA-SOP-ACC-02 (Spectator Mobility Assistance)';
      radioChannel = 'Channel 5 (Guest Services & Volunteers)';
      etr = '10 minutes';
      dispatchTeam = "Guest Services & Volunteer Mobilizers";
      severityAssessment = "Standard mobility assistance request under FIFA accessibility rules. High priority for inclusive guest relations.";
      immediateActions = [
        "Identify nearest volunteer equipped with a Guest Services transit wheelchair.",
        "Instruct the volunteer to meet the spectator at the designated section/gate entry node.",
        "Validate spectator ticket details and carefully escort them to their accessible seat tier.",
        "Register transit event in the Guest Services ledger and log wheelchair release.",
        "Confirm spectator is safely seated and volunteer is cleared for re-assignment."
      ];
      suggestedBroadcast = `Support staff dispatched to assist fans with mobility needs in ${section}.`;
    } 
    else if (category === 'Crowd Control' || text.includes('bottleneck') || text.includes('crowd') || text.includes('closed') || text.includes('line')) {
      threatLevel = 'Orange';
      sopCode = 'FIFA-SOP-CRD-03 (Gate Congestion & Pedestrian Safety)';
      radioChannel = 'Channel 2 (Crowd Control Operations)';
      etr = '12 minutes';
      dispatchTeam = "Gate Flow Safety Managers & Traffic Stewards";
      severityAssessment = "Heavy ingress/egress bottleneck. High density could exceed safe safety tolerances (3 spectators/sqm).";
      immediateActions = [
        "Review camera feeds at the gate and verify tickets-per-minute scanning speeds.",
        "Deploy additional volunteers with megaphones to direct fans toward lighter adjacent lanes.",
        "Adjust perimeter queue barriers to distribute crowd pressure evenly.",
        "Trigger digital signage announcements directing spectators to alternative entrances.",
        "Confirm crowd density drops to normal operational parameters."
      ];
      suggestedBroadcast = `Crowd Notice: Gate B is heavily congested. For faster entry, please reroute to Gate A or Gate D.`;
    } 
    else {
      // Technical / General
      threatLevel = 'Yellow';
      sopCode = 'FIFA-SOP-ENG-08 (Ticketing Systems & Hardware)';
      radioChannel = 'Channel 4 (IT Support & Technical)';
      etr = '15 minutes';
      dispatchTeam = "Field IT Engineering Team";
      severityAssessment = "Hardware scanning or technical malfunction. Can trigger secondary crowd backups if not resolved quickly.";
      immediateActions = [
        "Dispatch technical support engineer with diagnostics kit to the gate console.",
        "Instruct lane stewards to switch to manual barcode scanning via hand-held devices to maintain flow.",
        "Perform hardware reboot and check server network connection protocols.",
        "Verify scanner is operating and validating passes correctly.",
        "Notify operations supervisor that the scanner lane is fully operational."
      ];
      suggestedBroadcast = `System Notice: IT support teams are optimizing entry ticket scanners. We appreciate your patience.`;
    }

    return {
      threatLevel,
      sopCode,
      radioChannel,
      etr,
      dispatchTeam,
      severityAssessment,
      immediateActions,
      suggestedBroadcast
    };
  }
}

const AI = new AdvancedAIEngine();
window.AI = AI; // Attach to window for global access
export default AI;
