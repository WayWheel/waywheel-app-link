import { MapPin, Zap } from 'lucide-react';

export default function App() {
	return (
		<div className="min-h-screen w-full overflow-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-teal-400 flex items-center justify-center p-4 sm:p-6 md:p-8 lg:p-12 font-['Poppins',sans-serif]">
			{/* Animated gradient orbs in background */}
			<div className='absolute inset-0 overflow-hidden pointer-events-none'>
				<div className='absolute top-1/4 left-1/4 w-72 h-72 md:w-96 md:h-96 bg-purple-300/40 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob'></div>
				<div className='absolute top-1/3 right-1/4 w-72 h-72 md:w-96 md:h-96 bg-indigo-300/40 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-2000'></div>
				<div className='absolute bottom-1/4 left-1/3 w-72 h-72 md:w-96 md:h-96 bg-teal-300/40 rounded-full mix-blend-multiply filter blur-3xl opacity-40 animate-blob animation-delay-4000'></div>
			</div>

			{/* Main card container */}
			<div className='relative w-full max-w-md lg:max-w-lg'>
				{/* Glassmorphic card */}
				<div className='relative backdrop-blur-xl bg-white/20 border border-white/30 rounded-[2rem] p-6 sm:p-8 md:p-10 lg:p-12 shadow-2xl'>
					{/* Logo */}
					<div className='flex justify-center mb-6 md:mb-8'>
						<div className='w-20 h-20 md:w-24 md:h-24 rounded-2xl bg-white shadow-xl flex items-center justify-center transform transition-transform hover:scale-105 duration-300'>
							<img src='/logo.svg' alt='' />
						</div>
					</div>

					{/* Headline */}
					<h1 className='text-3xl sm:text-4xl md:text-5xl font-bold text-white text-center mb-2 tracking-tight'>
						Waywheel
					</h1>
					<p className='text-lg sm:text-xl md:text-2xl text-white/95 text-center mb-1 font-medium'>
						Online Delivery App
					</p>

					{/* Tagline */}
					<p className='text-base sm:text-lg text-white/75 text-center mb-8 md:mb-10 font-normal'>
						Earn more. Deliver smarter.
					</p>

					{/* Features */}
					<div className='space-y-3 mb-8 md:mb-10'>
						<FeatureItem
							icon={<Zap className='w-5 h-5' />}
							text='Fast deliveries'
						/>
						<FeatureItem
							icon={<MapPin className='w-5 h-5' />}
							text='Real-time tracking'
						/>
						{/* <FeatureItem
							icon={<DollarSign className='w-5 h-5' />}
							text='Transparent earnings'
						/> */}
						{/* <FeatureItem
							icon={<Bike className='w-5 h-5' />}
							text='Built for 2-wheelers'
						/> */}
					</div>

					{/* CTA Buttons */}
					<div className='space-y-3 mb-5 md:mb-6'>
						<a
							href='https://play.google.com/store/apps/details?id=com.waywheel&pcampaignid=web_share'
							target='_blank'
							rel='noopener noreferrer'
							className='w-full flex items-center justify-center gap-3 bg-gray-900/90 hover:bg-gray-900 text-white py-3.5 md:py-4 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm'
						>
							<svg
								className='w-5 h-5 md:w-6 md:h-6'
								viewBox='0 0 24 24'
								fill='currentColor'
							>
								<path d='M3,20.5V3.5C3,2.91 3.34,2.39 3.84,2.15L13.69,12L3.84,21.85C3.34,21.6 3,21.09 3,20.5M16.81,15.12L6.05,21.34L14.54,12.85L16.81,15.12M20.16,10.81C20.5,11.08 20.75,11.5 20.75,12C20.75,12.5 20.53,12.9 20.18,13.18L17.89,14.5L15.39,12L17.89,9.5L20.16,10.81M6.05,2.66L16.81,8.88L14.54,11.15L6.05,2.66Z' />
							</svg>
							<span className='font-semibold text-sm md:text-base'>
								Download on Google Play
							</span>
						</a>

						<a
							href='https://apps.apple.com/in/app/waywheel-delivery-app/id6755677470'
							target='_blank'
							rel='noopener noreferrer'
							className='w-full flex items-center justify-center gap-3 bg-gray-900/90 hover:bg-gray-900 text-white py-3.5 md:py-4 px-6 rounded-full transition-all duration-300 shadow-lg hover:shadow-2xl hover:scale-[1.02] active:scale-[0.98] backdrop-blur-sm'
						>
							<svg
								className='w-5 h-5 md:w-6 md:h-6'
								viewBox='0 0 24 24'
								fill='currentColor'
							>
								<path d='M18.71,19.5C17.88,20.74 17,21.95 15.66,21.97C14.32,22 13.89,21.18 12.37,21.18C10.84,21.18 10.37,21.95 9.1,22C7.79,22.05 6.8,20.68 5.96,19.47C4.25,17 2.94,12.45 4.7,9.39C5.57,7.87 7.13,6.91 8.82,6.88C10.1,6.86 11.32,7.75 12.11,7.75C12.89,7.75 14.37,6.68 15.92,6.84C16.57,6.87 18.39,7.1 19.56,8.82C19.47,8.88 17.39,10.1 17.41,12.63C17.44,15.65 20.06,16.66 20.09,16.67C20.06,16.74 19.67,18.11 18.71,19.5M13,3.5C13.73,2.67 14.94,2.04 15.94,2C16.07,3.17 15.6,4.35 14.9,5.19C14.21,6.04 13.07,6.7 11.95,6.61C11.8,5.46 12.36,4.26 13,3.5Z' />
							</svg>
							<span className='font-semibold text-sm md:text-base'>
								Download on App Store
							</span>
						</a>
					</div>

					{/* QR hint */}
					<p className='text-xs sm:text-sm text-white/60 text-center font-light'>
						Scan QR to install instantly
					</p>
				</div>

				{/* Glow effect behind card */}
				<div className='absolute inset-0 bg-gradient-to-br from-purple-400/30 to-teal-400/30 rounded-[2rem] blur-2xl -z-10 opacity-60'></div>
			</div>
		</div>
	);
}

function FeatureItem({ icon, text }: { icon: React.ReactNode; text: string }) {
	return (
		<div className='flex items-center gap-3 backdrop-blur-sm bg-white/10 border border-white/20 rounded-xl md:rounded-2xl p-3 md:p-4 transition-all duration-300 hover:bg-white/15 hover:border-white/30 hover:shadow-lg'>
			<div className='flex-shrink-0 w-9 h-9 md:w-10 md:h-10 rounded-lg md:rounded-xl bg-gradient-to-br from-purple-400 to-indigo-500 flex items-center justify-center text-white shadow-md'>
				{icon}
			</div>
			<span className='text-white/95 font-medium text-sm md:text-base'>
				{text}
			</span>
		</div>
	);
}
