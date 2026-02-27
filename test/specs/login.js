describe ('interacción página de practica login', () =>{
    it('Ingresar a la pagina para el formulario de login', async() => {
        //1) Vamos a ir a la página
        await browser.url('https://the-internet.herokuapp.com/login');


      // 2) vamos a localizar los campos de usuario y password
        await $('#username' ) .setValue('tomsmith');
        await $('#password').setValue('SuperSecretPassword!');

     // 3) hacemos click en el boton
        await $('button[type="submit"]'). click();
    
    //4) validación del login
        const flashAlert = await $('#flash');

    //5) verificamos
    await expect(flashAlert).toBeExisting();

    await expect(flashAlert).toHaveText(/You logged into a secure area!/)
    })

    //(npx wdio run wdio.conf.js) para correr archivos wdio_conf.js o se le agrega (--spec test/specs/archivo a correr) para correr uno en específico
})