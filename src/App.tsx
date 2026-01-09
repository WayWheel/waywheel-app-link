import './App.css';

function App() {
	return (
		<>
			<div className='min-h-screen bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-500 flex items-center justify-center px-4 py-12'>
				{/* Animated background elements */}
				<div className='absolute inset-0 overflow-hidden'>
					<div className='absolute top-20 left-10 w-72 h-72 bg-white/10 rounded-full blur-3xl animate-pulse'></div>
					<div
						className='absolute bottom-20 right-10 w-96 h-96 bg-purple-300/20 rounded-full blur-3xl animate-pulse'
						style={{ animationDelay: '1s' }}
					></div>
				</div>

				<div className='relative max-w-md w-full bg-white rounded-3xl shadow-2xl overflow-hidden'>
					{/* Header gradient bar */}
					<div className='h-2 bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500'></div>

					<div className='p-10 text-center'>
						{/* Logo with glow effect */}
						<div className='flex justify-center mb-6'>
							<div className='relative'>
								<div className='absolute inset-0 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-2xl blur-xl opacity-60'></div>
								<div className='relative h-20 w-20 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-700 text-white flex items-center justify-center text-4xl font-bold shadow-lg'>
									W
								</div>
							</div>
						</div>

						{/* Title */}
						<h1 className='text-4xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent'>
							Waywheel
						</h1>
						<p className='text-lg font-medium text-gray-700 mt-1'>
							Delivery Partner App
						</p>

						{/* Subtitle */}
						<p className='text-gray-500 mt-3 text-sm leading-relaxed'>
							Earn more. Deliver smarter. Ride with confidence.
						</p>

						{/* Features with icons */}
						<div className='mt-8 space-y-3'>
							{[
								{
									icon: '🚀',
									text: 'Fast delivery assignments',
									gradient: 'from-blue-50 to-indigo-50',
								},
								{
									icon: '📍',
									text: 'Real-time order tracking',
									gradient: 'from-purple-50 to-pink-50',
								},
								{
									icon: '💸',
									text: 'Transparent earnings',
									gradient: 'from-green-50 to-emerald-50',
								},
								{
									icon: '🛵',
									text: 'Built for 2-wheelers',
									gradient: 'from-orange-50 to-red-50',
								},
							].map((item) => (
								<div
									key={item.text}
									className={`bg-gradient-to-r ${item.gradient} rounded-2xl px-5 py-4 text-gray-800 flex items-center gap-3 hover:scale-[1.02] transition-transform duration-200 shadow-sm`}
								>
									<span className='text-2xl'>
										{item.icon}
									</span>
									<span className='font-medium'>
										{item.text}
									</span>
								</div>
							))}
						</div>

						{/* Store Buttons */}
						<div className='mt-10 space-y-3'>
							<a
								href='https://play.google.com/store/apps/details?id=com.waywheel&pcampaignid=web_share'
								target='_blank'
								rel='noopener noreferrer'
								className='group block w-full rounded-2xl bg-gradient-to-r from-gray-900 to-black text-white py-4 font-semibold hover:shadow-2xl hover:scale-[1.02] transition-all duration-200'
							>
								<span className='flex items-center justify-center gap-2'>
									<span className='text-xl'>📲</span>
									<span>Download on Google Play</span>
								</span>
							</a>

							<a
								href='https://apps.apple.com/in/app/waywheel-delivery-app/id6755677470'
								target='_blank'
								rel='noopener noreferrer'
								className='group block w-full rounded-2xl bg-gradient-to-r from-gray-800 to-gray-900 text-white py-4 font-semibold hover:shadow-2xl hover:scale-[1.02] transition-all duration-200'
							>
								<span className='flex items-center justify-center gap-2'>
									<span className='text-xl'>🍎</span>
									<span>Download on App Store</span>
								</span>
							</a>
						</div>

						{/* Footer */}
						<div className='mt-8 pt-6 border-t border-gray-100'>
							<p className='text-xs text-gray-400'>
								Available on iOS and Android
							</p>
						</div>
					</div>
				</div>
			</div>
		</>
	);
}

export default App;
