import http from 'http';

const BASE_URL = "http://localhost:3000";

// Colores simples compatibles con consolas viejas
const colors = {
    reset: "\x1b[0m",
    green: "\x1b[32m",
    blue: "\x1b[34m",
    red: "\x1b[31m"
};

// Función auxiliar para hacer peticiones SIN usar 'fetch'
// Esta función usa el módulo nativo 'http' que funciona en Node v14
function doRequest(endpoint, method, body = null) {
    return new Promise((resolve, reject) => {
        // Quitamos "http://" para el parser de opciones antiguo
        const urlPath = endpoint.startsWith('/') ? endpoint : '/' + endpoint;
        
        const options = {
            hostname: 'localhost',
            port: 3000,
            path: urlPath,
            method: method,
            headers: {
                'Content-Type': 'application/json'
            }
        };

        const req = http.request(options, (res) => {
            let data = '';
            
            res.on('data', (chunk) => {
                data += chunk;
            });
            
            res.on('end', () => {
                try {
                    // Intentamos parsear JSON, si falla devolvemos texto
                    const json = data ? JSON.parse(data) : {};
                    resolve(json);
                } catch (e) {
                    console.log("No es JSON:", data);
                    resolve({ error: "Respuesta no válida", raw: data });
                }
            });
        });

        req.on('error', (e) => {
            reject(e);
        });

        if (body) {
            req.write(JSON.stringify(body));
        }
        
        req.end();
    });
}

async function runTest() {
    console.log(`${colors.blue}=== PRUEBA DE FLUJO EDUMENTOR (Modo Node v14) ===${colors.reset}\n`);

    try {
        // ---------------------------------------------------------
        // PASO 1: Crear Palabra
        // ---------------------------------------------------------
        console.log("📖 1. Creando palabra 'ja' (agua) en Tojolabal...");
        const wordBody = { original: "ja'", translated: "agua" };
        const wordData = await doRequest('/api/tojolabal/create', 'POST', wordBody);
        console.log(`${colors.green}✔ Respuesta: ${JSON.stringify(wordData)}${colors.reset}\n`);

        // ---------------------------------------------------------
        // PASO 2: Registrar Usuario
        // ---------------------------------------------------------
        const uniqueEmail = `alumno_${Date.now()}@test.com`;
        console.log(`👤 2. Registrando usuario (${uniqueEmail})...`);
        
        const userData = await doRequest('/api/users/register', 'POST', {
            name: "Estudiante Beta",
            email: uniqueEmail,
            password: "123",
            nativeLanguage: "toj"
        });

        if (!userData.success) throw new Error(JSON.stringify(userData));
        
        // Manejamos el ID sea _id o id
        const userID = userData.data.id || userData.data._id;
        console.log(`${colors.green}✔ Usuario creado con ID: ${userID}${colors.reset}\n`);

        // ---------------------------------------------------------
        // PASO 3: Traducir
        // ---------------------------------------------------------
        console.log("🗣️ 3. Probando traducción...");
        const translateData = await doRequest('/api/tojolabal/translate', 'POST', { text: "ja'" });
        console.log(`${colors.green}✔ Traducción: ${JSON.stringify(translateData)}${colors.reset}\n`);

        // ---------------------------------------------------------
        // PASO 4: Cambiar Idioma
        // ---------------------------------------------------------
        console.log(`⚙️ 4. Cambiando idioma a Tseltal...`);
        const updateData = await doRequest(`/api/users/${userID}/language`, 'PUT', { language: "tzh" });
        console.log(`${colors.green}✔ Resultado: ${JSON.stringify(updateData)}${colors.reset}\n`);

    } catch (error) {
        console.error(`${colors.red}❌ ERROR:${colors.reset}`, error);
    }
}

runTest();