const validacoesatt = require('./funcoesatt.js');

test("verificar se um aluno foi aprovado", function(){
    expect(validacoes.alunoAprovado(8)).toBe(true);
})

test("verificar se um aluno foi reprovado", function(){
    const alunoReprovado = (validacoes.alunoReprovado(6))

    expect(alunoReprovado).toBe(false);
})

test("Verificar se a lista de professores contem o nome Joana", function(){
    const listaProfessores = validacoes.listaProfessores()

    expect(listaProfessores).toContain('Joana');
})