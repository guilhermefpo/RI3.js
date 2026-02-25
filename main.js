class Empresa {
  #cnpj;
  constructor(razaoSocial, nomeFantasia, cnpj, endereco) {
    this._razaoSocial = razaoSocial;
    this._nomeFantasia = nomeFantasia;
    this.#cnpj = cnpj;
    this._endereco = endereco;
    this._clientes = new Set();
    this._telefones = new Set();
  }

  get acessoCnpj() {
    return this.#cnpj;
  }

  adicionarCliente(cliente) {
    this._clientes.add(cliente);
  }

  adicionarTelefone(telefone) {
    this._telefones.add(telefone);
  }

  listarTelefones() {
    return [...this._telefones].map((t) => `(${t.ddd}) ${t.numero}`);
  }

  listarClientes() {
    return [...this._clientes];
  }

  get descricaoCompleta() {
    const clientesDescricao = [...this._clientes]
      .map(
        (c) =>
          `Cliente: ${c._nome} (CPF: ${c.acessoCpf})\n` +
          `Telefones: ${c.listarTelefones().join(", ")}\n` +
          `Endereço: ${c._endereco.rua}, ${c._endereco.numero}, ${c._endereco.cidade}/${c._endereco.estado}`,
      )
      .join("\n\n");

    return `Empresa: ${this._nomeFantasia} (${this._razaoSocial})
CNPJ: ${this.#cnpj}
Endereço: ${this._endereco.rua}, ${this._endereco.numero}, ${this._endereco.cidade}/${this._endereco.estado}
Telefones: ${this.listarTelefones().join(", ")}
Clientes:
${clientesDescricao}`;
  } // Black Beatles - Rea Stremmurd
}

class Cliente {
  #cpf;
  constructor(nome, cpf, endereco) {
    this._nome = nome;
    this.#cpf = cpf;
    this._endereco = endereco;
    this._telefones = new Set();
  }

  get acessoCpf() {
    return this.#cpf;
  }

  adicionarTelefone(telefone) {
    this._telefones.add(telefone);
  }

  listarTelefones() {
    return [...this._telefones].map((t) => `(${t.ddd}) ${t.numero}`);
  }
}

class Telefone {
  constructor(ddd, numero) {
    this.ddd = ddd;
    this.numero = numero;
  }
}

class Endereco {
  constructor(estado, cidade, rua, numero) {
    this.estado = estado;
    this.cidade = cidade;
    this.rua = rua;
    this.numero = numero.toString();
  }
}

const empresa = new Empresa(
  "Empresa Exemplo Ltda",
  "Exemplo Fantasia",
  "12.345.678/0001-99",
  new Endereco("SP", "São Paulo", "Rua Central", "100"),
);

empresa.adicionarTelefone(new Telefone("11", "999900000"));
empresa.adicionarTelefone(new Telefone("11", "988800000"));

const clientes = [];

// Cliente 1
const cliente1 = new Cliente(
  "Carlos",
  "123.456.789-00",
  new Endereco("SP", "São Paulo", "Av. Paulista", "999"),
);
cliente1.adicionarTelefone(new Telefone("11", "999999999"));
cliente1.adicionarTelefone(new Telefone("11", "988888888"));
empresa.adicionarCliente(cliente1);

// Cliente 2
const cliente2 = new Cliente(
  "Jane",
  "987.654.321-00",
  new Endereco("MG", "Minas Gerais", "Piranguinho", "999"),
);
cliente2.adicionarTelefone(new Telefone("31", "977777777"));
cliente2.adicionarTelefone(new Telefone("31", "966666666"));
empresa.adicionarCliente(cliente2);

// Cliente 3
const cliente3 = new Cliente(
  "Alysa",
  "111.222.333-44",
  new Endereco("CL", "California", "Clovis", "999"),
);
cliente3.adicionarTelefone(new Telefone("113", "56789944"));
cliente3.adicionarTelefone(new Telefone("114", "55667788"));
empresa.adicionarCliente(cliente3);

// Cliente 4
const cliente4 = new Cliente(
  "Guilherme",
  "555.666.777-88",
  new Endereco("SP", "São Paulo", "São José dos Campos", "875"),
);
cliente4.adicionarTelefone(new Telefone("12", "9986314733"));
cliente4.adicionarTelefone(new Telefone("12", "9977445566"));
empresa.adicionarCliente(cliente4);

// Cliente 5
const cliente5 = new Cliente(
  "Luciano",
  "222.333.444-55",
  new Endereco("PR", "Curitiba", "Rua das Flores", "45"),
);
cliente5.adicionarTelefone(new Telefone("41", "955551111"));
cliente5.adicionarTelefone(new Telefone("41", "944443333"));
empresa.adicionarCliente(cliente5);

console.log(empresa.descricaoCompleta);
