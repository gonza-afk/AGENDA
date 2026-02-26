/*
  Agenda de contactos - lógica principal.
  Este script controla CRUD, tema claro/oscuro, validaciones por país y alertas SweetAlert2.
*/

document.addEventListener("DOMContentLoaded", () => {
  // Referencias a elementos del DOM para formularios, listado y controles globales.
  const form = document.getElementById("contactForm");
  const formTitle = document.getElementById("formTitle");
  const formHint = document.getElementById("formHint");
  const submitButton = document.getElementById("submitButton");
  const cancelEditButton = document.getElementById("cancelEditButton");
  const themeToggle = document.getElementById("themeToggle");

  const nombreInput = document.getElementById("nombre");
  const apellidoInput = document.getElementById("apellido");
  const paisInput = document.getElementById("pais");
  const telefonoInput = document.getElementById("telefono");
  const phoneHelp = document.getElementById("phoneHelp");
  const correoInput = document.getElementById("correo");
  const empresaInput = document.getElementById("empresa");
  const cargoInput = document.getElementById("cargo");
  const ciudadInput = document.getElementById("ciudad");
  const zonaInput = document.getElementById("zona");
  const direccionInput = document.getElementById("direccion");
  const notasInput = document.getElementById("notas");

  const list = document.getElementById("contactList");
  const emptyState = document.getElementById("emptyState");
  const contactCount = document.getElementById("contactCount");
  const searchInput = document.getElementById("searchInput");

  // Catálogo internacional de países (incluye Guatemala de forma obligatoria).
  // Para países sin regla especial, se usa 10 dígitos telefónicos por defecto.
  const COUNTRY_CATALOG = [
    { code: "AF", label: "Afganistán", dialCode: "+93" },
    { code: "AL", label: "Albania", dialCode: "+355" },
    { code: "DE", label: "Alemania", dialCode: "+49" },
    { code: "AD", label: "Andorra", dialCode: "+376" },
    { code: "AO", label: "Angola", dialCode: "+244" },
    { code: "AG", label: "Antigua y Barbuda", dialCode: "+1" },
    { code: "SA", label: "Arabia Saudita", dialCode: "+966" },
    { code: "DZ", label: "Argelia", dialCode: "+213" },
    { code: "AR", label: "Argentina", dialCode: "+54" },
    { code: "AM", label: "Armenia", dialCode: "+374" },
    { code: "AU", label: "Australia", dialCode: "+61" },
    { code: "AT", label: "Austria", dialCode: "+43" },
    { code: "AZ", label: "Azerbaiyán", dialCode: "+994" },
    { code: "BS", label: "Bahamas", dialCode: "+1" },
    { code: "BH", label: "Baréin", dialCode: "+973" },
    { code: "BD", label: "Bangladés", dialCode: "+880" },
    { code: "BB", label: "Barbados", dialCode: "+1" },
    { code: "BE", label: "Bélgica", dialCode: "+32" },
    { code: "BZ", label: "Belice", dialCode: "+501" },
    { code: "BJ", label: "Benín", dialCode: "+229" },
    { code: "BY", label: "Bielorrusia", dialCode: "+375" },
    { code: "BO", label: "Bolivia", dialCode: "+591" },
    { code: "BA", label: "Bosnia y Herzegovina", dialCode: "+387" },
    { code: "BW", label: "Botsuana", dialCode: "+267" },
    { code: "BR", label: "Brasil", dialCode: "+55" },
    { code: "BN", label: "Brunéi", dialCode: "+673" },
    { code: "BG", label: "Bulgaria", dialCode: "+359" },
    { code: "BF", label: "Burkina Faso", dialCode: "+226" },
    { code: "BI", label: "Burundi", dialCode: "+257" },
    { code: "BT", label: "Bután", dialCode: "+975" },
    { code: "CV", label: "Cabo Verde", dialCode: "+238" },
    { code: "KH", label: "Camboya", dialCode: "+855" },
    { code: "CM", label: "Camerún", dialCode: "+237" },
    { code: "CA", label: "Canadá", dialCode: "+1" },
    { code: "QA", label: "Catar", dialCode: "+974" },
    { code: "TD", label: "Chad", dialCode: "+235" },
    { code: "CL", label: "Chile", dialCode: "+56" },
    { code: "CN", label: "China", dialCode: "+86" },
    { code: "CY", label: "Chipre", dialCode: "+357" },
    { code: "CO", label: "Colombia", dialCode: "+57" },
    { code: "KM", label: "Comoras", dialCode: "+269" },
    { code: "CG", label: "Congo", dialCode: "+242" },
    { code: "CD", label: "Congo (R. D.)", dialCode: "+243" },
    { code: "KP", label: "Corea del Norte", dialCode: "+850" },
    { code: "KR", label: "Corea del Sur", dialCode: "+82" },
    { code: "CR", label: "Costa Rica", dialCode: "+506" },
    { code: "CI", label: "Costa de Marfil", dialCode: "+225" },
    { code: "HR", label: "Croacia", dialCode: "+385" },
    { code: "CU", label: "Cuba", dialCode: "+53" },
    { code: "DK", label: "Dinamarca", dialCode: "+45" },
    { code: "DM", label: "Dominica", dialCode: "+1" },
    { code: "EC", label: "Ecuador", dialCode: "+593" },
    { code: "EG", label: "Egipto", dialCode: "+20" },
    { code: "SV", label: "El Salvador", dialCode: "+503" },
    { code: "AE", label: "Emiratos Árabes Unidos", dialCode: "+971" },
    { code: "ER", label: "Eritrea", dialCode: "+291" },
    { code: "SK", label: "Eslovaquia", dialCode: "+421" },
    { code: "SI", label: "Eslovenia", dialCode: "+386" },
    { code: "ES", label: "España", dialCode: "+34" },
    { code: "US", label: "Estados Unidos", dialCode: "+1" },
    { code: "EE", label: "Estonia", dialCode: "+372" },
    { code: "SZ", label: "Esuatini", dialCode: "+268" },
    { code: "ET", label: "Etiopía", dialCode: "+251" },
    { code: "PH", label: "Filipinas", dialCode: "+63" },
    { code: "FI", label: "Finlandia", dialCode: "+358" },
    { code: "FJ", label: "Fiyi", dialCode: "+679" },
    { code: "FR", label: "Francia", dialCode: "+33" },
    { code: "GA", label: "Gabón", dialCode: "+241" },
    { code: "GM", label: "Gambia", dialCode: "+220" },
    { code: "GE", label: "Georgia", dialCode: "+995" },
    { code: "GH", label: "Ghana", dialCode: "+233" },
    { code: "GD", label: "Granada", dialCode: "+1" },
    { code: "GR", label: "Grecia", dialCode: "+30" },
    { code: "GT", label: "Guatemala", dialCode: "+502" },
    { code: "GN", label: "Guinea", dialCode: "+224" },
    { code: "GQ", label: "Guinea Ecuatorial", dialCode: "+240" },
    { code: "GW", label: "Guinea-Bisáu", dialCode: "+245" },
    { code: "GY", label: "Guyana", dialCode: "+592" },
    { code: "HT", label: "Haití", dialCode: "+509" },
    { code: "HN", label: "Honduras", dialCode: "+504" },
    { code: "HU", label: "Hungría", dialCode: "+36" },
    { code: "IN", label: "India", dialCode: "+91" },
    { code: "ID", label: "Indonesia", dialCode: "+62" },
    { code: "IQ", label: "Irak", dialCode: "+964" },
    { code: "IR", label: "Irán", dialCode: "+98" },
    { code: "IE", label: "Irlanda", dialCode: "+353" },
    { code: "IS", label: "Islandia", dialCode: "+354" },
    { code: "IL", label: "Israel", dialCode: "+972" },
    { code: "IT", label: "Italia", dialCode: "+39" },
    { code: "JM", label: "Jamaica", dialCode: "+1" },
    { code: "JP", label: "Japón", dialCode: "+81" },
    { code: "JO", label: "Jordania", dialCode: "+962" },
    { code: "KZ", label: "Kazajistán", dialCode: "+7" },
    { code: "KE", label: "Kenia", dialCode: "+254" },
    { code: "KG", label: "Kirguistán", dialCode: "+996" },
    { code: "KI", label: "Kiribati", dialCode: "+686" },
    { code: "KW", label: "Kuwait", dialCode: "+965" },
    { code: "LA", label: "Laos", dialCode: "+856" },
    { code: "LS", label: "Lesoto", dialCode: "+266" },
    { code: "LV", label: "Letonia", dialCode: "+371" },
    { code: "LB", label: "Líbano", dialCode: "+961" },
    { code: "LR", label: "Liberia", dialCode: "+231" },
    { code: "LY", label: "Libia", dialCode: "+218" },
    { code: "LI", label: "Liechtenstein", dialCode: "+423" },
    { code: "LT", label: "Lituania", dialCode: "+370" },
    { code: "LU", label: "Luxemburgo", dialCode: "+352" },
    { code: "MG", label: "Madagascar", dialCode: "+261" },
    { code: "MY", label: "Malasia", dialCode: "+60" },
    { code: "MW", label: "Malaui", dialCode: "+265" },
    { code: "MV", label: "Maldivas", dialCode: "+960" },
    { code: "ML", label: "Malí", dialCode: "+223" },
    { code: "MT", label: "Malta", dialCode: "+356" },
    { code: "MA", label: "Marruecos", dialCode: "+212" },
    { code: "MH", label: "Islas Marshall", dialCode: "+692" },
    { code: "MU", label: "Mauricio", dialCode: "+230" },
    { code: "MR", label: "Mauritania", dialCode: "+222" },
    { code: "MX", label: "México", dialCode: "+52" },
    { code: "FM", label: "Micronesia", dialCode: "+691" },
    { code: "MD", label: "Moldavia", dialCode: "+373" },
    { code: "MC", label: "Mónaco", dialCode: "+377" },
    { code: "MN", label: "Mongolia", dialCode: "+976" },
    { code: "ME", label: "Montenegro", dialCode: "+382" },
    { code: "MZ", label: "Mozambique", dialCode: "+258" },
    { code: "MM", label: "Myanmar", dialCode: "+95" },
    { code: "NA", label: "Namibia", dialCode: "+264" },
    { code: "NR", label: "Nauru", dialCode: "+674" },
    { code: "NP", label: "Nepal", dialCode: "+977" },
    { code: "NI", label: "Nicaragua", dialCode: "+505" },
    { code: "NE", label: "Níger", dialCode: "+227" },
    { code: "NG", label: "Nigeria", dialCode: "+234" },
    { code: "NO", label: "Noruega", dialCode: "+47" },
    { code: "NZ", label: "Nueva Zelanda", dialCode: "+64" },
    { code: "OM", label: "Omán", dialCode: "+968" },
    { code: "NL", label: "Países Bajos", dialCode: "+31" },
    { code: "PK", label: "Pakistán", dialCode: "+92" },
    { code: "PW", label: "Palaos", dialCode: "+680" },
    { code: "PA", label: "Panamá", dialCode: "+507" },
    { code: "PG", label: "Papúa Nueva Guinea", dialCode: "+675" },
    { code: "PY", label: "Paraguay", dialCode: "+595" },
    { code: "PE", label: "Perú", dialCode: "+51" },
    { code: "PL", label: "Polonia", dialCode: "+48" },
    { code: "PT", label: "Portugal", dialCode: "+351" },
    { code: "GB", label: "Reino Unido", dialCode: "+44" },
    { code: "CF", label: "República Centroafricana", dialCode: "+236" },
    { code: "CZ", label: "República Checa", dialCode: "+420" },
    { code: "DO", label: "República Dominicana", dialCode: "+1" },
    { code: "MK", label: "Macedonia del Norte", dialCode: "+389" },
    { code: "RW", label: "Ruanda", dialCode: "+250" },
    { code: "RO", label: "Rumania", dialCode: "+40" },
    { code: "RU", label: "Rusia", dialCode: "+7" },
    { code: "WS", label: "Samoa", dialCode: "+685" },
    { code: "KN", label: "San Cristóbal y Nieves", dialCode: "+1" },
    { code: "SM", label: "San Marino", dialCode: "+378" },
    { code: "VC", label: "San Vicente y las Granadinas", dialCode: "+1" },
    { code: "LC", label: "Santa Lucía", dialCode: "+1" },
    { code: "ST", label: "Santo Tomé y Príncipe", dialCode: "+239" },
    { code: "SN", label: "Senegal", dialCode: "+221" },
    { code: "RS", label: "Serbia", dialCode: "+381" },
    { code: "SC", label: "Seychelles", dialCode: "+248" },
    { code: "SL", label: "Sierra Leona", dialCode: "+232" },
    { code: "SG", label: "Singapur", dialCode: "+65" },
    { code: "SY", label: "Siria", dialCode: "+963" },
    { code: "SO", label: "Somalia", dialCode: "+252" },
    { code: "LK", label: "Sri Lanka", dialCode: "+94" },
    { code: "ZA", label: "Sudáfrica", dialCode: "+27" },
    { code: "SD", label: "Sudán", dialCode: "+249" },
    { code: "SS", label: "Sudán del Sur", dialCode: "+211" },
    { code: "SE", label: "Suecia", dialCode: "+46" },
    { code: "CH", label: "Suiza", dialCode: "+41" },
    { code: "SR", label: "Surinam", dialCode: "+597" },
    { code: "TH", label: "Tailandia", dialCode: "+66" },
    { code: "TW", label: "Taiwán", dialCode: "+886" },
    { code: "TZ", label: "Tanzania", dialCode: "+255" },
    { code: "TJ", label: "Tayikistán", dialCode: "+992" },
    { code: "TL", label: "Timor Oriental", dialCode: "+670" },
    { code: "TG", label: "Togo", dialCode: "+228" },
    { code: "TO", label: "Tonga", dialCode: "+676" },
    { code: "TT", label: "Trinidad y Tobago", dialCode: "+1" },
    { code: "TN", label: "Túnez", dialCode: "+216" },
    { code: "TM", label: "Turkmenistán", dialCode: "+993" },
    { code: "TR", label: "Turquía", dialCode: "+90" },
    { code: "TV", label: "Tuvalu", dialCode: "+688" },
    { code: "UA", label: "Ucrania", dialCode: "+380" },
    { code: "UG", label: "Uganda", dialCode: "+256" },
    { code: "UY", label: "Uruguay", dialCode: "+598" },
    { code: "UZ", label: "Uzbekistán", dialCode: "+998" },
    { code: "VU", label: "Vanuatu", dialCode: "+678" },
    { code: "VA", label: "Ciudad del Vaticano", dialCode: "+379" },
    { code: "VE", label: "Venezuela", dialCode: "+58" },
    { code: "VN", label: "Vietnam", dialCode: "+84" },
    { code: "YE", label: "Yemen", dialCode: "+967" },
    { code: "DJ", label: "Yibuti", dialCode: "+253" },
    { code: "ZM", label: "Zambia", dialCode: "+260" },
    { code: "ZW", label: "Zimbabue", dialCode: "+263" }
  ];

  // Reglas específicas de longitud telefónica por país para mayor precisión.
  const PHONE_DIGITS_OVERRIDES = {
    AR: 10,
    AU: 9,
    BR: 11,
    CA: 10,
    CL: 9,
    CO: 10,
    CR: 8,
    DO: 10,
    ES: 9,
    FR: 9,
    GB: 10,
    GT: 8,
    HN: 8,
    MX: 10,
    NI: 8,
    PA: 8,
    PE: 9,
    PY: 9,
    SV: 8,
    US: 10,
    UY: 8,
    VE: 10
  };

  // Construye reglas finales tomando catálogo + ajustes de longitud.
  const COUNTRY_RULES = Object.fromEntries(
    COUNTRY_CATALOG.map((country) => {
      const digits = PHONE_DIGITS_OVERRIDES[country.code] || 10;
      return [country.code, { ...country, phoneDigits: digits }];
    })
  );

  // Estado interno de la app.
  const contacts = [];
  let editingId = null;
  let activeFilter = "";

  seedContacts();
  populateCountries();
  applyTheme(loadThemePreference());
  updateCountryRules();
  renderContacts();

  themeToggle.addEventListener("click", () => {
    const currentTheme = document.body.dataset.theme === "dark" ? "dark" : "light";
    const nextTheme = currentTheme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    saveThemePreference(nextTheme);
  });

  paisInput.addEventListener("change", () => {
    updateCountryRules();
    telefonoInput.value = sanitizePhone(telefonoInput.value);
  });

  telefonoInput.addEventListener("input", () => {
    telefonoInput.value = sanitizePhone(telefonoInput.value);
  });

  searchInput.addEventListener("input", (event) => {
    activeFilter = event.target.value.trim().toLowerCase();
    renderContacts();
  });

  form.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = getFormPayload();
    const isValid = await validatePayload(payload);

    if (!isValid) {
      return;
    }

    if (editingId) {
      updateContact(editingId, payload);
      exitEditMode();
      await showInfo("Contacto actualizado", "Los cambios se guardaron correctamente.");
    } else {
      createContact(payload);
      await showInfo("Contacto guardado", "El nuevo contacto fue agregado al listado.");
    }

    form.reset();
    paisInput.value = "MX";
    updateCountryRules();
    nombreInput.focus();
    renderContacts();
  });

  cancelEditButton.addEventListener("click", () => {
    form.reset();
    paisInput.value = "MX";
    updateCountryRules();
    exitEditMode();
  });

  list.addEventListener("click", async (event) => {
    const button = event.target.closest("button[data-action]");

    if (!button) {
      return;
    }

    const { action, id } = button.dataset;

    if (action === "edit") {
      startEditMode(id);
      return;
    }

    if (action === "delete") {
      const deleted = await deleteContact(id);

      if (deleted) {
        await showInfo("Contacto eliminado", "El contacto fue eliminado correctamente.");
      }

      renderContacts();
    }
  });

  function createContact(data) {
    contacts.unshift({ id: createId(), ...data });
  }

  function updateContact(id, data) {
    const index = contacts.findIndex((item) => item.id === id);

    if (index === -1) {
      return;
    }

    contacts[index] = { ...contacts[index], ...data };
  }

  async function deleteContact(id) {
    const contact = contacts.find((item) => item.id === id);

    if (!contact) {
      return false;
    }

    const confirmed = await confirmAction(
      "¿Eliminar contacto?",
      `Se eliminará a ${contact.nombre} ${contact.apellido}.`
    );

    if (!confirmed) {
      return false;
    }

    const index = contacts.findIndex((item) => item.id === id);
    contacts.splice(index, 1);

    if (editingId === id) {
      form.reset();
      exitEditMode();
    }

    return true;
  }

  function startEditMode(id) {
    const contact = contacts.find((item) => item.id === id);

    if (!contact) {
      return;
    }

    editingId = id;

    nombreInput.value = contact.nombre;
    apellidoInput.value = contact.apellido;
    paisInput.value = contact.pais;
    updateCountryRules();
    telefonoInput.value = contact.telefono;
    correoInput.value = contact.correo;
    empresaInput.value = contact.empresa;
    cargoInput.value = contact.cargo;
    ciudadInput.value = contact.ciudad;
    zonaInput.value = contact.zona;
    direccionInput.value = contact.direccion;
    notasInput.value = contact.notas;

    formTitle.textContent = "Modificar contacto";
    formHint.textContent = "Actualiza los campos requeridos y guarda los cambios.";
    submitButton.textContent = "Actualizar contacto";
    cancelEditButton.hidden = false;

    nombreInput.focus();
  }

  function exitEditMode() {
    editingId = null;
    formTitle.textContent = "Registrar contacto";
    formHint.textContent = "Completa los campos para agregar un nuevo contacto.";
    submitButton.textContent = "Guardar contacto";
    cancelEditButton.hidden = true;
  }

  function getFormPayload() {
    return {
      nombre: nombreInput.value.trim(),
      apellido: apellidoInput.value.trim(),
      pais: paisInput.value,
      telefono: sanitizePhone(telefonoInput.value),
      correo: correoInput.value.trim().toLowerCase(),
      empresa: empresaInput.value.trim(),
      cargo: cargoInput.value.trim(),
      ciudad: ciudadInput.value.trim(),
      zona: zonaInput.value.trim(),
      direccion: direccionInput.value.trim(),
      notas: notasInput.value.trim()
    };
  }

  async function validatePayload(data) {
    const requiredFields = [
      data.nombre,
      data.apellido,
      data.pais,
      data.telefono,
      data.correo,
      data.empresa,
      data.cargo,
      data.ciudad,
      data.zona,
      data.direccion
    ];

    if (requiredFields.some((field) => !field)) {
      await showError("Completa todos los campos obligatorios del contacto.");
      return false;
    }

    const country = COUNTRY_RULES[data.pais];

    if (!country) {
      await showError("Selecciona un país válido.");
      return false;
    }

    if (data.telefono.length !== country.phoneDigits) {
      await showError(`El teléfono para ${country.label} debe tener ${country.phoneDigits} dígitos.`);
      return false;
    }

    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.correo);

    if (!emailOk) {
      await showError("Ingresa un correo electrónico válido.");
      return false;
    }

    const duplicateEmail = contacts.some((contact) => {
      const sameRecord = contact.id === editingId;
      return contact.correo === data.correo && !sameRecord;
    });

    if (duplicateEmail) {
      await showError("Ya existe un contacto con ese correo electrónico.");
      return false;
    }

    return true;
  }

  function updateCountryRules() {
    const country = COUNTRY_RULES[paisInput.value];

    if (!country) {
      return;
    }

    telefonoInput.maxLength = country.phoneDigits;
    telefonoInput.placeholder = `Solo números (${country.phoneDigits} dígitos)`;
    phoneHelp.textContent = `${country.label} ${country.dialCode}: ${country.phoneDigits} dígitos obligatorios.`;
  }

  function sanitizePhone(rawValue) {
    const country = COUNTRY_RULES[paisInput.value];
    const limit = country ? country.phoneDigits : 10;
    return rawValue.replace(/\D/g, "").slice(0, limit);
  }

  function getVisibleContacts() {
    if (!activeFilter) {
      return contacts;
    }

    return contacts.filter((contact) => {
      const haystack = [
        contact.nombre,
        contact.apellido,
        contact.pais,
        contact.telefono,
        contact.correo,
        contact.empresa,
        contact.cargo,
        contact.ciudad,
        contact.zona,
        contact.direccion,
        contact.notas
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(activeFilter);
    });
  }

  function renderContacts() {
    const visible = getVisibleContacts();

    list.innerHTML = visible
      .map((contact) => {
        const country = COUNTRY_RULES[contact.pais];

        return `
          <li class="contact-item">
            <div class="contact-head">
              <div>
                <p class="name">${escapeHtml(contact.nombre)} ${escapeHtml(contact.apellido)}</p>
                <p class="meta">${escapeHtml(country ? country.label : contact.pais)} · ${escapeHtml(country ? country.dialCode : "")} ${escapeHtml(contact.telefono)}</p>
              </div>
              <div class="actions">
                <button class="btn secondary" type="button" data-action="edit" data-id="${contact.id}">Modificar</button>
                <button class="btn danger" type="button" data-action="delete" data-id="${contact.id}">Eliminar</button>
              </div>
            </div>

            <div class="contact-details">
              <span>Correo: ${escapeHtml(contact.correo)}</span>
              <span>Empresa: ${escapeHtml(contact.empresa)}</span>
              <span>Cargo: ${escapeHtml(contact.cargo)}</span>
              <span>Ciudad: ${escapeHtml(contact.ciudad)}</span>
              <span>Barrio o zona: ${escapeHtml(contact.zona)}</span>
              <span>Dirección: ${escapeHtml(contact.direccion)}</span>
            </div>

            ${contact.notas ? `<p class="meta">Notas: ${escapeHtml(contact.notas)}</p>` : ""}
          </li>
        `;
      })
      .join("");

    const total = contacts.length;
    contactCount.textContent = `${total} ${total === 1 ? "contacto" : "contactos"}`;

    const empty = visible.length === 0;
    emptyState.hidden = !empty;

    if (empty && activeFilter) {
      emptyState.textContent = "No hay coincidencias para el criterio de búsqueda.";
    } else if (empty) {
      emptyState.textContent = "No hay contactos para mostrar. Agrega el primero desde el formulario.";
    }
  }

  function populateCountries() {
    const entries = [...COUNTRY_CATALOG].sort((a, b) => a.label.localeCompare(b.label, "es"));

    paisInput.innerHTML = entries
      .map((country) => `<option value="${country.code}">${escapeHtml(country.label)}</option>`)
      .join("");

    paisInput.value = "MX";
  }

  function seedContacts() {
    contacts.push(
      {
        id: createId(),
        nombre: "Lucía",
        apellido: "Herrera",
        pais: "MX",
        telefono: "5512345678",
        correo: "lucia@demo.com",
        empresa: "Nexo Digital",
        cargo: "Coordinadora",
        ciudad: "Ciudad de México",
        zona: "Centro",
        direccion: "Av. Reforma 221",
        notas: "Cliente preferente"
      },
      {
        id: createId(),
        nombre: "Ana",
        apellido: "López",
        pais: "GT",
        telefono: "51234567",
        correo: "ana@demo.com",
        empresa: "Soluciones GT",
        cargo: "Ejecutiva",
        ciudad: "Ciudad de Guatemala",
        zona: "Zona 10",
        direccion: "Avenida Reforma 9-55",
        notas: "Prioridad alta"
      }
    );
  }

  function applyTheme(theme) {
    document.body.dataset.theme = theme;
    themeToggle.textContent = theme === "dark" ? "Modo claro" : "Modo oscuro";
  }

  function saveThemePreference(theme) {
    window.localStorage.setItem("agenda_theme", theme);
  }

  function loadThemePreference() {
    const saved = window.localStorage.getItem("agenda_theme");
    return saved === "dark" ? "dark" : "light";
  }

  // Configuración base de SweetAlert2 centrada en pantalla.
  function getSwalBase() {
    const styles = getComputedStyle(document.body);

    return {
      position: "center",
      toast: false,
      backdrop: true,
      allowOutsideClick: false,
      allowEscapeKey: true,
      heightAuto: false,
      background: styles.getPropertyValue("--surface").trim(),
      color: styles.getPropertyValue("--text").trim()
    };
  }

  async function showError(message) {
    if (window.Swal) {
      await window.Swal.fire({
        ...getSwalBase(),
        icon: "error",
        title: "Error",
        text: message,
        confirmButtonText: "Entendido",
        confirmButtonColor: getComputedStyle(document.body).getPropertyValue("--danger").trim()
      });
      return;
    }

    window.alert(message);
  }

  async function showInfo(title, message) {
    if (window.Swal) {
      await window.Swal.fire({
        ...getSwalBase(),
        icon: "success",
        title,
        text: message,
        confirmButtonText: "Aceptar",
        confirmButtonColor: getComputedStyle(document.body).getPropertyValue("--accent").trim()
      });
      return;
    }

    window.alert(message);
  }

  async function confirmAction(title, message) {
    if (window.Swal) {
      const styles = getComputedStyle(document.body);

      const result = await window.Swal.fire({
        ...getSwalBase(),
        icon: "warning",
        title,
        text: message,
        showCancelButton: true,
        confirmButtonText: "Sí, eliminar",
        cancelButtonText: "Cancelar",
        confirmButtonColor: styles.getPropertyValue("--danger").trim(),
        cancelButtonColor: styles.getPropertyValue("--accent").trim()
      });

      return Boolean(result.isConfirmed);
    }

    return window.confirm(message);
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function createId() {
    if (window.crypto && typeof window.crypto.randomUUID === "function") {
      return window.crypto.randomUUID();
    }

    return `id-${Date.now()}-${Math.random().toString(16).slice(2)}`;
  }
});
