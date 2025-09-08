class AbrigoAnimais {

  listaAnimaisValidos = [
    { nome: 'Rex', tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
    { nome: 'Mimi', tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
    { nome: 'Fofo', tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
    { nome: 'Zero', tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
    { nome: 'Bola', tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
    { nome: 'Bebe', tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
    { nome: 'Loco', tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
  ];
  nomeDosAnimais = this.listaAnimaisValidos.map(animal => animal.nome);
  brinquedosDosAnimais = this.listaAnimaisValidos.flatMap(animal => animal.brinquedos);

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosPessoa1Array = brinquedosPessoa1.split(",");
    const brinquedosPessoa2Array = brinquedosPessoa2.split(",");
    const ordemAnimaisArray = ordemAnimais.split(",");  
    const animalInvalidoErro = this.verificaSeTemAnimalInvalidoOuDuplicado(ordemAnimais);
    const pessoa1BrinquedoInvalido = this.verificaSeTemBrinquedoInvalidoOuDuplicado(brinquedosPessoa1);
    const pessoa2BrinquedoInvalido = this.verificaSeTemBrinquedoInvalidoOuDuplicado(brinquedosPessoa2);

    if(animalInvalidoErro) return {erro:"Animal inválido"};

    if(pessoa1BrinquedoInvalido || pessoa2BrinquedoInvalido) return {erro:"Brinquedo inválido"};

    let resultado = { lista: [] };
    let qtdPessoa1 = 0;
    let qtdPessoa2 = 0;

    for (const nomeAnimal of ordemAnimaisArray) {
      const animal = this.listaAnimaisValidos.find(a => a.nome === nomeAnimal);
      if (!animal) continue;

      const adotantes = this.decideQuemPodeAdotar(animal, brinquedosPessoa1Array, brinquedosPessoa2Array, qtdPessoa1, qtdPessoa2, ordemAnimaisArray);

      if (adotantes === "pessoa 1" && qtdPessoa1 < 3) {
        resultado.lista.push(`${nomeAnimal} - pessoa 1`);
        qtdPessoa1++;
      } else if (adotantes === "pessoa 2" && qtdPessoa2 < 3) {
        resultado.lista.push(`${nomeAnimal} - pessoa 2`);
        qtdPessoa2++;
      } else {
        resultado.lista.push(`${nomeAnimal} - abrigo`);
      }
    }

    resultado.lista.sort((a, b) => a.split(" - ")[0].localeCompare(b.split(" - ")[0]));

    return resultado;
  }

  verificaSeTemAnimalInvalidoOuDuplicado(animais) {
    if(!animais.length) return false;
    const nomeAnimais = animais.split(",");
    const setNomes = new Set();

    const possuiAnimalDuplicadoOuInvalido = nomeAnimais.some(animal => {
      const duplicado = setNomes.has(animal);
      const invalido = !this.nomeDosAnimais.includes(animal);

      if(!duplicado) setNomes.add(animal);
      return duplicado || invalido;
    });
    return possuiAnimalDuplicadoOuInvalido
  }

  verificaSeTemBrinquedoInvalidoOuDuplicado(brinquedos) {
    if(!brinquedos.length) return false;
  
    const listaBrinquedos = brinquedos.split(",");
    const setBrinquedos = new Set();

    const possuiBrinquedoDuplicadoOuInvalido = listaBrinquedos.some(brinquedo => {
      const duplicado = setBrinquedos.has(brinquedo);
      const invalido = !this.brinquedosDosAnimais.includes(brinquedo);

      if(!duplicado) setBrinquedos.add(brinquedo);
      return duplicado || invalido;
    });

    return possuiBrinquedoDuplicadoOuInvalido;
  }

  checaSequencia(brinquedosPessoa, brinquedosAnimal) {
    let i = 0;
    for (const brinquedo of brinquedosPessoa) {
      if(brinquedo === brinquedosAnimal[i]) i++;
      if(i === brinquedosAnimal.length) return true;
    }
    return false;
  }

  decideQuemPodeAdotar(animal, brinquedosPessoa1Array, brinquedosPessoa2Array, qtdPessoa1, qtdPessoa2, ordemAnimaisArray) {
    let pessoa1Pode = false;
    let pessoa2Pode = false;

    if(animal.nome === "Loco") {
      const pessoa1TemTodosBrinquedos = animal.brinquedos.every(brinquedo => brinquedosPessoa1Array.includes(brinquedo));
      const pessoa2TemTodosBrinquedos = animal.brinquedos.every(brinquedo => brinquedosPessoa2Array.includes(brinquedo));

      const temOutroAnimalPessoa1 = ordemAnimaisArray.some(outroAnimalNome => {
        if(outroAnimalNome === "Loco") return false;
        const outroAnimal = this.listaAnimaisValidos.find(animal => animal.nome === outroAnimalNome);
        return this.checaSequencia(brinquedosPessoa1Array, outroAnimal.brinquedos);
      });

      const temOutroAnimalPessoa2 = ordemAnimaisArray.some(outroAnimalNome => {
        if(outroAnimalNome === "Loco") return false;
        const outroAnimal = this.listaAnimaisValidos.find(animal => animal.nome === outroAnimalNome);
        return this.checaSequencia(brinquedosPessoa2Array, outroAnimal.brinquedos);
      });

      pessoa1Pode = pessoa1TemTodosBrinquedos && temOutroAnimalPessoa1;
      pessoa2Pode = pessoa2TemTodosBrinquedos && temOutroAnimalPessoa2;
    } else {
      pessoa1Pode = this.checaSequencia(brinquedosPessoa1Array, animal.brinquedos);
      pessoa2Pode = this.checaSequencia(brinquedosPessoa2Array, animal.brinquedos);
    }

    if (pessoa1Pode && pessoa2Pode) return "abrigo";

    if (pessoa1Pode && qtdPessoa1 < 3) return "pessoa 1";
    if (pessoa2Pode && qtdPessoa2 < 3) return "pessoa 2";

    return "abrigo";
  }
}
export { AbrigoAnimais as AbrigoAnimais };
