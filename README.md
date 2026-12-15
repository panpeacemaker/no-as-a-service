# ❌ Ne jako služba

<p align="center">
  <img src="assets/imgs/naas-with-no-logo-bunny.png" alt="No-as-a-Service Banner" width="70%"/>
</p>

Potřebuješ slušně, vtipně nebo aspoň elegantně říct „ne“? Tohle malé API ti na každý dotaz vrátí náhodnou odmítavou hlášku. Hodí se do botů, aplikací, automatických odpovědí, Slacku nebo všude tam, kde je potřeba odmítnout s grácií.

Jde o českou adaptaci projektu [no-as-a-service](https://github.com/hotheadhacker/no-as-a-service) od [hotheadhacker](https://github.com/hotheadhacker).

---

## 🇨🇿 Co je jinak než v originálu

- **Hlášky nejsou přeložené doslova.** Jsou přebásněné tak, aby vtip fungoval i v češtině. Ty, které stojí na anglické slovní hříčce, v české sadě chybí a zůstávají v původní anglické sadě.
- **Přibyly nové české hlášky:** úřady, hospoda, chalupa a IT podpora ve stylu starého dobrého Lamer.cz.
- **Nová adresa `/ne`** odpovídá česky. Původní `/no` odpovídá anglicky jako originál. Parametr `?lang=cs` nebo `?lang=en` přebije výchozí jazyk adresy.
- **Rate limit nejde obejít** podvrženou hlavičkou `X-Forwarded-For`. Ve výchozím nastavení služba věří jen proxy na adrese loopback.

---

## 🚀 Použití

Veřejná instance:

```
https://miroslavkral.eu/ne
```

**Metoda:** `GET`  
**Rate limit:** `120 požadavků za minutu na IP`

### 🔄 Ukázkový požadavek

```http
GET https://miroslavkral.eu/ne            # česká hláška
GET https://miroslavkral.eu/ne?lang=en    # původní anglická hláška
```

### ✅ Ukázková odpověď

```json
{
  "reason": "Až naprší a uschne."
}
```

Veřejná instance vystavuje jen `/ne`, anglickou hlášku tam dostaneš přes `/ne?lang=en`. Neznámá hodnota `lang` se ignoruje a platí výchozí jazyk adresy. Původní anglickou instanci provozuje autor originálu na `https://naas.isalman.dev/no`.

---

## 🛠️ Vlastní instance

### 1. Naklonuj repozitář

```bash
git clone https://github.com/panpeacemaker/no-as-a-service.git
cd no-as-a-service
```

### 2. Nainstaluj závislosti

```bash
npm install
```

### 3. Spusť server

```bash
npm start
```

API pak běží na těchto adresách:

```http
GET http://localhost:3000/ne           # česky
GET http://localhost:3000/ne?lang=en   # anglicky
GET http://localhost:3000/no           # anglicky, stejně jako originál
GET http://localhost:3000/no?lang=cs   # česky i na původní adrese
```

### Proměnné prostředí

| Proměnná | Výchozí hodnota | Význam |
|---|---|---|
| `PORT` | `3000` | Port, na kterém server poslouchá. |
| `HOST` | všechna rozhraní | Adresa, na které server poslouchá. S `HOST=127.0.0.1` je služba dostupná jen z tohoto stroje, typicky přes lokální reverzní proxy. |
| `TRUST_PROXY` | `loopback` | Čárkou oddělený seznam adres nebo podsítí, které smí poslat skutečnou IP klienta v `X-Forwarded-For`, např. `loopback` nebo `127.0.0.1, ::1`. Hodnota `true` ani počet proxy nefungují. V Dockeru nastav adresu brány Docker sítě. |

```bash
PORT=5000 npm start
```

### Za reverzní proxy

Pokud chceš API vystavit pod cestou existujícího webu, spusť ho s `HOST=127.0.0.1` a přepošli na něj jen přesnou cestu. Příklad pro Apache s `mod_proxy_http`:

```apache
ProxyPassMatch "^/(ne)$" "http://127.0.0.1:3000/$1"
```

Skupina `(ne)` a `$1` jsou nutné. Bez nich Apache připojí cestu požadavku k cílové adrese a server dostane `/ne/ne`.

### Kontrola dat

```bash
npm test
```

Test ověří, že oba seznamy hlášek jsou neprázdná JSON pole neprázdných textů bez mezer na začátku a na konci. U české sady navíc ověří, že se žádná hláška neopakuje. Anglická sada zůstává beze změn z originálu, včetně 80 zdvojených hlášek.

---

## 📁 Struktura projektu

```
no-as-a-service/
├── index.js            # Express API
├── reasons.cs.json     # přes 1100 českých hlášek
├── reasons.json        # 1055 anglických hlášek z originálu (975 různých), beze změn
├── test.js             # kontrola obou seznamů (npm test)
├── package.json
├── Dockerfile
├── .devcontainer.json  # devcontainer pro VS Code a GitHub Codespaces
└── README.md
```

---

## ⚓ Devcontainer

Když repozitář otevřeš v GitHub Codespaces, prostředí se nastaví automaticky podle `.devcontainer.json`. Když ho otevřeš ve VS Code s rozšířením Dev Containers, nabídne ti znovu otevřít repozitář v kontejneru.

---

## 🧩 Projekty, které používají No-as-a-Service

Seznam aplikací, botů a rozšíření postavených na původním anglickém API najdeš v [README původního projektu](https://github.com/hotheadhacker/no-as-a-service#projects-using-no-as-a-service). Svůj projekt tam můžeš přidat přes pull request.

---

## 👤 Autoři

- Původní projekt vytvořil s tvůrčí tvrdohlavostí [hotheadhacker](https://github.com/hotheadhacker).
- Českou adaptaci připravil Miroslav Král ([panpeacemaker](https://github.com/panpeacemaker)).

---

## 📄 Licence

MIT, stejně jako originál. Dělej si s tím, co chceš, jen neříkej „ano“, když máš říct „ne“.

---

## 🐧 Reference

> „Zkusil jsem No-as-a-Service zapojit do linuxového jádra, aby automaticky odmítalo špatné patche. Jenže začalo odmítat i moje vlastní commity. 10/10, naprosto nemilosrdné.“
>
> — **Linus Torvalds** (asi)
