import { useEffect, useState } from "react";
import { FiArrowDown, FiMapPin } from "react-icons/fi";
import { FaGamepad } from "react-icons/fa";
import { useLanguage } from "../i18n";
import RegistrationButton from "./RegistrationButton";
import OfficialLogo from "./OfficialLogo";
import { EVENT_DATE, EVENT_END } from "../event";

export default function Hero() {
  const { t } = useLanguage();
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);
  const diff = Math.max(0, new Date(EVENT_DATE).getTime() - now);
  const units = [
    Math.floor(diff / 86400000),
    Math.floor(diff / 3600000) % 24,
    Math.floor(diff / 60000) % 60,
    Math.floor(diff / 1000) % 60,
  ];
  const labels = [
    t("päeva", "days"),
    t("tundi", "hours"),
    t("minutit", "minutes"),
    t("sekundit", "seconds"),
  ];
  return (
    <>
      <section
        className="hero poster-hero"
        id="hero"
        aria-labelledby="hero-title"
      >
        <div className="hero-grid wrap">
          <div className="hero-copy">
            <div className="headline-frame sketch-frame">
              <h1 id="hero-title">
                <span>{t("TULE JA TEE OMA", "COME AND MAKE YOUR")}</span>
                <strong>{t("ESIMENE MÄNG!", "FIRST GAME!")}</strong>
              </h1>
            </div>
          </div>
          <div className="poster-stage">
            <div className="poster-date">
              <div className="date-sticker sketch-frame">
                <span className="date-big">9–11 {t("OKT", "OCT")}</span>
                <span className="date-place">
                  <FiMapPin /> {t("DELTA VÕI VEEBIS", "DELTA OR ONLINE")}
                </span>
                <span>Narva mnt 18, Tartu · 2026</span>
              </div>
              <p className="side-caption">
                {t("Üks nädalavahetus.", "One weekend.")}
                <br />
                {t("Sinu esimene mäng.", "Your (first) game.")}
              </p>
            </div>
            <div className="hero-art">
              <OfficialLogo />
            </div>
            <div className="poster-register">
              <div className="registration-frame sketch-frame">
                <span className="poster-register-title">
                  {t("TULE KAMPA!", "JOIN THE JAM!")}
                </span>
                <RegistrationButton hero />
                <p>
                  {t("Võta kaasa uudishimu.", "Bring your curiosity.")}
                  <br />
                  {t("Ülejäänu õpime koos.", "We’ll learn the rest together.")}
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="hero-bottom wrap">
          <a href="#about" className="scroll-hint">
            <FiArrowDown /> {t("KERIME EDASI", "SCROLL TO EXPLORE")}
          </a>
        </div>
      </section>
      <div className="ticker" aria-hidden="true">
        <div className="ticker-track">
          {[0, 1, 2, 3].map((i) => (
            <span key={i}>
              {t("IDEE → TIIM → MÄNG", "IDEA → TEAM → GAME")} <FaGamepad /> 9–11{" "}
              {t("OKTOOBER", "OCTOBER")} 2026 <span>✳</span>{" "}
              {t(
                "SINU ESIMENE MÄNG ALGAB SIIT",
                "YOUR (FIRST) GAME STARTS HERE",
              )}{" "}
              <span>✳</span>{" "}
            </span>
          ))}
        </div>
      </div>
      <div className="countdown-section wrap">
        <div>
          <p className="eyebrow">
            {t("JÄRGMINE SEIKLUS", "THE NEXT ADVENTURE")}
          </p>
          <h2>
            {diff > 0
              ? t("Kohtume oktoobris.", "See you in October.")
              : now < new Date(EVENT_END).getTime()
                ? t("Mängujämm on käimas!", "The jam is on!")
                : t("Aitäh, mängutegijad!", "Thank you, game makers!")}
          </h2>
          <p className="countdown-caption">
            {t(
              "9.–11. oktoober 2026 · Eesti aeg",
              "9–11 October 2026 · Estonian time",
            )}
          </p>
        </div>
        {diff > 0 && (
          <div
            className="countdown"
            role="timer"
            aria-label={t("9. oktoobrini jäänud aeg", "Time until October 9")}
          >
            {units.map((value, i) => (
              <div className="time-unit" key={labels[i]}>
                <strong>
                  <span className="digit-roll" key={value}>
                    {String(value).padStart(2, "0")}
                  </span>
                </strong>
                <span>{labels[i]}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
