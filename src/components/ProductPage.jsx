function ProductPage() {
    const products = [
        {
            id: 1,
            name: "Sepatu Kets Keren",
            price: "Rp 500.000",
            image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=1000",
            description: "Sepatu kets nyaman untuk sehari-hari dengan desain modern."
        },
        {
            id: 2,
            name: "Jam Tangan Klasik",
            price: "Rp 1.200.000",
            image: "https://images.unsplash.com/photo-1524592094714-0f0654e20314?auto=format&fit=crop&q=80&w=1000",
            description: "Jam tangan elegan yang cocok untuk acara formal maupun santai."
        },
        {
            id: 3,
            name: "Tas Ransel Petualang",
            price: "Rp 750.000",
            image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=1000",
            description: "Tas kuat dan tahan lama untuk menemani petualangan Anda."
        },
        {
            id: 4,
            name: "Headphone Wireless",
            price: "Rp 2.500.000",
            image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=1000",
            description: "Suara jernih dengan noise cancelling active."
        },
        {
            id: 5,
            name: "Kamera Vintage",
            price: "Rp 3.500.000",
            image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=1000",
            description: "Kamera dengan gaya retro namun fitur digital modern."
        },
        {
            id: 6,
            name: "Kacamata Hitam",
            price: "Rp 300.000",
            image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=1000",
            description: "Pelindung mata dari sinar UV dengan frame stylish."
        }
    ];

    return (
        <div className="bg-gray-50 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <h2 className="text-3xl font-extrabold text-gray-900 mb-8 text-center">
                    Koleksi Terbaru
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                    {products.map((product) => (
                        <div key={product.id} className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300"
                                />
                            </div>
                            <div className="p-6">
                                <h3 className="text-xl font-semibold text-gray-900 mb-2">{product.name}</h3>
                                <p className="text-gray-600 mb-4 h-12 overflow-hidden">{product.description}</p>
                                <div className="flex justify-between items-center">
                                    <span className="text-indigo-600 font-bold text-lg">{product.price}</span>
                                    <button className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-md hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                                        Beli Sekarang
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}

export default ProductPage;
