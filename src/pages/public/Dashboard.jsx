import { useEffect, useState } from "react";
import { getProducts } from "../../_services/products";
import { showUser } from "../../_services/users";
import { FaWifi, FaCalendarCheck, FaGlobe } from "react-icons/fa";

const FirstOffer = ({ data }) => {
  const getMaxQuota = (item) =>
    Math.max(
      Number(item.data_gb) || 0,
      Number(item.streaming_gb) || 0,
      Number(item.roaming_gb) || 0
    );

  const sortedTop10 = [...data]
    .sort((a, b) => getMaxQuota(a) - getMaxQuota(b))
    .slice(0, 10);

  return (
    <div className="section-first-offer">
      <h1>Best Recommendations</h1>
      <div className="card-container">
        {sortedTop10.map((item) => (
          <div className="card" key={item.product_id}>
            <div className="top">
              <FaGlobe className="icon" />
              <h2> {item.nama_produk} </h2>
              <p>
                {" "}
                {item.data_gb == 0
                  ? item.roaming_gb == 0
                    ? `Streaming ${item.streaming_gb} GB`
                    : `Roaming ${item.roaming_gb} GB`
                  : `Internet ${item.data_gb} GB`}
              </p>
            </div>
            <div className="bottom">
              <p> {item.durasi_hari} Hari </p>
              <p> | Rp {item.harga} </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const SecondOffer = ({ data, head }) => {
  const getMaxQuota = (item) =>
    Math.max(
      Number(item.data_gb) || 0,
      Number(item.streaming_gb) || 0,
      Number(item.roaming_gb) || 0
    );

  const sortedTop10 = [...data]
    .sort((a, b) => getMaxQuota(a) - getMaxQuota(b))
    .slice(0, 10);

  return (
    <div className="section-second-offer">
      <h1>{head}</h1>
      <div className="card-container">
        {sortedTop10.map((item) => (
          <div className="card" key={item.product_id}>
            <div className="top">
              <FaWifi className="icon" />
              <h2> {item.nama_produk} </h2>
              <p>
                {" "}
                {item.data_gb == 0
                  ? item.roaming_gb == 0
                    ? `Streaming ${item.streaming_gb} GB`
                    : `Roaming ${item.roaming_gb} GB`
                  : `Internet ${item.data_gb} GB`}
              </p>
            </div>
            <div className="bottom">
              <p> {item.durasi_hari} Hari </p>
              <p> | Rp {item.harga} </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const ThirdOffer = ({ data, head }) => {
  const getMaxQuota = (item) =>
    Math.max(
      Number(item.data_gb) || 0,
      Number(item.streaming_gb) || 0,
      Number(item.roaming_gb) || 0
    );

  const sortedTop10 = [...data]
    .sort((a, b) => getMaxQuota(a) - getMaxQuota(b))
    .slice(0, 10);

  return (
    <div className="section-third-offer">
      <h1>{head}</h1>
      <div className="card-container">
        {sortedTop10.map((item) => (
          <div className="card" key={item.product_id}>
            <div className="top">
              <div className="left">
                <h2> {item.nama_produk} </h2>
                <h3>
                  {" "}
                  {item.data_gb == 0
                    ? item.roaming_gb == 0
                      ? `Streaming ${item.streaming_gb} GB`
                      : `Roaming ${item.roaming_gb} GB`
                    : `Internet ${item.data_gb} GB`}
                </h3>
              </div>
              <div className="right">
                <FaCalendarCheck className="icon" />
                <h2> {item.durasi_hari} Hari </h2>
              </div>
            </div>
            <div className="bottom">
              <p> Rp {item.harga * 0.5 + item.harga} </p>
              <p> Rp {item.harga} </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

const Dashboard = () => {
  const [hybridPack, setHybridPack] = useState([]);
  const [monthlyPack, setMonthlyPack] = useState([]);
  const [rekomendasi_terbaik, setRekomendasi_terbaik] = useState([]);
  const [tawaran_untuk_anda, setTawaran_untuk_anda] = useState([]);
  const [short_term_trial, setShort_term_trial] = useState([]);
  const [user, setUser] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const userLocal = await JSON.parse(localStorage.getItem("user"));
      const id = userLocal.customer_id;

      const [hybridPackData, monthlyPackData, userData] = await Promise.all([
        getProducts({ tipe_produk: "Hybrid Pack" }),
        getProducts({ durasi_hari: 30, tipe_produk: "Internet" }),
        showUser(id),
      ]);

      setHybridPack(hybridPackData);
      setMonthlyPack(monthlyPackData);
      setUser(userData);
    };

    fetchData();
  }, []);

  useEffect(() => {
    const setRecommendations = async () => {
      const recommendations = user.target_products ?? [];

      setRekomendasi_terbaik(
        recommendations.filter(
          (item) =>
            item?.recommendations?.recommendation_type == "rekomendasi_terbaik"
        )
      );

      setTawaran_untuk_anda(
        recommendations.filter(
          (item) =>
            item?.recommendations?.recommendation_type == "tawaran_untuk_anda"
        )
      );

      setShort_term_trial(
        recommendations.filter(
          (item) =>
            item?.recommendations?.recommendation_type == "short_term_trial"
        )
      );
    };

    if (user) setRecommendations();
  }, [user]);

  return (
    <>
      <div className="panel-information">
        <section>
          <h1>Hai, {user.name}</h1>
          <p>Number: {user.phone_number}</p>
        </section>
        <section>
          <p>
            Customer ID: <span>{user.customer_id}</span>
          </p>
        </section>
      </div>

      {rekomendasi_terbaik.length > 0 ? (
        <FirstOffer data={rekomendasi_terbaik} />
      ) : null}

      <SecondOffer
        data={tawaran_untuk_anda.length > 0 ? tawaran_untuk_anda : hybridPack}
        head={tawaran_untuk_anda.length > 0 ? "Best Offer" : "Hybrid Pack"}
      />

      <ThirdOffer
        data={short_term_trial.length > 0 ? short_term_trial : monthlyPack}
        head={short_term_trial.length > 0 ? "Short Term Trial" : "Monthly Pack"}
      />
    </>
  );
};

export default Dashboard;
