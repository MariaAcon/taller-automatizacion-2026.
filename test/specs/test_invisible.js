describe('Mi prueba invisible',()=>{
    it('deberiamos de validar un titulo sin que se vea el navegador', async()=>{
        //1) vamos a ir a la pagina
        console.log('Iniciamos la navegación invisible')
        await browser.url('https://the-internet.herokuapp.com/');

        //2) tratamos d eobtener el titulo de la pagina (esto debería de lograrse en la memoria de la PC)

        const title = await browser.getTitle();

        // 3) imprimimos en consola para nosotros podermo confirmar que si entro
        console.log(' --- el titulo obtenido de forma invisible es: ' + title+'----');
        // validamos el titñulo de la paginas que sea correcto
        await expect(browser).toHaveTitle('The Internet');
        console. log(' --- la prueba invisible es exitosa-----');
        

    })
})