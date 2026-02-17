const { chromium } = require('playwright'); // Importamos el "motor" del navegador

const URL_PAGINA = "https://practicetestautomation.com/practice-test-login/";
const USER_VAL = "student";
const PASS_VAL = "Password123";

const ejecutarPruebaAutomatizada = async () => {
    // 1. Lanzamos el navegador (headless: false permite que VEAS la ventana)
    const browser = await chromium.launch({ headless: false, slowMo: 500 });
    const page = await browser.newPage();

    try {
        console.log(`... Navegando a ${URL_PAGINA}`);
        // ESTA es la linea que "llama" a la ejecucion en la URL
        await page.goto(URL_PAGINA);

        console.log("Paso #1: Buscando y llenando campos...");
        // Playwright busca los selectores que definiste en tus variables
        await page.fill('#username', USER_VAL);
        await page.fill('#password', PASS_VAL);

        console.log("Paso #2: Haciendo clic en el botón de login");
        await page.click('#submit');

        // Verificamos si entramos con exito
        if (page.url().includes("logged-in-successfully/")) {
            console.log("Acceso concedido: Estamos dentro de la página.");
        } else {
            throw new Error("No se pudo redirigir a la pagina de Principal");
        }

    } catch (error) {
        console.error(`Error en la prueba: ${error.message}`);
    } finally {
        // Esperamos un poco para que veas el resultado antes de cerrar
        await new Promise(resolve => setTimeout(resolve, 3000));
        await browser.close();
        console.log("--- Test Finalizado ---");
    }
};

ejecutarPruebaAutomatizada();