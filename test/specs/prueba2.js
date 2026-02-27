describe ('Prueba FInal Herokuapp 2 24/02/2026',() =>{

    it('Deberiamos de navegar y verificar un elemento específico', async()=>{
        //1) vamos a ir a la pagina
        await browser.url('https://the-internet.herokuapp.com/');

        // 2) buscamos el enlace que dice 'input' y le vamos a dar click
        // para eso vamos a usar el selector de texto (link text)
        const linkInputs = await $('=File Upload'); //con el igual lo que se dice es que busque el texto específico, si no lo tuviera buscaría un selector
        console.log('Buscamos el enlace que dice File Upload ')    
        // opciones de selectores
            /*
            $(h3)
            $('#login') busqueda por ID
            $('.btn-primary') buscamos un elemento por clase
            */

        await linkInputs.click();
        console.log('Le vamos a dar click')    


        //3) verificamos que entramos en la pagina correcta 
        //buscamos el encabezado que deberia de decir (Inputs)
        const header  = await $('h3');
        await expect(header).toHaveText('File Uploader');

        console.log('---- Reto completo con éxito ----')

    })

});