import Card from "../components/cardProduct";
import Carousel from "../components/carousel";
import CatalogueItem from "../components/catalogueItem";
import SuggestCard from "../components/suggestCard";
import MostBuyCard from "../components/mostBuyCard";
import pipe from "../assets/pipe.png";

export default function Beranda() {
    return (
        <main className="w-[95%] flex flex-col items-center justify-center mx-auto my-4">
            <Carousel />
            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Kategori Produk</h2>
                <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-7 gap-2 md:gap-4">
                    <CatalogueItem title="Besi" iconSrc={pipe} />
                    <CatalogueItem title="Semen" iconSrc={pipe} />
                    <CatalogueItem title="Keramik" iconSrc={pipe} />
                    <CatalogueItem title="Hebel" iconSrc={pipe} />
                    <CatalogueItem title="Bata" iconSrc={pipe} />
                    <CatalogueItem title="Pasir" iconSrc={pipe} />
                    <CatalogueItem title="Cat" iconSrc={pipe} />
                </div>
            </div>

            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Produk Unggulan</h2>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
                    <SuggestCard
                        title="Pipa PVC"
                        description="Pipa Berkualitas"
                        imageSrc="https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Premium-Photo-_-Pvc-pipes.jpeg"
                    />
                    <SuggestCard
                        title="Semen Portland"
                        description="Semen Berkualitas"
                        imageSrc="https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Merdeka.jpg"
                    />
                    <SuggestCard
                        title="Besi Beton"
                        description="Besi Beton berkualitas"
                        imageSrc="https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg"
                    />
                    <SuggestCard
                        title="Keramik Lantai"
                        description="Keramik Lantai berkualitas"
                        imageSrc="https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Beton-Pflastersteine-auf-der-Terrasse-verlegen.jpeg"
                    />
                </div>
            </div>

            <div className="w-full max-w-7xl mx-auto my-8">
                <h2 className="text-2xl md:text-4xl font-bold text-gray-800 mb-4">Produk Terlaris</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <MostBuyCard
                        title="Pipa PVC"
                        description="Pipa Berkualitas"
                        imageSrc="https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Premium-Photo-_-Pvc-pipes.jpeg"
                        price="Rp 100.000"
                    />
                    <MostBuyCard
                        title="Semen Portland"
                        description="Semen Berkualitas"
                        imageSrc="https://www.turenindahbangunan.com/wp-content/uploads/2024/10/Merdeka.jpg"
                        price="Rp 150.000"
                    />
                    <MostBuyCard
                        title="Besi Beton"
                        description="Besi Beton berkualitas"
                        imageSrc="https://www.turenindahbangunan.com/wp-content/uploads/2025/01/BB.jpeg"
                        price="Rp 200.000"
                    />
                </div>
            </div>
        </main>
    );
}