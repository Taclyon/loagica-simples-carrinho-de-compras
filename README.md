🛒 Carrinho de Compras com useReducer (React)

Este projeto é um carrinho de compras simples desenvolvido com React utilizando o hook useReducer para gerenciamento de estado.

📌 Objetivo

O objetivo deste projeto é demonstrar como gerenciar estados complexos de forma organizada usando useReducer, aplicando conceitos como:

Adição de produtos

Remoção de produtos

Controle de quantidade (quantity)

Cálculo do total do carrinho

⚙️ Tecnologias utilizadas

React

JavaScript (ES6+)

useReducer (Hook do React)

🧠 Conceitos aplicados
🔹 useReducer

Utilizado para centralizar a lógica de estado do carrinho, permitindo um código mais escalável e organizado.

🔹 Actions

As ações definem o que pode acontecer no carrinho:

ADD_ITEM → adiciona um produto ou incrementa a quantidade

REMOVE_ITEM → diminui a quantidade ou remove o produto

CLEAR_CART → limpa todo o carrinho

🔹 Estado inicial
const initialState = {
  cart: [],
};
🛍️ Funcionalidades

✅ Adicionar produtos ao carrinho

✅ Incrementar quantidade de um produto existente

✅ Decrementar quantidade

✅ Remover produto quando quantity = 0

✅ Limpar carrinho

✅ Calcular total automaticamente

🧮 Lógica do carrinho

Se o produto já existe → incrementa quantity

Se não existe → adiciona com quantity: 1

Se quantity > 1 → decrementa ao remover

Se quantity === 1 → remove o item do carrinho

💰 Cálculo do total
const total = state.cart.reduce(
  (sum, item) => sum + item.price * item.quantity,
  0
);
📂 Estrutura do projeto

Este projeto foi feito em um único arquivo para fins didáticos:

App.jsx
🚀 Possíveis melhorias

Persistência com localStorage

Uso de Context API para estado global

Interface mais elaborada (UI/UX)

Integração com API de produtos

Separação do reducer em outro arquivo

📚 Aprendizados

Este projeto ajuda a entender:

Quando usar useReducer em vez de useState

Como estruturar ações e reducers

Como lidar com estados derivados (como total)

Boas práticas de organização de estado

👨‍💻 Autor

Desenvolvido como prática de React para evolução no gerenciamento de estado e construção de aplicações mais robustas.