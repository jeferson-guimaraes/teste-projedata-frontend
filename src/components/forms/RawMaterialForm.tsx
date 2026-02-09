import { useState } from "react";
import { createRawMaterial } from "../../api/rawMaterial.service";

export function RawMaterialForm() {
	const [name, setName] = useState('');
	const [stockQuantity, setStockQuantity] = useState('');
	const [message, setMessage] = useState("");
	const [typeMessage, setTypeMessage] = useState("");

	const handleSubmit = (event: React.FormEvent) => {
		event.preventDefault();

		const stockAsNumber = parseInt(stockQuantity, 10);

		if (isNaN(stockAsNumber)) {
			console.error("Invalid stock quantity");
			return;
		}

		createRawMaterial({ name, stockQuantity: stockAsNumber })
			.then(() => {
				cleanForm();
				setMessage('Successfully created!')
				setTypeMessage("success");
				hiddenMessage();
			})
			.catch((error) => {
				cleanForm();
				setTypeMessage("error");
				setMessage(error.message);
				hiddenMessage();
			});
	};

	const cleanForm = () => {
		setName("");
		setStockQuantity("");
	};

	const hiddenMessage = () => {
		setTimeout(() => {
			setMessage("");
		}, 1500);
	};

	return (
		<div className="max-w-xl mx-auto p-6">
			<h1 className="text-2xl font-bold mb-6">Register Raw Material</h1>
			<form onSubmit={handleSubmit} className="space-y-6">
				<div>
					<label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
					<input
						placeholder="Raw Material Name"
						type="text"
						id="name"
						value={name}
						onChange={(e) => setName(e.target.value)}
						required
						className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
					/>
				</div>
				<div>
					<label htmlFor="stock" className="block text-sm font-medium text-gray-700">Quantity in Stock</label>
					<input
						placeholder="1"
						type="number"
						id="stock"
						value={stockQuantity}
						onChange={(e) => setStockQuantity(e.target.value)}
						required
						className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm"
					/>
				</div>
				<div>
					<button
						type="submit"
						className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
					>
						Register
					</button>
					{message && (
						<div className={`mt-5 px-3 py-2 ${typeMessage === "success" ? "bg-green-500/70 text-green-700" : "bg-red-500/70 text-red-700"} rounded`}>
							<p>{message}</p>
						</div>
					)}
				</div>
			</form>
		</div>
	);
}