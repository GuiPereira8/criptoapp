import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router";
import type { CoinProps } from "../Home";
import styles from "./detail.module.css";

interface ResponseData {
  data: CoinProps;
}
interface ErrorData {
  error: string;
}

type DataProps = ResponseData | ErrorData;

export function Detail() {
  const { cripto } = useParams();
  const navigate = useNavigate();

  const [coin, setCoin] = useState<CoinProps>();
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    async function getCoin() {
      try {
        const response = await fetch(
          `https://rest.coincap.io/v3/assets/${cripto}`,
          {
            headers: {
              Authorization: `Bearer ${import.meta.env.VITE_COINCAP_API_KEY}`,
            },
          },
        );
        const coinData: DataProps = await response.json();

        if ("error" in coinData) {
          navigate("/");
          return;
        }

        const price = Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
        });
        const priceCompact = Intl.NumberFormat("en-US", {
          style: "currency",
          currency: "USD",
          notation: "compact",
        });

        const resultData = {
          ...coinData.data,
          formatedPrice: price.format(Number(coinData.data.priceUsd)),
          formatedMarket: priceCompact.format(
            Number(coinData.data.marketCapUsd),
          ),
          formatedVolume: priceCompact.format(
            Number(coinData.data.volumeUsd24Hr),
          ),
        };

        console.log(resultData);
        setCoin(resultData);
        setLoading(false);
      } catch (erro) {
        console.log("Erro", erro);
        navigate("/");
      }
    }

    getCoin();
  }, [cripto]);

  if (loading || !coin) {
    return (
      <div className={styles.loadContainer}>
        <h3 className={styles.loadText}>Carregando detalhes...</h3>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <h1 className={styles.coinText}>{coin?.name}</h1>
      <h1 className={styles.coinText}>{coin?.symbol}</h1>

      <section className={styles.content}>
        <img
          src={`https://assets.coincap.io/assets/icons/${coin.symbol.toLowerCase()}@2x.png`}
          alt="Logo da moeda"
          className={styles.logo}
        />
        <h2>
          {coin?.name} | {coin?.symbol}
        </h2>

        <p>
          <strong>Preço: </strong>
          {coin?.formatedPrice}
        </p>
        <p>
          <strong>Mercado: </strong>
          {coin?.formatedMarket}
        </p>
        <p>
          <strong>Volume: </strong>
          {coin?.formatedVolume}
        </p>
        <p>
          <strong>Mudança 24h: </strong>
          <span
            className={
              Number(coin?.changePercent24Hr) > 0 ? styles.profit : styles.loss
            }
          >
            {Number(coin?.changePercent24Hr).toFixed(2)}%
          </span>
        </p>
      </section>
    </div>
  );
}
