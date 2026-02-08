export default function SearchBar({ onSearch }) {
    const handleSearch = (e) => {
        e.preventDefault();
        const query = e.target.search.value;
        onSearch(query);
    };

    return (
        <form onSubmit={handleSearch} className="w-full max-w-lg mx-auto relative group">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <svg fill="currentColor" className="w-5 h-5 text-gray-400 group-hover:text-blue-500 transition-colors" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
            </div>
            <input
                type="search"
                name="search"
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition shadow-sm hover:shadow-md"
                placeholder="Search for schemes, subsidies, or benefits..."
                aria-label="Search schemes"
            />
            <button
                type="submit"
                className="absolute right-2 top-1.5 bottom-1.5 px-4 bg-blue-600 text-white rounded-full hover:bg-blue-700 transition"
            >
                Search
            </button>
        </form>
    );
}
