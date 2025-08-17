# 📘 Documentação: `setTimeout` e `setInterval` no JavaScript

No JavaScript, existem duas funções muito usadas quando precisamos **trabalhar com tempo**:

* `setTimeout()` → Executa **uma vez** após um tempo definido.
* `setInterval()` → Executa **repetidamente** em intervalos de tempo definidos.

Essas funções são chamadas de **Timers**.

---

## ⏳ 1. `setTimeout()`

### ✅ O que faz?

O `setTimeout()` agenda a execução de uma função **uma única vez**, depois de um certo tempo (em milissegundos).

### 📌 Sintaxe:

```js
setTimeout(função, tempo, argumentosOpcional);
```

* **função** → A função que será executada.
* **tempo** → Tempo de espera em **milissegundos** (1000 ms = 1 segundo).
* **argumentosOpcional** → Valores que podem ser passados para a função.

### 🔎 Exemplo simples:

```js
console.log("Início");

setTimeout(() => {
  console.log("Isso aparece depois de 2 segundos");
}, 2000);

console.log("Fim");
```

🖥️ Saída no console:

```
Início
Fim
Isso aparece depois de 2 segundos
```

Perceba que **o código continua executando** e, após 2 segundos, a mensagem aparece.

---

### 🚨 Cancelando um `setTimeout()`

Se você quiser **cancelar** um `setTimeout()`, pode usar `clearTimeout()`.

```js
let timer = setTimeout(() => {
  console.log("Isso não vai aparecer!");
}, 3000);

clearTimeout(timer); // Cancela o agendamento
```

---

## 🔁 2. `setInterval()`

### ✅ O que faz?

O `setInterval()` agenda a execução de uma função **várias vezes**, repetidamente, em intervalos de tempo definidos.

### 📌 Sintaxe:

```js
setInterval(função, tempo, argumentosOpcional);
```

* **função** → A função que será executada.
* **tempo** → Intervalo de repetição em milissegundos.
* **argumentosOpcional** → Valores que podem ser passados para a função.

### 🔎 Exemplo simples:

```js
let contador = 0;

let intervalo = setInterval(() => {
  contador++;
  console.log("Contagem: " + contador);

  if (contador === 5) {
    clearInterval(intervalo); // Para quando chegar em 5
  }
}, 1000);
```

🖥️ Saída no console:

```
Contagem: 1
Contagem: 2
Contagem: 3
Contagem: 4
Contagem: 5
```

---

## 📊 Diferenças entre `setTimeout` e `setInterval`

| Função        | Executa...                                   | Exemplo prático                            |
| ------------- | -------------------------------------------- | ------------------------------------------ |
| `setTimeout`  | Apenas **uma vez**, após o tempo definido    | Mostrar um aviso depois de alguns segundos |
| `setInterval` | **Repetidamente**, a cada intervalo de tempo | Um relógio que atualiza a cada segundo     |

---

## 🎯 Exemplos práticos

### ⌚ Relógio com `setInterval`:

```js
setInterval(() => {
  let agora = new Date();
  console.log(agora.toLocaleTimeString());
}, 1000);
```

Mostra a hora atualizada a cada segundo.

---

### ⏰ Notificação com `setTimeout`:

```js
setTimeout(() => {
  alert("Já se passaram 5 segundos!");
}, 5000);
```

---

## ⚠️ Observações importantes

1. O tempo não é garantido **exatamente** – pode atrasar um pouco dependendo do que o navegador está processando.
2. Use `clearTimeout()` e `clearInterval()` sempre que não precisar mais do timer, para evitar desperdício de recursos.

👉 Resumindo:

* Use **`setTimeout`** quando quiser **esperar e executar uma vez**.
* Use **`setInterval`** quando quiser **repetir várias vezes em intervalos regulares**.
