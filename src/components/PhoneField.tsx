import { useEffect, useMemo, useRef, useState } from 'react';
import { countries, example, fromValue, toE164, typed, unfinished, type CountryCode, type Typed } from '@rubrion/core/phone';

/**
 * Phone field for plain forms: country (Brazil first and by default) and the
 * number, shaped as typed, only digits, never past the country's length
 * (@rubrion/core/phone). Posts `name` in E.164.
 */
export default function PhoneField({ id, name, value = '', lang, labels }: {
	id: string;
	name: string;
	value?: string;
	lang: 'en' | 'pt';
	labels: { country: string; bad: string };
}) {
	const [t, setT] = useState<Typed>(() => fromValue(value));
	const [left, setLeft] = useState(false);
	const input = useRef<HTMLInputElement>(null);
	const list = useMemo(() => countries(lang === 'pt' ? 'pt-BR' : 'en'), [lang]);
	const country = list.find((c) => c.code === t.country) ?? list[0]!;
	const bad = left && unfinished(t);
	useEffect(() => input.current?.setCustomValidity(unfinished(t) ? labels.bad : ''), [t]);
	return (
		<>
			<div className="phone">
				<label className="phone__country">
					<span aria-hidden="true">{country.flag} +{country.dial}</span>
					<select aria-label={labels.country} value={t.country} onChange={(e) => (setT({ country: e.currentTarget.value as CountryCode, text: '' }), setLeft(false), input.current?.focus())}>
						{list.map((c) => (
							<option key={c.code} value={c.code}>
								{c.flag} {c.name} +{c.dial}
							</option>
						))}
					</select>
				</label>
				<input
					ref={input}
					id={id}
					type="tel"
					inputMode="tel"
					autoComplete="tel-national"
					required
					placeholder={example(t.country)}
					value={t.text}
					aria-invalid={bad || undefined}
					onChange={(e) => {
						const next = typed(t, e.currentTarget.value);
						if (next) setT(next);
					}}
					onBlur={() => setLeft(true)}
				/>
			</div>
			<input type="hidden" name={name} value={toE164(t) ?? ''} />
			{bad && <div className="phone__bad">{labels.bad}</div>}
		</>
	);
}
