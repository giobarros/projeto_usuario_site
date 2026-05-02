import { login } from "../src/usuario_info.js";
import assert from 'node:assert'

describe('Testes da função de login', function () {

    it('Deve realizar login com sucesso', function () {
        const resultado = login('liam@gmail.com', 3149);
        assert.equal(resultado, 'Login realizado com sucesso');
    });
    
    it('Deve retornar credenciais expiradas', function () {
        const resultado = login('carlos@gmail.com', 1235);
        assert.equal(resultado, 'Renove suas credenciais');
    });

    it('Deve retornar usuário não encontrado', function () {
        const resultado = login('ed32@gmail.com', 1234);
        assert.equal(resultado, 'As credenciais estão incorretas');
    });

    it('Deve retornar senha incorreta', function () {
        const resultado = login('lucas@gmail.com', 9470);
        assert.equal(resultado, 'As credenciais estão incorretas');
    });
});