export function gerarList(quantLinhas){
    return new Array(quantLinhas).fill(true).map((_, index) => (
        {
            id: index,
            name: `Aluno ${index}`,
            nota: Math.floor(Math.random() * 11)
        } 
    ))
}