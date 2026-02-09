import { useEffect, useState } from 'react';
import { getSuggestions } from '../../api/suggestion.service';
import type { ProductionResultDTO } from '../../types/Production';

export default function Suggestions() {
	const [suggestions, setSuggestions] = useState<ProductionResultDTO[]>([]);

	useEffect(() => {
		getSuggestions().then(setSuggestions);
	}, []);

	return (
		<div className="min-h-screen bg-gray-100 p-4">
			<div className="container mx-auto">
				<div className="flex justify-between items-center mb-8">
					<h1 className="text-3xl font-bold text-gray-900">Production Suggestions</h1>
				</div>
				<div className="bg-white shadow-md rounded-lg overflow-hidden">
					<table className="min-w-full leading-normal">
						<thead>
							<tr>
								<th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[45%]">
									Name
								</th>
								<th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider w-[45%]">
									Quantity Produced
								</th>
								<th className="px-5 py-3 border-b-2 border-gray-200 bg-gray-100 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
									Total Value
								</th>
							</tr>
						</thead>
						<tbody>
							{suggestions.length > 0 ?
								suggestions.map((suggestion) => (
									<tr key={suggestion.productId} className="hover:bg-gray-100">
										<td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
											<p className="text-gray-900 whitespace-no-wrap">{suggestion.productName}</p>
										</td>
										<td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
											<p className="text-gray-900 whitespace-no-wrap">{suggestion.quantityProduced}</p>
										</td>
										<td className="px-5 py-5 border-b border-gray-200 bg-white text-sm">
											<p className="text-gray-900 whitespace-no-wrap">${suggestion.totalValue.toFixed(2)}</p>
										</td>
									</tr>
								))
								:
								<tr>
									<td colSpan={3} className="px-5 py-5 border-b text-gray-500 border-gray-200 bg-white text-sm text-center">
										No suggestions at the moment
									</td>
								</tr>
							}
						</tbody>
					</table>
				</div>
			</div>
		</div>
	);
}