describe('Prueba en Google',() => {
    it('Debería de navegar a google' , async() =>{
        await browser.url('https://www.google.com/')
        console.log('---estoy en google---')
    });
    // escribimos un nevo test relacionado con google
    //vmaos hacer una busqueda
    it('Debería buscar "WEBDRIVEROP"  en google', async() => {
        //1) localizar la barra de busqueda, name =q
        const barraBusqueda = await $('[name = "q"]');

        // vamos a escribir en la barra de barraBusqueda
        await barraBusqueda.setValue('WEBDRIVERIO');
        await browser.keys('\uE006'); //con esto se da enter

        //3) validar el resultado de la busqueda
        await expect(browser).toHaveTitleContaining('WEBDRIVERIO');
    })
});


describe ('Busqueda sin resultados' , () =>{
    it('Debería mostrar un error si busca algo malo', async () =>{
        {/*...*/};
    })
})