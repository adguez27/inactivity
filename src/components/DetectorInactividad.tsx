import { useEffect, useState } from 'react';

export default function DetectorInactividad() {
	const [activo, setActivo] = useState(true);

	useEffect(() => {
		let temporizador = window.setTimeout(() => setActivo(false), 5000);

		function registrarMovimiento() {
			setActivo(true);
			window.clearTimeout(temporizador);
			temporizador = window.setTimeout(() => setActivo(false), 5000);
		}

		window.addEventListener('mousemove', registrarMovimiento);

		return () => {
			window.removeEventListener('mousemove', registrarMovimiento);
			window.clearTimeout(temporizador);
		};
	}, []);

	return (
		<p role="status" className={activo ? 'text-green-700' : 'text-red-700'}>
			{activo ? 'Usuario activo' : 'Usuario inactivo'}
		</p>
	);
}
