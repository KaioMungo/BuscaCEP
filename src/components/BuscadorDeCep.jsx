import React, { useState } from 'react';
import './style.css'

export default function BuscadorDeCEP() {
  const [cep, setCep] = useState('');
  const [endereco, setEndereco] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');


  const buscarCep = async () => {
    setError('');
    setEndereco(null);

    if (cep.length !== 8) {
      setError('Digite um CEP válido com 8 números');
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
      const data = await res.json();

      if (data.erro) {
        setError('CEP não encontrado');
        setEndereco(null);
      } else {
        setEndereco(data);
      }
    } catch {
      setError('Erro ao buscar o CEP');
      setEndereco(null);
    } finally {
      setLoading(false);
    }
  };

  const limpar = () => {
    setCep('');
    setEndereco(null);
    setError('');
  };


  return (
    <div className="container">
      <h2>Buscador de CEP</h2>
      <input
        type="text"
        placeholder="Digite o CEP (somente números)"
        value={cep}
        maxLength={8}
        className="input"
      />
      <div className="buttons">
        <button className="button buscar" onClick={buscarCep}>
          Buscar
        </button>
        <button className="button limpar" onClick={limpar}>
          Limpar
        </button>
      </div>

      {loading && <p className="mensagem mensagem-carregando">Carregando...</p>}
      {error && <p className="mensagem mensagem-erro">{error}</p>}

      {endereco && (
        <div className="endereco">
          <p><strong>CEP:</strong> {endereco.cep}</p>
          <p><strong>Logradouro:</strong> {endereco.logradouro || '-'}</p>
          <p><strong>Bairro:</strong> {endereco.bairro || '-'}</p>
          <p><strong>Cidade:</strong> {endereco.localidade || '-'}</p>
          <p><strong>Estado:</strong> {endereco.uf || '-'}</p>
        </div>
      )}
    </div>
  );
}
