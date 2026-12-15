import { useEffect, useMemo, useState } from "react";
import Icon from "../Icon/Icon";
import { trackEvent } from "../../lib/analytics";

const emptyForm = { owner: "", phone: "", email: "", pet: "", petType: "", checkIn: "", checkOut: "", room: "", notes: "", extras: [] };
const roomPrices = { cozy: 12000, deluxe: 18000, vip: 26000 };
const extraPrices = { grooming: 7000, privateWalk: 4000, petTaxi: 8000 };

export default function Booking({ t, language }) {
  const [form, setForm] = useState(emptyForm);
  const [errorKey, setErrorKey] = useState("");
  const [result, setResult] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [availability, setAvailability] = useState(null);
  const [isChecking, setIsChecking] = useState(false);
  const today = useMemo(() => new Date().toISOString().split("T")[0], []);
  const nights = useMemo(() => {
    if (!form.checkIn || !form.checkOut) return 0;
    return Math.max(0, Math.ceil((new Date(`${form.checkOut}T12:00:00Z`) - new Date(`${form.checkIn}T12:00:00Z`)) / 86400000));
  }, [form.checkIn, form.checkOut]);
  const extrasTotal = form.extras.reduce((sum, key) => sum + extraPrices[key], 0);
  const roomTotal = (roomPrices[form.room] || 0) * nights;
  const grandTotal = roomTotal + extrasTotal;
  const money = (value) => new Intl.NumberFormat(language === "hy" ? "hy-AM" : language === "ru" ? "ru-RU" : "en-US").format(value) + " ֏";

  useEffect(() => {
    if (!form.checkIn || !form.checkOut || form.checkOut <= form.checkIn) {
      return undefined;
    }
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      setIsChecking(true);
      fetch(`/api/availability?checkIn=${form.checkIn}&checkOut=${form.checkOut}`, { signal: controller.signal })
        .then((response) => response.ok ? response.json() : Promise.reject())
        .then((data) => setAvailability(data.availability))
        .catch(() => setAvailability(null))
        .finally(() => setIsChecking(false));
    }, 0);
    return () => { window.clearTimeout(timer); controller.abort(); };
  }, [form.checkIn, form.checkOut]);

  useEffect(() => {
    const selectRoom = (event) => setForm((current) => ({ ...current, room: event.detail }));
    window.addEventListener("luna-select-room", selectRoom);
    return () => window.removeEventListener("luna-select-room", selectRoom);
  }, []);

  const update = ({ target }) => {
    setForm((current) => ({ ...current, [target.name]: target.value }));
    if (target.name === "checkIn" || target.name === "checkOut") setAvailability(null);
    setErrorKey("");
  };

  const toggleExtra = (extra) => {
    setForm((current) => ({
      ...current,
      extras: current.extras.includes(extra) ? current.extras.filter((item) => item !== extra) : [...current.extras, extra],
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const required = ["owner", "phone", "email", "pet", "petType", "checkIn", "checkOut", "room"];
    if (required.some((field) => !form[field].trim())) return setErrorKey("required");
    if (!/^\S+@\S+\.\S+$/.test(form.email)) return setErrorKey("email");
    if (!/^[+\d][\d\s()-]{6,}$/.test(form.phone)) return setErrorKey("phone");
    if (new Date(form.checkOut) <= new Date(form.checkIn)) return setErrorKey("dates");
    if (availability?.[form.room] && !availability[form.room].available) return setErrorKey("unavailable");

    setIsSubmitting(true);
    setErrorKey("");
    trackEvent("booking_started", language);
    const saveLocalDemo = () => {
      const booking = { reference: `LUNA-DEMO-${Date.now().toString().slice(-6)}`, nights, totalAmd: grandTotal, status: "pending" };
      const saved = JSON.parse(window.localStorage.getItem("luna-demo-bookings") || "[]");
      window.localStorage.setItem("luna-demo-bookings", JSON.stringify([...saved, { ...form, ...booking }]));
      setResult(booking);
    };
    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await response.json();
      if (!response.ok) {
        if (["localhost", "127.0.0.1"].includes(window.location.hostname)) return saveLocalDemo();
        return setErrorKey(data.error && t.booking.errors[data.error] ? data.error : "server");
      }
      setResult(data.booking);
      trackEvent("booking_completed", language);
    } catch {
      if (["localhost", "127.0.0.1"].includes(window.location.hostname)) return saveLocalDemo();
      setErrorKey("server");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (result) {
    return (
      <section className="section booking" id="booking">
        <div className="container booking__success reveal visible">
          <div className="booking__success-icon"><Icon name="check" size={35} strokeWidth={2.5} /></div>
          <div><span>Luna Pet Hotel</span><h2>{t.booking.successTitle}</h2><p>{t.booking.successText}</p><div className="booking__reference"><small>{t.booking.reference}</small><strong>{result.reference}</strong><span>{result.nights} {t.booking.nights} · {money(result.totalAmd)}</span></div></div>
          <button className="button" type="button" onClick={() => { setResult(null); setForm(emptyForm); setAvailability(null); }}>{t.booking.submitAnother}</button>
        </div>
      </section>
    );
  }

  return (
    <section className="section booking" id="booking">
      <div className="container booking__shell reveal">
        <div className="booking__intro">
          <div className="eyebrow eyebrow--light"><span><Icon name="moon" size={14} /></span>{t.booking.eyebrow}</div>
          <h2>{t.booking.title}</h2>
          <p>{t.booking.description}</p>
          <div className="booking__mini-card"><span><Icon name="phone" size={19} /></span><div><small>24/7</small><a href="tel:+37410123456">+374 10 12 34 56</a></div></div>
          <div className="booking__decor"><Icon name="paw" size={115} strokeWidth={1} /></div>
        </div>

        <form className="booking-form" onSubmit={handleSubmit} noValidate>
          <div className="form-grid">
            <label><span>{t.booking.fields.owner} *</span><input name="owner" value={form.owner} onChange={update} placeholder={t.booking.fields.ownerPlaceholder} autoComplete="name" /></label>
            <label><span>{t.booking.fields.phone} *</span><input name="phone" type="tel" value={form.phone} onChange={update} placeholder={t.booking.fields.phonePlaceholder} autoComplete="tel" /></label>
            <label><span>{t.booking.fields.email} *</span><input name="email" type="email" value={form.email} onChange={update} placeholder={t.booking.fields.emailPlaceholder} autoComplete="email" /></label>
            <label><span>{t.booking.fields.pet} *</span><input name="pet" value={form.pet} onChange={update} placeholder={t.booking.fields.petPlaceholder} /></label>
            <label><span>{t.booking.fields.petType} *</span><select name="petType" value={form.petType} onChange={update}><option value="">{t.booking.fields.selectPet}</option><option value="dog">{t.booking.fields.dog}</option><option value="cat">{t.booking.fields.cat}</option><option value="other">{t.booking.fields.other}</option></select></label>
            <label><span>{t.booking.fields.room} *</span><select name="room" value={form.room} onChange={update}><option value="">{t.booking.fields.selectRoom}</option>{["cozy", "deluxe", "vip"].map((room) => <option value={room} key={room} disabled={availability?.[room] && !availability[room].available}>{t.booking.fields[room]}{availability?.[room] ? ` — ${availability[room].remaining} ${t.booking.availableLeft}` : ""}</option>)}</select></label>
            <label><span>{t.booking.fields.checkIn} *</span><input name="checkIn" type="date" min={today} value={form.checkIn} onChange={update} /></label>
            <label><span>{t.booking.fields.checkOut} *</span><input name="checkOut" type="date" min={form.checkIn || today} value={form.checkOut} onChange={update} /></label>
            <fieldset className="form-grid__full booking-extras"><legend>{t.booking.extrasTitle}</legend><div>{Object.keys(extraPrices).map((extra) => <label className={form.extras.includes(extra) ? "selected" : ""} key={extra}><input type="checkbox" checked={form.extras.includes(extra)} onChange={() => toggleExtra(extra)} /><span><Icon name={extra === "grooming" ? "sparkles" : extra === "privateWalk" ? "walk" : "home"} size={18} /><strong>{t.booking.extras[extra]}</strong><small>+ {money(extraPrices[extra])}</small></span></label>)}</div></fieldset>
            <label className="form-grid__full"><span>{t.booking.fields.notes}</span><textarea name="notes" rows="4" value={form.notes} onChange={update} placeholder={t.booking.fields.notesPlaceholder} /></label>
          </div>
          {(form.room || nights > 0) && <div className="booking-summary"><div><span>{t.booking.summaryNights}</span><strong>{nights || "—"}</strong></div><div><span>{t.booking.summaryRoom}</span><strong>{money(roomTotal)}</strong></div><div><span>{t.booking.summaryExtras}</span><strong>{money(extrasTotal)}</strong></div><div className="booking-summary__total"><span>{t.booking.summaryTotal}</span><strong>{money(grandTotal)}</strong></div></div>}
          {isChecking && <p className="booking__availability"><i />{t.booking.checking}</p>}
          <div className="booking-form__footer">
            <p className={`form-message ${errorKey ? "form-message--show" : ""}`} role="alert">{errorKey ? t.booking.errors[errorKey] : ""}</p>
            <button className="button" type="submit" disabled={isSubmitting}>{isSubmitting ? t.booking.sending : t.actions.book}<Icon name="arrow" size={18} /></button>
          </div>
        </form>
      </div>
    </section>
  );
}
