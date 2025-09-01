import dashboard from "../../dashboard.jpg";



const HeroSection = () => {
    return (
        <div className="landing-page-content relative">
            <div className="absolute inset-0 bg-gradient-to-r from-purple-50 to-indigo-50 opacity-80 z-0 pointer-events-none"></div>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="pt-20 pd-16 sm:pt-24 sm:pb-20 lg:pt-32 lg:pb-28">
                    <div className="text-center">
                        <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl md:text-6xl tracking-tight">
                            <span className="block">Share files securely with</span>
                            <span className="block text-purple-500">Cloud WebShare</span>
                        </h1>
                        <p className="mt-3 max-w-md mx-auto text-base text-gray-500 sm:text-lg md:mt-5 md:text-xl md:max-w-3xl">
                            Upload,manage,and share your files with ease and security.
                        </p>
                        <div className="mt-10 max-w-sm mx-auto sm:flex sm:justify-center sm:max-w-none">
                            <div className="space-y-4 sm:space-y-0 sm:mx-auto sm:inline-grid sm:grid-cols-2 sm:gap-5">
                                <button className="flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-white bg-purple-500 hover:bg-purple-600 md:py-4 md:text-lg md:px-10 transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer">Get Started</button>
                                <button className="flex items-center px-6 py-3 border border-transparent text-base font-medium rounded-md text-gray-400  bg-white hover:bg-gray-100 md:py-4 md:text-lg md:px-10 transition-all duration-200 shadow-lg hover:shadow-xl cursor-pointer text-center">Sign in</button>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative">
                        <div className="aspect-w-16 rounded-lg shadow-xl overflow-hidden">
                            <img src={dashboard} alt="cloudsharewebapp" className="w-full h-full object-cover"/> 
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black opacity-10 rounded-lg">
                            
                        </div>
                </div>

                <div className="mt-8 text-center">
                    <div className="text-base mt-4 text-gray-500">
                        All the files you upload are securely stored and encrypted, ensuring your privacy and data protection.
                    </div>
                </div>
            </div>

        </div>
    )
}

export default HeroSection;