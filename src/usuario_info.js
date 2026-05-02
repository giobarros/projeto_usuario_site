const usuarios = [
    {
        id: 1,
        nome: 'Carlos',
        email: 'carlos@gmail.com',
        senha: 1235,
        expirado: true
    },
    {
        id: 2,
        nome: 'Liam',
        email: 'liam@gmail.com',
        senha: 3149,
        expirado: false
    },
    {
        id: 3,
        nome: 'Lua',
        email: 'lucas@gmail.com',
        senha: 9472,
        expirado: false
    }
];


export function login(email, senha) {
    for (let i = 0; i < usuarios.length; i ++) {
        
        if (usuarios[i].email === email) {

            if (usuarios[i].expirado === true) {
                return 'Renove suas credenciais';
            };

            if (usuarios[i].senha === senha) {
                return 'Login realizado com sucesso';
            };
            
            return 'As credenciais estão incorretas';
        };
    };

    return 'As credenciais estão incorretas';
};