import { useState, type SubmitEvent, useEffect } from "react";
import styles from "./home.module.css";
import { BsSearch } from "react-icons/bs";
import { Link, useNavigate } from "react-router";

interface CoinProps {
  id: string;
  rank: string;
  symbol: string;
  name: string;
  supply: string;
  maxSupply: string;
  marketCapUsd: string;
  volumeUsd24Hr: string;
  priceUsd: string;
  changePercent24Hr: string;
  vwap24Hr: string;
  explorer: string;
}

interface DataProps {
  data: CoinProps[];
}

export function Home() {
  const [input, setInput] = useState<string>("");
  const [coins, setCoins] = useState<CoinProps[]>([]);
  const navigate = useNavigate();

  //const apiKey = import.meta.env.VITE_COINCAP_API_KEY;

  useEffect(() => {
    async function getData() {
      try {
        const response = await fetch(
          `https://rest.coincap.io/v3/assets?limit=10&offset=0`,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_COINCAP_API_KEY}`,
            },
          },
        );

        if (!response.ok) {
          throw new Error(`Erro HTTP: ${response.status}`);
        }

        const dados: DataProps = await response.json();
        const coinsData = dados.data;

        const price = Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        });

        const formatedResult = coinsData.map((item) => {
          const formated = {
            ...item,
            formatedPrice: price.format(Number(item.priceUsd)),
          };

          return formated;
        });

        console.log(formatedResult);
      } catch (erro) {
        console.log(erro);
      }
    }
    getData();
  }, []);

  function handleSubmit(e: SubmitEvent) {
    e.preventDefault();

    if (input === "") return;

    navigate(`/detail/${input}`);
    console.log(input);
  }

  function handleGetMore() {
    window.alert("Olá Mundo!");
  }

  return (
    <main className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit}>
        <input
          type="search"
          name="inPesquisa"
          id="inPesquisa"
          placeholder="Digite o nome da moeda..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <button type="submit">
          <BsSearch size={30} color="#fff" />
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th scope="col">Moeda</th>
            <th scope="col">Valor mercado</th>
            <th scope="col">Preço</th>
            <th scope="col">Volume</th>
            <th scope="col">Mudança 24h</th>
          </tr>
        </thead>
        <tbody id="tbody">
          {/*  */}
          <tr className={styles.tr}>
            {/*  */}
            <td className={styles.tdLabel} data-label="Moeda">
              <div className={styles.name}>
                <Link to={"/detail/bitcoin"}>
                  <span>Bitcoin</span> | BTC
                </Link>
              </div>
            </td>

            {/*  */}
            <td className={styles.tdLabel} data-label="Valor mercado">
              1T
            </td>

            <td className={styles.tdLabel} data-label="Preço">
              8.000
            </td>

            <td className={styles.tdLabel} data-label="Volume">
              2B
            </td>

            <td className={styles.tdProfit} data-label="Mudança 24h">
              <span>1.2%</span>
            </td>
          </tr>
        </tbody>
      </table>

      <button className={styles.buttonMore} onClick={handleGetMore}>
        Ver mais
      </button>
    </main>
  );
}
